import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const customerServiceMetricHandler = new Hono().get(
  '/customer_service_metric/:customer_service_metric_type/:evaluation_type',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        customer_service_metric_type: Schema.String,
        evaluation_type: Schema.String,
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ evaluation_marketplace_id: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
