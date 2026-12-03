import { Hono } from 'hono'
import { getGeoStatsHandler } from '../routes'

export const geoHandler = new Hono().get(
  '/geo/stats',
  getGeoStatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
