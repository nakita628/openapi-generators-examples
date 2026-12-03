import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    summary: 'Retrieve Prometheus metrics for checks',
    responses: {
      '200': {
        description: 'Metrics in Prometheus format',
        content: { 'text/plain': { schema: resolver(v.string()) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
