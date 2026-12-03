import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  describeRoute({
    summary: 'Mark notifications as read',
    tags: ['Notifications'],
    operationId: 'markNotificationsAsRead',
    responses: {
      '200': {
        description: 'notifications marked read',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ success: Schema.optionalKey(Schema.String) }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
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
