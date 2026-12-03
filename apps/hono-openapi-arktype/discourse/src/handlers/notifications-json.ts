import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'notifications?': type(
                  type({
                    'id?': 'number.integer',
                    'user_id?': 'number.integer',
                    'notification_type?': 'number.integer',
                    'read?': 'boolean',
                    'created_at?': 'string',
                    'post_number?': 'number.integer | null',
                    'topic_id?': 'number.integer | null',
                    'slug?': 'string | null',
                    'data?': type({
                      'badge_id?': 'number.integer',
                      'badge_name?': 'string',
                      'badge_slug?': 'string',
                      'badge_title?': 'boolean',
                      'username?': 'string',
                    }),
                  }),
                ).array(),
                'total_rows_notifications?': 'number.integer',
                'seen_notification_id?': 'number.integer',
                'load_more_notifications?': 'string',
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
