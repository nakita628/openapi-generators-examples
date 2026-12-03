import { Hono } from 'hono'
import { getGeocodeReverseHandler } from '../routes'

export const geocodeReverseHandler = new Hono().get(
  '/geocode-reverse',
  getGeocodeReverseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
