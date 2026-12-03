import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const priceguideHandler = new Hono().get(
  '/priceguide/:id/transactions/summary',
  sValidator('param', type({ id: 'string' })),
  sValidator(
    'query',
    type({
      'number_of_months?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'condition?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
