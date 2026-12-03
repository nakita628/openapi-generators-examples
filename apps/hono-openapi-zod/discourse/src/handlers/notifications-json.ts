import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                notifications: z
                  .array(
                    z.object({
                      id: z.int().exactOptional(),
                      user_id: z.int().exactOptional(),
                      notification_type: z.int().exactOptional(),
                      read: z.boolean().exactOptional(),
                      created_at: z.string().exactOptional(),
                      post_number: z.int().nullable().exactOptional(),
                      topic_id: z.int().nullable().exactOptional(),
                      slug: z.string().nullable().exactOptional(),
                      data: z
                        .object({
                          badge_id: z.int().exactOptional(),
                          badge_name: z.string().exactOptional(),
                          badge_slug: z.string().exactOptional(),
                          badge_title: z.boolean().exactOptional(),
                          username: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                total_rows_notifications: z.int().exactOptional(),
                seen_notification_id: z.int().exactOptional(),
                load_more_notifications: z.string().exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
