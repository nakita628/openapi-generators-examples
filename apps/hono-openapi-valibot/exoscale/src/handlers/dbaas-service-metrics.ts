import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(v.partial(v.object({ metrics: v.object({}) }))) },
        },
      },
    },
    description: 'Get metrics of DBaaS service',
    summary: 'Get metrics of DBaaS service',
    operationId: 'get-dbaas-service-metrics',
  }),
  validator('param', v.object({ 'service-name': v.string() })),
  validator(
    'json',
    v.partial(
      v.object({
        period: v.pipe(
          v.picklist(['hour', 'week', 'year', 'month', 'day']),
          v.description('Metrics time period (default: hour)'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
