import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthV2AccessHandler = new Hono().get(
  '/oauth.v2.access',
  sValidator(
    'query',
    v.object({
      client_id: v.optional(v.string()),
      client_secret: v.optional(v.string()),
      code: v.string(),
      redirect_uri: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
