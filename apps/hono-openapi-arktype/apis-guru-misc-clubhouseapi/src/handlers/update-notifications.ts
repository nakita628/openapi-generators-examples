import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const updateNotificationsHandler = new Hono().post(
  '/update_notifications',
  describeRoute({
    responses: {
      '400': {
        content: {
          'application/json': {
            examples: {
              waitlisted: {
                value: {
                  error_message:
                    'Your account is waitlisted. Please contact us if this is in error.',
                  success: false,
                },
              },
            },
          },
        },
        description: 'waitlisted',
      },
    },
    summary: 'updates notification during signup.',
  }),
  validator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
