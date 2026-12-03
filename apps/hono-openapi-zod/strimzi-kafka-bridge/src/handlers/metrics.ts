import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(z.string()) } },
        description: 'Metrics in Prometheus format retrieved successfully.',
      },
      '404': { description: 'The metrics endpoint is not enabled.' },
    },
    operationId: 'metrics',
    description: 'Retrieves the bridge metrics in Prometheus format.',
  }),
  (c) => { throw new Error('Not implemented') },
)
