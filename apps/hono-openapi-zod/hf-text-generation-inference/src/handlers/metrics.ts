import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    tags: ['Text Generation Inference'],
    summary: 'Prometheus metrics scrape endpoint',
    operationId: 'metrics',
    responses: {
      '200': {
        description: 'Prometheus Metrics',
        content: { 'text/plain': { schema: resolver(z.string()) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
