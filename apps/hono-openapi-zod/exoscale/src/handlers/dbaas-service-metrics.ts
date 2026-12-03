import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(z.object({ metrics: z.object({}).exactOptional() })),
          },
        },
      },
    },
    description: 'Get metrics of DBaaS service',
    summary: 'Get metrics of DBaaS service',
    operationId: 'get-dbaas-service-metrics',
  }),
  validator('param', z.object({ 'service-name': z.string() })),
  validator(
    'json',
    z.object({
      period: z
        .enum(['hour', 'week', 'year', 'month', 'day'])
        .meta({ description: 'Metrics time period (default: hour)' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
