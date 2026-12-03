import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    v.object({
      package: v.optional(v.string()),
      ip: v.string(),
      format: v.optional(v.picklist(['json', 'xml'])),
      key: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
