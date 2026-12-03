import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productImageDeleteJsonHandler = new Hono().delete(
  '/product.image.delete.json',
  sValidator('query', type({ product_id: 'string', id: 'string', 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
