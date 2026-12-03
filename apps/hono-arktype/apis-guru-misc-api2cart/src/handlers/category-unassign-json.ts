import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoryUnassignJsonHandler = new Hono().post(
  '/category.unassign.json',
  sValidator('query', type({ category_id: 'string', product_id: 'string', 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
