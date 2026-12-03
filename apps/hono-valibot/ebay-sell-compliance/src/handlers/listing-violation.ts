import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listingViolationHandler = new Hono().get(
  '/listing_violation',
  sValidator(
    'query',
    v.partial(
      v.object({
        compliance_type: v.string(),
        offset: v.string(),
        listing_id: v.string(),
        limit: v.string(),
        filter: v.string(),
      }),
    ),
  ),
  sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
