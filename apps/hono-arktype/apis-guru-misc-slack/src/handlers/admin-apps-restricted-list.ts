import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminAppsRestrictedListHandler = new Hono().get(
  '/admin.apps.restricted.list',
  sValidator(
    'query',
    type({
      token: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
      'team_id?': 'string',
      'enterprise_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
