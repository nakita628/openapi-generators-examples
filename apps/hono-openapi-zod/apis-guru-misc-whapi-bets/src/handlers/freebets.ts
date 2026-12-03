import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FreeBetSchema } from '../components'

export const freebetsHandler = new Hono().get(
  '/freebets',
  describeRoute({
    description: 'Retrieves the current free bets available for a customer.',
    operationId: 'getFreeBets',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FreeBetSchema) } },
        description: 'Success',
      },
      '204': { description: 'No Free Bets' },
    },
    summary: 'Returns available free bets',
    tags: ['Bets'],
  }),
  validator(
    'query',
    z.object({
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
