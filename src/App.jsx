// src/App.jsx

import './App.css'
import * as weatherService from './services/weatherService';
import WeatherSearch from './components/WeatherSearch/WeatherSearch';
import WeatherDetails from './components/WeatherDetails/WeatherDetails';
import { useState, useEffect } from 'react';

// import { useState } from 'react';

const App = () => {

  const [weather, setWeather] = useState({});

  const fetchData = async (city) => {
    const data = await weatherService.show(city);
    const newWeatherState = {
      location: data.location.name,
      temperature: data.current.temp_f,
      condition: data.current.condition.text,
    };
    setWeather(newWeatherState);
  };
  // The following log should be outside of the fetchData function
  console.log('State:', weather);


  //useEffect takes two arguments
  // callback function on render
  // dependency array
  useEffect(() => {
    // Place side effects like data fetching here!
    fetchData('Seattle')
  }, []);


  return (
    <main>
      <h1>Weather API</h1>
      <WeatherSearch fetchData={fetchData} />
      <WeatherDetails weather={weather} />
    </main>
  );
}

export default App;

