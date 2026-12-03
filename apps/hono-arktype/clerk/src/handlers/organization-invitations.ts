import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const organizationInvitationsHandler = new Hono().get(
  '/organization_invitations',
  sValidator(
    'query',
    type({
      'order_by?': 'string',
      'status?': "'pending' | 'accepted' | 'revoked' | 'expired'",
      'query?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
