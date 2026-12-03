import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(type({ 'metrics?': type({}) })) } },
      },
    },
    description: 'Get metrics of DBaaS service',
    summary: 'Get metrics of DBaaS service',
    operationId: 'get-dbaas-service-metrics',
  }),
  validator('param', type({ 'service-name': 'string' })),
  validator(
    'json',
    type({
      'period?': type("'hour' | 'week' | 'year' | 'month' | 'day'").describe(
        'Metrics time period (default: hour)',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
