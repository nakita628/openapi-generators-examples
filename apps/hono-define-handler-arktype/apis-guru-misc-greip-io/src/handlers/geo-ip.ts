import { Hono } from 'hono'
import { getGeoIPHandler } from '../routes'

export const geoIpHandler = new Hono().get(
  '/GeoIP',
  getGeoIPHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
