import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    tags: ['Miscellaneous'],
    description: 'healthcheck endpoint',
    operationId: 'getHealthCheck',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(z.object({ data: z.boolean().exactOptional() })) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
