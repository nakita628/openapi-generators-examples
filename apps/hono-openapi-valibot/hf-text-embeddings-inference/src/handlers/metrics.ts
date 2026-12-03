import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary: 'Prometheus metrics scrape endpoint',
    operationId: 'metrics',
    responses: {
      '200': {
        description: 'Prometheus Metrics',
        content: { 'text/plain': { schema: resolver(v.string()) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
