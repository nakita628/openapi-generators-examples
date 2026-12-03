import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotificationPostRequestSchema,
  NotificationResponseSchema,
  PinterestLibErrorSchema,
} from '../components'

export const notificationsHandler = new Hono().post(
  '/notifications',
  describeRoute({
    operationId: 'notification/post',
    summary: 'Receive notifications from external partners.',
    description:
      "Used by third-party partners to send notifications to Pinterest. These notifications could be specific for your use-case or generic notification that are accepted by Pinterests' systems. This API is gated and you need to request access to this feature.",
    responses: {
      '200': {
        description: 'The request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotificationResponseSchema)),
          },
        },
      },
      '400': {
        description: 'The request could not be understood by the server due to unexpected data.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      default: {
        description: 'An unexpected error response.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
    },
    security: [
      { pinterest_oauth2: ['user_accounts:read'] },
      { client_credentials: ['user_accounts:read'] },
    ],
    tags: ['notification'],
  }),
  validator('json', Schema.toStandardSchemaV1(NotificationPostRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
