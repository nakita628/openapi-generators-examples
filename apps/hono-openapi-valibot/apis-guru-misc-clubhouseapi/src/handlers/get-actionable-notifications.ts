import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const getActionableNotificationsHandler = new Hono().get(
  '/get_actionable_notifications',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              empty: {
                value: { count: 0, next: null, notifications: [], previous: null, success: true },
              },
            },
          },
        },
        description: 'Returns a list of actionable notifications.',
      },
    },
    summary: 'get actionable notifications (the bell again)',
  }),
  (c) => { throw new Error('Not implemented') },
)
