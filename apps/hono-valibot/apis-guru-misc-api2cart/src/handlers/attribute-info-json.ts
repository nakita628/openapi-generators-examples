import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attributeInfoJsonHandler = new Hono().get(
  '/attribute.info.json',
  sValidator(
    'query',
    v.object({
      id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      params: v.optional(v.string(), 'force_all'),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
