import { Hono } from 'hono'
import { getGetDealersByRegionHandler } from '../routes'

export const getDealersByRegionHandler = new Hono().get(
  '/getDealersByRegion',
  getGetDealersByRegionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
