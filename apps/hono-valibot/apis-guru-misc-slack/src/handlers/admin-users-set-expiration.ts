import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminUsersSetExpirationHandler = new Hono().post(
  '/admin.users.setExpiration',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      expiration_ts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Timestamp when guest account should be disabled.'),
      ),
      team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
      user_id: v.pipe(v.string(), v.description('The ID of the user to set an expiration for.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
