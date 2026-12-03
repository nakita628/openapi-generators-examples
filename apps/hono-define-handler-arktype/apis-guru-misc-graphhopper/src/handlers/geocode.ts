import { Hono } from 'hono'
import { getGeocodeHandler } from '../routes'

export const geocodeHandler = new Hono().get(
  '/geocode',
  getGeocodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
