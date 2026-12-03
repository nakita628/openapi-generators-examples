import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    tags: ['Miscellaneous'],
    description: 'healthcheck endpoint',
    operationId: 'getHealthCheck',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
