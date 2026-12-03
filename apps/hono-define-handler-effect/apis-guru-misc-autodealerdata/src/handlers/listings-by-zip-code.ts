import { Hono } from 'hono'
import { getListingsByZipCodeHandler } from '../routes'

export const listingsByZipCodeHandler = new Hono().get(
  '/listingsByZipCode',
  getListingsByZipCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
