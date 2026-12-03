import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const customerServiceMetricHandler = new Hono().get(
  '/customer_service_metric/:customer_service_metric_type/:evaluation_type',
  sValidator(
    'param',
    v.object({ customer_service_metric_type: v.string(), evaluation_type: v.string() }),
  ),
  sValidator('query', v.object({ evaluation_marketplace_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
