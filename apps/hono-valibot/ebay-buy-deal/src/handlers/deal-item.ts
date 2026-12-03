import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dealItemHandler = new Hono().get(
  '/deal_item',
  sValidator(
    'query',
    v.partial(
      v.object({
        category_ids: v.string(),
        commissionable: v.string(),
        delivery_country: v.string(),
        limit: v.string(),
        offset: v.string(),
      }),
    ),
  ),
  sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
