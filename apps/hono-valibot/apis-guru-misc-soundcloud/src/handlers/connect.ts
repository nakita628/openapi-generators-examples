import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const connectHandler = new Hono().get(
  '/connect',
  sValidator(
    'query',
    v.object({
      client_id: v.string(),
      redirect_uri: v.string(),
      response_type: v.picklist(['code', 'token', 'code_and_token']),
      scope: v.string(),
      state: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
