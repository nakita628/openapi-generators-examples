import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productVariantDeleteJsonHandler = new Hono().delete(
  '/product.variant.delete.json',
  sValidator('query', v.object({ id: v.string(), product_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
