import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authHandler = new Hono().post(
  '/auth/oauth/token',
  sValidator(
    'form',
    v.object({
      client_id: v.pipe(v.string(), v.description("Your app's client_id. Get from API dashboard.")),
      client_secret: v.pipe(
        v.string(),
        v.description("Your app's client_secret. Get from API dashboard."),
      ),
      grant_type: v.pipe(
        v.optional(v.string(), 'client_credentials'),
        v.description('Grant Type.'),
      ),
      scope: v.pipe(
        v.optional(v.string(), 'verse chapter'),
        v.description('The resources that you would like to access.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
