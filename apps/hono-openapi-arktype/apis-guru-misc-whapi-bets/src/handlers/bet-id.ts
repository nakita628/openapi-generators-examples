import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CashInResponseSchema, ErrorsSchema } from '../components'

export const betIdHandler = new Hono().put(
  '/:betId/cashin',
  describeRoute({
    description:
      'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer. If the customers monitor bets they can cash in a bet at any point before the event ends.',
    operationId: 'cashin',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CashInResponseSchema) } },
        description: 'Success',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorsSchema) } },
        description: 'Errors',
      },
      '409': {
        content: { 'application/json': { schema: resolver(ErrorsSchema) } },
        description: 'Errors',
      },
    },
    summary:
      'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer',
    tags: ['Bets'],
  }),
  validator('param', type({ betId: 'string' })),
  validator(
    'query',
    type({
      cashInValue: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      cashinBetDelayId: 'string',
    }),
  ),
  validator(
    'header',
    type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
