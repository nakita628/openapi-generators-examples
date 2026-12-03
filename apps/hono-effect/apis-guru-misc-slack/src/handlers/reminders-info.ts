import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const remindersInfoHandler = new Hono().get(
  '/reminders.info',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.optionalKey(Schema.String),
        reminder: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
