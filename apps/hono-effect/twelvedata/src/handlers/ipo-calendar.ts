import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const ipoCalendarHandler = new Hono().get(
  '/ipo_calendar',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        exchange: Schema.optionalKey(Schema.String),
        mic_code: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
        start_date: Schema.optionalKey(Schema.String),
        end_date: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
