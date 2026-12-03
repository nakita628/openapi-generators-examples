import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productChildItemInfoJsonHandler = new Hono().get(
  '/product.child_item.info.json',
  sValidator(
    'query',
    v.object({
      params: v.optional(v.string(), 'force_all'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      product_id: v.string(),
      id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      currency_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
