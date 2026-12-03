import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoryInfoJsonHandler = new Hono().get(
  '/category.info.json',
  sValidator(
    'query',
    v.object({
      id: v.string(),
      params: v.optional(v.string(), 'id,parent_id,name,description'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
