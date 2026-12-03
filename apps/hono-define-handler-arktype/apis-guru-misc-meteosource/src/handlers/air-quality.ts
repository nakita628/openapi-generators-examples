import { Hono } from 'hono'
import { getAirQualityHandler } from '../routes'

export const airQualityHandler = new Hono().get(
  '/air_quality',
  getAirQualityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
