import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productDeleteJsonHandler = new Hono().delete(
  '/product.delete.json',
  sValidator('query', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
