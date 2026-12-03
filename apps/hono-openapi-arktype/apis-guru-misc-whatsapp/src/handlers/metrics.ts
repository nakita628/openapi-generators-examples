import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    deprecated: false,
    operationId: 'GetMetrics',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type({})) },
          'text/plain': { schema: resolver(type('string')) },
        },
        description: '',
      },
    },
    summary: 'Get-Metrics (since v2.21.3)',
    tags: ['Health'],
  }),
  validator('query', type({ 'format?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
