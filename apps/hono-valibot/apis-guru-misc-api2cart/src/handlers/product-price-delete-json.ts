import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productPriceDeleteJsonHandler = new Hono().delete(
  '/product.price.delete.json',
  sValidator('query', v.object({ product_id: v.string(), group_prices: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
