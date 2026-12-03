import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attributeUpdateJsonHandler = new Hono().post(
  '/attribute.update.json',
  sValidator(
    'query',
    v.object({
      id: v.string(),
      name: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
