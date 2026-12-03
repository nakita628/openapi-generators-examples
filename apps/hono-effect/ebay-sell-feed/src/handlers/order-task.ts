import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateOrderTaskRequestSchema } from '../components'

export const orderTaskHandler = new Hono()
  .get(
    '/order_task',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          feed_type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          look_back_days: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          schedule_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_task',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateOrderTaskRequestSchema.annotate({ description: 'description not needed' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order_task/:task_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
