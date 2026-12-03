import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    deprecated: false,
    operationId: 'GetMetrics',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(z.object({})) },
          'text/plain': { schema: resolver(z.string()) },
        },
        description: '',
      },
    },
    summary: 'Get-Metrics (since v2.21.3)',
    tags: ['Health'],
  }),
  validator('query', z.object({ format: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
