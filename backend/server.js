const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

// Coba route awal
app.get('/', (req, res) => {
  res.send('Server sekolah berjalan!');
});

// Jalankan server
app.listen(5000, () => {
  console.log('Server berjalan di http://localhost:5000');
});
