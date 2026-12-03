import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const customerServiceMetricHandler = new Hono().get(
  '/customer_service_metric/:customer_service_metric_type/:evaluation_type',
  tbValidator(
    'param',
    Type.Object({ customer_service_metric_type: Type.String(), evaluation_type: Type.String() }),
  ),
  tbValidator('query', Type.Object({ evaluation_marketplace_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
