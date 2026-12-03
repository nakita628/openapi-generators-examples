import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const districtsHandler = new Hono().get(
  '/districts/:year',
  sValidator(
    'param',
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  sValidator('header', type({ 'if-none-match?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
