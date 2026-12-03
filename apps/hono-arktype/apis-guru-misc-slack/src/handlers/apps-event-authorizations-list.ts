import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appsEventAuthorizationsListHandler = new Hono().get(
  '/apps.event.authorizations.list',
  sValidator(
    'query',
    type({
      event_context: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
