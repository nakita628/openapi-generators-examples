import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  describeRoute({
    summary: 'Mark notifications as read',
    tags: ['Notifications'],
    operationId: 'markNotificationsAsRead',
    responses: {
      '200': {
        description: 'notifications marked read',
        content: { 'application/json': { schema: resolver(type({ 'success?': 'string' })) } },
      },
    },
  }),
  validator(
    'json',
    type({
      'id?': type('number.integer').describe(
        '(optional) Leave off to mark all notifications as\nread',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
