import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoryAssignJsonHandler = new Hono().post(
  '/category.assign.json',
  sValidator(
    'query',
    v.object({ product_id: v.string(), category_id: v.string(), store_id: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
