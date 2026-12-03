import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const inviteToAppHandler = new Hono().post(
  '/invite_to_app',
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
        description: "your own account doesn't have an invite either",
      },
    },
    summary: 'invite a user to the app, using one of your invites',
  }),
  validator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
