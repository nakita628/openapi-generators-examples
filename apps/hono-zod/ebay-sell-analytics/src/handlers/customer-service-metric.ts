import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const customerServiceMetricHandler = new Hono().get(
  '/customer_service_metric/:customer_service_metric_type/:evaluation_type',
  sValidator(
    'param',
    z.object({ customer_service_metric_type: z.string(), evaluation_type: z.string() }),
  ),
  sValidator('query', z.object({ evaluation_marketplace_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
