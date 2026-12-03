import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const customerServiceMetricHandler = new Hono().get(
  '/customer_service_metric/:customer_service_metric_type/:evaluation_type',
  sValidator('param', type({ customer_service_metric_type: 'string', evaluation_type: 'string' })),
  sValidator('query', type({ evaluation_marketplace_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
