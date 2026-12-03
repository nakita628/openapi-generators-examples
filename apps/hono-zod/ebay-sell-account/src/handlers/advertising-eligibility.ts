import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const advertisingEligibilityHandler = new Hono().get(
  '/advertising_eligibility',
  sValidator('query', z.object({ program_types: z.string().exactOptional() })),
  sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
