import { Hono } from 'hono'
import { getListingsByZipCodeAndDateHandler } from '../routes'

export const listingsByZipCodeAndDateHandler = new Hono().get(
  '/listingsByZipCodeAndDate',
  getListingsByZipCodeAndDateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
