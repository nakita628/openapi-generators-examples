import { Hono } from 'hono'
import { getListingConditionsHandler } from '../routes'

export const listingConditionsHandler = new Hono().get(
  '/listing_conditions',
  getListingConditionsHandler(async (c) => { throw new Error('Not implemented') }),
)
