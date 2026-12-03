import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authorizeHandler = new Hono().get(
  '/authorize',
  sValidator(
    'query',
    v.object({
      response_type: v.literal('code'),
      client_id: v.string(),
      redirect_uri: v.optional(v.pipe(v.string(), v.url())),
      state: v.optional(v.string()),
      scope: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
