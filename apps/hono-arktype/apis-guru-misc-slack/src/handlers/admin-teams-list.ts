import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminTeamsListHandler = new Hono().get(
  '/admin.teams.list',
  sValidator(
    'query',
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    }),
  ),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
