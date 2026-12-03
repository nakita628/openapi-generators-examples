import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const getWelcomeChannelHandler = new Hono().get(
  '/get_welcome_channel',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { defaultSettings: { value: { is_empty: true, success: true } } },
          },
        },
        description: 'empty???',
      },
    },
    summary: 'called during signup',
  }),
  (c) => { throw new Error('Not implemented') },
)
