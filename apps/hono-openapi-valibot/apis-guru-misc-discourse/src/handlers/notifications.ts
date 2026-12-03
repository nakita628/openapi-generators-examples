import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  describeRoute({
    operationId: 'markNotificationsAsRead',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(v.partial(v.object({ success: v.string() }))) },
        },
        description: 'notifications marked read',
      },
    },
    summary: 'Mark notifications as read',
    tags: ['Notifications'],
  }),
  validator(
    'json',
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('(optional) Leave off to mark all notifications as\nread'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
