import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const exchangeScheduleHandler = new Hono().get(
  '/exchange_schedule',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        mic_name: Schema.optionalKey(Schema.String),
        mic_code: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
        date: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
