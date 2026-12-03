import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productVariantPriceDeleteJsonHandler = new Hono().delete(
  '/product.variant.price.delete.json',
  sValidator('query', v.object({ id: v.string(), group_prices: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
