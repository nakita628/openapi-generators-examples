import { Hono } from 'hono'
import { getGeocodeAddressHandler } from '../routes'

export const geocodeAddressHandler = new Hono().get(
  '/geocode-address',
  getGeocodeAddressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
