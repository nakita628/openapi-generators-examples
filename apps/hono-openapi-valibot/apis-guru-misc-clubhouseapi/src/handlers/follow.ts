import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const followHandler = new Hono().post(
  '/follow',
  describeRoute({
    responses: {
      '401': {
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
    summary: 'follows a user',
  }),
  validator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
