import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appHandler = new Hono().get(
  '/app/:id/logs',
  sValidator('param', type({ id: 'string' })),
  sValidator(
    'query',
    type({
      'method?': 'string',
      'logLevel?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': 'string',
    }),
  ),
  sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
