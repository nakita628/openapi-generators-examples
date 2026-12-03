import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
          'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
