import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productPriceDeleteJsonHandler = new Hono().delete(
  '/product.price.delete.json',
  sValidator('query', type({ product_id: 'string', 'group_prices?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
