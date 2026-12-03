import { Hono } from 'hono'

export const airQualityHandler = new Hono().get('/AirQuality', (c) => { throw new Error('Not implemented') })
