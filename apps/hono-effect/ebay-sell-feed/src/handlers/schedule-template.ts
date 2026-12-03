import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const scheduleTemplateHandler = new Hono()
  .get(
    '/schedule_template',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_type: Schema.String,
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule_template/:schedule_template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ schedule_template_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
