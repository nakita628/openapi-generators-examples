import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Metrics in Prometheus format retrieved successfully.',
      },
      '404': { description: 'The metrics endpoint is not enabled.' },
    },
    operationId: 'metrics',
    description: 'Retrieves the bridge metrics in Prometheus format.',
  }),
  (c) => { throw new Error('Not implemented') },
)
