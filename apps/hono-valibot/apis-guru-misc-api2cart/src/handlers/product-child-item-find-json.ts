import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productChildItemFindJsonHandler = new Hono().get(
  '/product.child_item.find.json',
  sValidator(
    'query',
    v.object({
      find_value: v.string(),
      find_where: v.optional(v.string(), 'name'),
      find_params: v.optional(v.string(), 'whole_words'),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
