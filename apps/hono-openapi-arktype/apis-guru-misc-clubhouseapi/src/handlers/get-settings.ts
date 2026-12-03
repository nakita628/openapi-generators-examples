import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const getSettingsHandler = new Hono().get(
  '/get_settings',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              defaultSettings: {
                value: {
                  notifications_enable_trending: true,
                  notifications_frequency: 3,
                  notifications_is_paused: false,
                  success: true,
                },
              },
            },
          },
        },
        description: 'notification settings',
      },
    },
    summary: 'get notification settings',
  }),
  (c) => { throw new Error('Not implemented') },
)
