import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateInventoryTaskRequestSchema } from '../components'

export const inventoryTaskHandler = new Hono()
  .get(
    '/inventory_task',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_type: Schema.optionalKey(Schema.String),
          schedule_id: Schema.optionalKey(Schema.String),
          look_back_days: Schema.optionalKey(Schema.String),
          date_range: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory_task',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateInventoryTaskRequestSchema.annotate({
          description:
            'The request payload containing the version, feedType, and optional filterCriteria.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inventory_task/:task_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
