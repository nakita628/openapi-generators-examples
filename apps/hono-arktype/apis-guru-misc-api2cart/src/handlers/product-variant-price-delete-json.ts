import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productVariantPriceDeleteJsonHandler = new Hono().delete(
  '/product.variant.price.delete.json',
  sValidator('query', type({ id: 'string', 'group_prices?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
