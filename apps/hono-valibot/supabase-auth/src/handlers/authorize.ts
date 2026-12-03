import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authorizeHandler = new Hono().get(
  '/authorize',
  sValidator(
    'query',
    v.object({
      provider: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
      scopes: v.pipe(v.string(), v.regex(/[^ ]+( +[^ ]+)*/)),
      invite_token: v.optional(v.string()),
      redirect_to: v.optional(v.pipe(v.string(), v.url())),
      code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
