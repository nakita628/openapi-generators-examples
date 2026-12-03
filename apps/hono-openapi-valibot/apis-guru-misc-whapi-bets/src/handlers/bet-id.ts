import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ betId: v.string() })),
  validator(
    'query',
    v.object({
      cashInValue: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      cashinBetDelayId: v.string(),
    }),
  ),
  validator(
    'header',
    v.object({
      apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
      apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
