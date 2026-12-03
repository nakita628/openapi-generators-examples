import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listingViolationHandler = new Hono().get(
  '/listing_violation',
  sValidator(
    'query',
    z.object({
      compliance_type: z.string().exactOptional(),
      offset: z.string().exactOptional(),
      listing_id: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      filter: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
