import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
        content: { 'text/plain': { schema: resolver(z.string()) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
