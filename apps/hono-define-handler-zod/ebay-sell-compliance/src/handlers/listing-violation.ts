import { Hono } from 'hono'
import { getListingViolationHandler } from '../routes'

export const listingViolationHandler = new Hono().get(
  '/listing_violation',
  getListingViolationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
