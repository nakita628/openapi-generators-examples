import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const findEligibleItemsHandler = new Hono().get(
  '/find_eligible_items',
  sValidator(
    'query',
    z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
  ),
  sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
