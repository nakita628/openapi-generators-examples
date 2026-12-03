import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const creditCardsHandler = new Hono()
  .get(
    '/credit_cards',
    describeRoute({
      description: '',
      operationId: 'List all CreditCards for the current User',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List all CreditCards for the current User',
      tags: ['CreditCards'],
    }),
    validator('header', type({ 'accept?': 'string', 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credit_cards/:id',
    describeRoute({
      description: '',
      operationId: 'Get a CreditCard',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get a CreditCard',
      tags: ['CreditCards'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
