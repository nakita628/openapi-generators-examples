import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateUserScheduleRequestSchema, UpdateUserScheduleRequestSchema } from '../components'

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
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
  .post(
    '/schedule',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateUserScheduleRequestSchema.annotate({
          description:
            'In the request payload: <strong>feedType</strong> and <strong>scheduleTemplateId</strong> are required; <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/:schedule_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/schedule/:schedule_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateUserScheduleRequestSchema.annotate({
          description:
            'In the request payload: <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/:schedule_id/download_result_file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
