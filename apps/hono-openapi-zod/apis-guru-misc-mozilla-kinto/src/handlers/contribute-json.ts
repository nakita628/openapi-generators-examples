import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const contributeJsonHandler = new Hono().get(
  '/contribute.json',
  describeRoute({
    operationId: 'contribute',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.record(z.string(), z.any())) } },
        description: 'Return open source contributing information.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
