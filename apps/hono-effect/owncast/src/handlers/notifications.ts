import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const notificationsHandler = new Hono().post(
  '/notifications/register',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of notification channel' }),
        ),
        destination: Schema.optionalKey(
          Schema.String.annotate({ description: 'Target of the notification in the channel' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
