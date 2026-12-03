import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listingViolationSummaryHandler = new Hono().get(
  '/listing_violation_summary',
  sValidator('query', v.partial(v.object({ compliance_type: v.string() }))),
  sValidator('header', v.partial(v.object({ 'x-ebay-c-marketplace-id': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
