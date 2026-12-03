import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary: 'Prometheus metrics scrape endpoint',
    operationId: 'metrics',
    responses: {
      '200': {
        description: 'Prometheus Metrics',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
