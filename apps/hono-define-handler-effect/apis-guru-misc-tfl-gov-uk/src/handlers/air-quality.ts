import { Hono } from 'hono'
import { getAirQualityHandler } from '../routes'

export const airQualityHandler = new Hono().get(
  '/AirQuality',
  getAirQualityHandler(async (c) => { throw new Error('Not implemented') }),
)
