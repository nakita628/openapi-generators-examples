import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  sValidator('param', type({ 'service-name': 'string' })),
  sValidator(
    'json',
    type({
      'period?': type("'hour' | 'week' | 'year' | 'month' | 'day'").describe(
        'Metrics time period (default: hour)',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
