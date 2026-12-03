import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobScheduleUpdateRequestSchema,
} from '../components'

export const shuttleJobSchedulesHandler = new Hono()
  .get(
    '/shuttle_job_schedules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_job_schedules',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShuttleJobScheduleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_schedule_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_schedule_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShuttleJobScheduleUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_schedule_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
