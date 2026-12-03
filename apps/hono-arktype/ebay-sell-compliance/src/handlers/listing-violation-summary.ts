import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listingViolationSummaryHandler = new Hono().get(
  '/listing_violation_summary',
  sValidator('query', type({ 'compliance_type?': 'string' })),
  sValidator('header', type({ 'x-ebay-c-marketplace-id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
