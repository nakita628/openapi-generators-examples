import { Hono } from 'hono'
import { getListingsByRegionAndDateHandler } from '../routes'

export const listingsByRegionAndDateHandler = new Hono().get(
  '/listingsByRegionAndDate',
  getListingsByRegionAndDateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
