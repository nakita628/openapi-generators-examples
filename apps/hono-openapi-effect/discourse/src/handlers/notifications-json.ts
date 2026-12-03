import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const notificationsJsonHandler = new Hono().get(
  '/notifications.json',
  describeRoute({
    summary: 'Get the notifications that belong to the current user',
    tags: ['Notifications'],
    operationId: 'getNotifications',
    responses: {
      '200': {
        description: 'notifications',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  notifications: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        notification_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        read: Schema.optionalKey(Schema.Boolean),
                        created_at: Schema.optionalKey(Schema.String),
                        post_number: Schema.optionalKey(
                          Schema.NullOr(Schema.Number.check(Schema.isInt())),
                        ),
                        topic_id: Schema.optionalKey(
                          Schema.NullOr(Schema.Number.check(Schema.isInt())),
                        ),
                        slug: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        data: Schema.optionalKey(
                          Schema.Struct({
                            badge_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            badge_name: Schema.optionalKey(Schema.String),
                            badge_slug: Schema.optionalKey(Schema.String),
                            badge_title: Schema.optionalKey(Schema.Boolean),
                            username: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                  ),
                  total_rows_notifications: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  seen_notification_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  load_more_notifications: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
