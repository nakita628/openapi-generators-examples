import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  sValidator(
    'form',
    v.object({
      client_id: v.pipe(
        v.optional(v.string(), 'anonymous'),
        v.description('The type of client used for the OAuth token'),
      ),
      grant_type: v.pipe(
        v.optional(v.string(), 'password'),
        v.description('OAuth Grant type for token'),
      ),
      password: v.optional(v.pipe(v.string(), v.description('Password for corresponding user'))),
      username: v.optional(v.pipe(v.string(), v.description('User to assign OAuth token to'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
