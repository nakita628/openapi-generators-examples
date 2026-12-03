import { Hono } from 'hono'
import { getListingsByRegionHandler } from '../routes'

export const listingsByRegionHandler = new Hono().get(
  '/listingsByRegion',
  getListingsByRegionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
