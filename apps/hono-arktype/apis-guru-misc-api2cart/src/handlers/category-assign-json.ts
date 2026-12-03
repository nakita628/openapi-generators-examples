import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoryAssignJsonHandler = new Hono().post(
  '/category.assign.json',
  sValidator('query', type({ product_id: 'string', category_id: 'string', 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
