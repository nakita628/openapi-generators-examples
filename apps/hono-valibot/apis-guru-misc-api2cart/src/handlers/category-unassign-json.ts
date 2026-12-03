import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoryUnassignJsonHandler = new Hono().post(
  '/category.unassign.json',
  sValidator(
    'query',
    v.object({ category_id: v.string(), product_id: v.string(), store_id: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
