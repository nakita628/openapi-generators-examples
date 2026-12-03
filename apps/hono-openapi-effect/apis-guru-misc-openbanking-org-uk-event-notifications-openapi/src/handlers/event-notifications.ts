import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const eventNotificationsHandler = new Hono().post(
  '/event-notifications',
  describeRoute({
    operationId: 'CreateEventNotification',
    responses: { '202': { description: 'Accepted' } },
    summary: 'Send an event notification',
    tags: ['Event Notification'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-fapi-financial-id': Schema.String,
        'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
