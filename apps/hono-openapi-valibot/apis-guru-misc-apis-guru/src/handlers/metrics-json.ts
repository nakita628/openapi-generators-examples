import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { MetricsSchema } from '../components'

export const metricsJsonHandler = new Hono().get(
  '/metrics.json',
  describeRoute({
    description:
      'Some basic metrics for the entire directory.\nJust stunning numbers to put on a front page and are intended purely for WoW effect :)\n',
    operationId: 'getMetrics',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(MetricsSchema) } },
        description: 'OK',
      },
    },
    summary: 'Get basic metrics',
    tags: ['APIs'],
  }),
  (c) => { throw new Error('Not implemented') },
)
