import { Hono } from 'hono'
import { getListingViolationSummaryHandler } from '../routes'

export const listingViolationSummaryHandler = new Hono().get(
  '/listing_violation_summary',
  getListingViolationSummaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
