import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productVariantCountJsonHandler = new Hono().get(
  '/product.variant.count.json',
  sValidator(
    'query',
    v.object({
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      category_id: v.optional(v.string()),
      product_id: v.string(),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
