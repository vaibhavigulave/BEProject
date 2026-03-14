import axios from 'axios';

// Assume backend is running on 8000
const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
});

export default api;
