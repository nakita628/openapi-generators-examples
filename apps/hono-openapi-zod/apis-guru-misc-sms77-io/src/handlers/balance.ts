import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    operationId: 'Balance',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(z.float32().meta({ examples: [12.34] })) } },
        description: 'OK',
      },
    },
    tags: ['balance'],
  }),
  (c) => { throw new Error('Not implemented') },
)
