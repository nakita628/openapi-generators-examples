import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productVariantDeleteJsonHandler = new Hono().delete(
  '/product.variant.delete.json',
  sValidator('query', type({ id: 'string', product_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
