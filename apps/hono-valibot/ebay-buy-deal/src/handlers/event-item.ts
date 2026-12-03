import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eventItemHandler = new Hono().get(
  '/event_item',
  sValidator(
    'query',
    v.object({
      category_ids: v.optional(v.string()),
      delivery_country: v.optional(v.string()),
      event_ids: v.string(),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  ),
  sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
