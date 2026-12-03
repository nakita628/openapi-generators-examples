import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productVariantInfoJsonHandler = new Hono().get(
  '/product.variant.info.json',
  sValidator(
    'query',
    v.object({
      params: v.optional(v.string(), 'id,name,description,price'),
      exclude: v.optional(v.string()),
      id: v.string(),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
