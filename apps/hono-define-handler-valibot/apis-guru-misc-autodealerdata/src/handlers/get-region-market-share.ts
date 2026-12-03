import { Hono } from 'hono'
import { getGetRegionMarketShareHandler } from '../routes'

export const getRegionMarketShareHandler = new Hono().get(
  '/getRegionMarketShare',
  getGetRegionMarketShareHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
