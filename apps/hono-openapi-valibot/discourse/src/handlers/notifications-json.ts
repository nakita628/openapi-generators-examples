import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  notifications: v.array(
                    v.partial(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        user_id: v.pipe(v.number(), v.integer()),
                        notification_type: v.pipe(v.number(), v.integer()),
                        read: v.boolean(),
                        created_at: v.string(),
                        post_number: v.nullable(v.pipe(v.number(), v.integer())),
                        topic_id: v.nullable(v.pipe(v.number(), v.integer())),
                        slug: v.nullable(v.string()),
                        data: v.partial(
                          v.object({
                            badge_id: v.pipe(v.number(), v.integer()),
                            badge_name: v.string(),
                            badge_slug: v.string(),
                            badge_title: v.boolean(),
                            username: v.string(),
                          }),
                        ),
                      }),
                    ),
                  ),
                  total_rows_notifications: v.pipe(v.number(), v.integer()),
                  seen_notification_id: v.pipe(v.number(), v.integer()),
                  load_more_notifications: v.string(),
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
