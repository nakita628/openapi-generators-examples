import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productPriceDeleteJsonHandler = new Hono().delete(
  '/product.price.delete.json',
  sValidator(
    'query',
    z.object({ product_id: z.string(), group_prices: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
