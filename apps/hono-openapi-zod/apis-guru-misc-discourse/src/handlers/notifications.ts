import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  describeRoute({
    operationId: 'markNotificationsAsRead',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ success: z.string().exactOptional() })),
          },
        },
        description: 'notifications marked read',
      },
    },
    summary: 'Mark notifications as read',
    tags: ['Notifications'],
  }),
  validator(
    'json',
    z.object({
      id: z
        .int()
        .meta({ description: '(optional) Leave off to mark all notifications as\nread' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
