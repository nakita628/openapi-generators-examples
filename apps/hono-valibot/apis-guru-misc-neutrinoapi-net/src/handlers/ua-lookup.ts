import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const uaLookupHandler = new Hono().get(
  '/ua-lookup',
  sValidator(
    'query',
    v.object({
      ua: v.string(),
      'ua-version': v.optional(v.string()),
      'ua-platform': v.optional(v.string()),
      'ua-platform-version': v.optional(v.string()),
      'ua-mobile': v.optional(v.string()),
      'device-model': v.optional(v.string()),
      'device-brand': v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
