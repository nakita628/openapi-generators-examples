import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  sValidator('param', v.object({ 'service-name': v.string() })),
  sValidator(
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
