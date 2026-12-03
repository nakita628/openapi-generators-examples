import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventItemHandler = new Hono().get(
  '/event_item',
  sValidator(
    'query',
    z.object({
      category_ids: z.string().exactOptional(),
      delivery_country: z.string().exactOptional(),
      event_ids: z.string(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
