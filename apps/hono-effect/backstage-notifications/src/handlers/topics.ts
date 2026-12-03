import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NotificationSeveritySchema } from '../components'

export const topicsHandler = new Hono().get(
  '/topics',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        search: Schema.optionalKey(Schema.String),
        read: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        saved: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        createdAfter: Schema.optionalKey(Schema.String),
        minimumSeverity: Schema.optionalKey(NotificationSeveritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
