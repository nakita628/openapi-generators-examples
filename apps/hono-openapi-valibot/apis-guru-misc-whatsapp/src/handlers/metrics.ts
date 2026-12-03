import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    deprecated: false,
    operationId: 'GetMetrics',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(v.object({})) },
          'text/plain': { schema: resolver(v.string()) },
        },
        description: '',
      },
    },
    summary: 'Get-Metrics (since v2.21.3)',
    tags: ['Health'],
  }),
  validator('query', v.partial(v.object({ format: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
