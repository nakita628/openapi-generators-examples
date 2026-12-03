import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _400Response, _401Response } from '../components'

export const notificationsHandler = new Hono().post(
  '/notifications/register',
  describeRoute({
    summary: 'Register for notifications',
    operationId: 'RegisterForLiveNotifications',
    tags: ['Internal'],
    responses: {
      '200': { description: 'Successfully added notification channel' },
      '400': _400Response,
      '401': _401Response,
    },
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
  validator(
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
