import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listingViolationSummaryHandler = new Hono().get(
  '/listing_violation_summary',
  sValidator('query', z.object({ compliance_type: z.string().exactOptional() })),
  sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
