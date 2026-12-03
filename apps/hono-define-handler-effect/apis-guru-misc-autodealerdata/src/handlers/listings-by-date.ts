import { Hono } from 'hono'
import { getListingsByDateHandler } from '../routes'

export const listingsByDateHandler = new Hono().get(
  '/listingsByDate',
  getListingsByDateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
