import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const topJsonHandler = new Hono().get(
  '/top.json',
  sValidator(
    'query',
    type({
      'period?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
