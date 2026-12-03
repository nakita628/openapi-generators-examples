import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'server_info',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.record(z.string(), z.any())) } },
        description: 'Return information about the running Instance.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
