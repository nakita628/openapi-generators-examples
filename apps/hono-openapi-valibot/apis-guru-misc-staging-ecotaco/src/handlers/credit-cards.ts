import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    validator('header', v.partial(v.object({ accept: v.string(), 'accept-language': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
