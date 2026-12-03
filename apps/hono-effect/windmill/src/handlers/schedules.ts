import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const schedulesHandler = new Hono().post(
  '/schedules/preview',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        schedule: Schema.String,
        timezone: Schema.String,
        cron_version: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
