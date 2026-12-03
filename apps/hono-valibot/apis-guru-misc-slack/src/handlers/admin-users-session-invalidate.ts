import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminUsersSessionInvalidateHandler = new Hono().post(
  '/admin.users.session.invalidate',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      session_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      team_id: v.pipe(v.string(), v.description('ID of the team that the session belongs to')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
