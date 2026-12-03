import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    tags: ['system'],
    summary: 'Prometheus metrics',
    description: 'Get Prometheus metrics',
    operationId: 'getMetrics',
    responses: {
      '200': {
        description: 'Metrics returned',
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
