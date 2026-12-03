import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoryImageDeleteJsonHandler = new Hono().delete(
  '/category.image.delete.json',
  sValidator(
    'query',
    v.object({ category_id: v.string(), image_id: v.string(), store_id: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
