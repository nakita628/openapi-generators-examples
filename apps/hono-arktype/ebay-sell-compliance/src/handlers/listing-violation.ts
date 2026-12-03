import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listingViolationHandler = new Hono().get(
  '/listing_violation',
  sValidator(
    'query',
    type({
      'compliance_type?': 'string',
      'offset?': 'string',
      'listing_id?': 'string',
      'limit?': 'string',
      'filter?': 'string',
    }),
  ),
  sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
