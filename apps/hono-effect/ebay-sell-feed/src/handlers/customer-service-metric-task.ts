import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateServiceMetricsTaskRequestSchema } from '../components'

export const customerServiceMetricTaskHandler = new Hono()
  .get(
    '/customer_service_metric_task',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          feed_type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          look_back_days: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_service_metric_task',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'accept-language': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateServiceMetricsTaskRequestSchema.annotate({
          description: 'Request payload containing version, feedType, and optional filterCriteria.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customer_service_metric_task/:task_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
