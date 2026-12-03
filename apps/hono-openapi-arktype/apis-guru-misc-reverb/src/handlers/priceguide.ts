import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const priceguideHandler = new Hono().get(
  '/priceguide/:id/transactions/summary',
  describeRoute({
    description: 'Get a summary of transactions for a given price guide',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Get a summary of transactions for a given price guide',
    tags: ['priceguide'],
  }),
  validator('param', type({ id: 'string' })),
  validator(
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
