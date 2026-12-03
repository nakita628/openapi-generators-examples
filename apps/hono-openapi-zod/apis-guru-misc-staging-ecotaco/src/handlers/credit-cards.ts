import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
