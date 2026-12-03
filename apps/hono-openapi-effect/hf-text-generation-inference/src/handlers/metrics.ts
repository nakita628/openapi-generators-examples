import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    tags: ['Text Generation Inference'],
    summary: 'Prometheus metrics scrape endpoint',
    operationId: 'metrics',
    responses: {
      '200': {
        description: 'Prometheus Metrics',
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
