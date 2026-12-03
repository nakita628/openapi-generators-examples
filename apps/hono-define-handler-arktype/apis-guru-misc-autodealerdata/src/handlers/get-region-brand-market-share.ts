import { Hono } from 'hono'
import { getGetRegionBrandMarketShareHandler } from '../routes'

export const getRegionBrandMarketShareHandler = new Hono().get(
  '/getRegionBrandMarketShare',
  getGetRegionBrandMarketShareHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
