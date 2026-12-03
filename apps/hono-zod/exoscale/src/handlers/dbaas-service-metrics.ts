import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  sValidator('param', z.object({ 'service-name': z.string() })),
  sValidator(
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
