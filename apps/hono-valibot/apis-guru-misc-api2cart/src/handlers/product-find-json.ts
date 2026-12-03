import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productFindJsonHandler = new Hono().get(
  '/product.find.json',
  sValidator(
    'query',
    v.object({
      find_value: v.string(),
      find_where: v.optional(v.string(), 'name'),
      find_params: v.optional(v.string(), 'whole_words'),
      find_what: v.optional(v.string(), 'product'),
      lang_id: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
