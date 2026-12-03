import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productImageDeleteJsonHandler = new Hono().delete(
  '/product.image.delete.json',
  sValidator(
    'query',
    v.object({ product_id: v.string(), id: v.string(), store_id: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
