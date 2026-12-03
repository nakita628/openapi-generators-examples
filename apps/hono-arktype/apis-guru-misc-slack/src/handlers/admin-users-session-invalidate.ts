import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsersSessionInvalidateHandler = new Hono().post(
  '/admin.users.session.invalidate',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      session_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      team_id: type('string').describe('ID of the team that the session belongs to'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
