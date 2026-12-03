import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productVariantPriceDeleteJsonHandler = new Hono().delete(
  '/product.variant.price.delete.json',
  sValidator('query', z.object({ id: z.string(), group_prices: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
