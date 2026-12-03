import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const notificationsJsonHandler = new Hono().get(
  '/notifications.json',
  describeRoute({
    operationId: 'getNotifications',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'load_more_notifications?': 'string',
                'notifications?': type(
                  type({
                    'created_at?': 'string',
                    'data?': type({
                      'badge_id?': 'number.integer',
                      'badge_name?': 'string',
                      'badge_slug?': 'string',
                      'badge_title?': 'boolean',
                      'username?': 'string',
                    }),
                    'id?': 'number.integer',
                    'notification_type?': 'number.integer',
                    'post_number?': 'string | null',
                    'read?': 'boolean',
                    'slug?': 'string | null',
                    'topic_id?': 'number.integer | null',
                    'user_id?': 'number.integer',
                  }),
                ).array(),
                'seen_notification_id?': 'number.integer',
                'total_rows_notifications?': 'number.integer',
              }),
            ),
          },
        },
        description: 'notifications',
      },
    },
    summary: 'Get the notifications that belong to the current user',
    tags: ['Notifications'],
  }),
  (c) => { throw new Error('Not implemented') },
)
