import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono().get(
  '/oauth',
  sValidator(
    'query',
    v.object({
      response_type: v.literal('code'),
      client_id: v.string(),
      redirect_uri: v.string(),
      code_challenge_method: v.literal('S256'),
      code_challenge: v.string(),
      scope: v.optional(v.string()),
      username: v.optional(v.string()),
      state: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
