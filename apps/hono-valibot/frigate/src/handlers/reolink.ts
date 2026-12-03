import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const reolinkHandler = new Hono().get(
  '/reolink/detect',
  sValidator(
    'query',
    v.object({
      host: v.optional(v.string(), ''),
      username: v.optional(v.string(), ''),
      password: v.optional(v.string(), ''),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
