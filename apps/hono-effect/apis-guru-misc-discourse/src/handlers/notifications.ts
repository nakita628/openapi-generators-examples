import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: '(optional) Leave off to mark all notifications as\nread',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
