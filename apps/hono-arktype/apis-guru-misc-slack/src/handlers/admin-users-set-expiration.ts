import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsersSetExpirationHandler = new Hono().post(
  '/admin.users.setExpiration',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      expiration_ts: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Timestamp when guest account should be disabled.'),
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('The ID of the user to set an expiration for.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
