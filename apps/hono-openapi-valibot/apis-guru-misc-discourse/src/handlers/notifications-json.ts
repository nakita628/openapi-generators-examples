import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const notificationsJsonHandler = new Hono().get(
  '/notifications.json',
  describeRoute({
    operationId: 'getNotifications',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  load_more_notifications: v.string(),
                  notifications: v.array(
                    v.partial(
                      v.object({
                        created_at: v.string(),
                        data: v.partial(
                          v.object({
                            badge_id: v.pipe(v.number(), v.integer()),
                            badge_name: v.string(),
                            badge_slug: v.string(),
                            badge_title: v.boolean(),
                            username: v.string(),
                          }),
                        ),
                        id: v.pipe(v.number(), v.integer()),
                        notification_type: v.pipe(v.number(), v.integer()),
                        post_number: v.nullable(v.string()),
                        read: v.boolean(),
                        slug: v.nullable(v.string()),
                        topic_id: v.nullable(v.pipe(v.number(), v.integer())),
                        user_id: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  ),
                  seen_notification_id: v.pipe(v.number(), v.integer()),
                  total_rows_notifications: v.pipe(v.number(), v.integer()),
                }),
              ),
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
