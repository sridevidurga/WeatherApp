import React, { useState } from 'react';
import axios from 'axios';
import {
  WiDaySunny,
  WiRain,
  WiCloudy,
  WiSnow,
  WiThunderstorm,
  WiFog,
} from 'react-icons/wi';

const getWeatherIcon = (main) => {
  switch (main) {
    case 'Clear':
      return <WiDaySunny className="text-yellow-400 text-6xl mx-auto" />;
    case 'Clouds':
      return <WiCloudy className="text-gray-400 text-6xl mx-auto" />;
    case 'Rain':
      return <WiRain className="text-blue-500 text-6xl mx-auto" />;
    case 'Snow':
      return <WiSnow className="text-blue-200 text-6xl mx-auto" />;
    case 'Thunderstorm':
      return <WiThunderstorm className="text-purple-600 text-6xl mx-auto" />;
    case 'Fog':
    case 'Mist':
    case 'Haze':
      return <WiFog className="text-gray-300 text-6xl mx-auto" />;
    default:
      return <WiCloudy className="text-gray-400 text-6xl mx-auto" />;
  }
};

const WeatherApp = () => {
  const [location, setLocation] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState('');
  const API_KEY = 'b52f003b91d35a1865dd4e09ab090919';

  const fetchWeather = async () => {
    try {
      const currentRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`
      );
console.log("Current Weather Data:", currentRes.data);
      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${API_KEY}&units=metric`
      );
 console.log("Forecast Data:", forecastRes.data);
      setWeather(currentRes.data);
      setForecast(forecastRes.data.list.slice(0, 5 * 8));
      setError('');
    } catch (err) {
      setError('Location not found or API error.');
      setWeather(null);
      setForecast([]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (location.trim()) {
      fetchWeather();
    }

  };
 
const formatTime = (timestamp, timezone) => {
    return new Date((timestamp + timezone) * 1000).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

if (weather) {
  console.log("Sunrise Time:", formatTime(weather.sys.sunrise, weather.timezone));
}


  return (
    <div className="bg-black min-h-screen text-white flex flex-col items-center justify-center px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Weather App</h1>

      <form onSubmit={handleSubmit} className="flex w-full max-w-md mb-6">
        <input
          type="text"
          placeholder="Enter location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="flex-grow px-4 py-2 text-white bg-gray-800 rounded-l-md focus:outline-none"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600 transition-all duration-200"
        >
          Search
        </button>
      </form>

      {error && <p className="text-red-400 text-center">{error}</p>}

      {weather && (
        <div className="text-center bg-white text-black rounded-lg p-6 mb-6 shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold">{weather.name}</h2>
          <p className="text-sm text-gray-600 mb-2">
            {new Date().toLocaleDateString(undefined, {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
          <p className="text-xl">{Math.round(weather.main.temp)}°C</p>
          <p className="text-lg capitalize">{weather.weather[0].description}</p>
          {getWeatherIcon(weather.weather[0].main)}
          <div className="mt-4 text-sm text-gray-700">
            <p>Sunrise: {formatTime(weather.sys.sunrise, weather.timezone)}</p>
            <p>Sunset: {formatTime(weather.sys.sunset, weather.timezone)}</p>
            
          </div>
        </div>
      )}

      {forecast.length > 0 && (
        <div className="bg-white text-black rounded-lg p-6 shadow-md w-full max-w-5xl">
          <h2 className="text-2xl font-bold mb-4 text-center">5-Day Forecast</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {forecast.filter((_, i) => i % 8 === 0).map((item, index) => (
              <div key={index} className="bg-gray-100 p-4 rounded-lg text-center shadow">
                <p className="font-bold">
                  {new Date(item.dt * 1000).toLocaleDateString(undefined, {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
                <p className="text-xl">{Math.round(item.main.temp)}°C</p>
                <p className="capitalize text-sm">{item.weather[0].description}</p>
                <div className="flex justify-center mt-2">
                  {getWeatherIcon(item.weather[0].main)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
