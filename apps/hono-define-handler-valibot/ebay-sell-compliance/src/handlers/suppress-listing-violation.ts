import { Hono } from 'hono'
import { postSuppressListingViolationHandler } from '../routes'

export const suppressListingViolationHandler = new Hono().post(
  '/suppress_listing_violation',
  postSuppressListingViolationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
