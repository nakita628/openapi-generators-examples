import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoryImageDeleteJsonHandler = new Hono().delete(
  '/category.image.delete.json',
  sValidator('query', type({ category_id: 'string', image_id: 'string', 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
