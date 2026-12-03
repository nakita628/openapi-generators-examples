import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const inviteFromWaitlistHandler = new Hono().post(
  '/invite_from_waitlist',
  describeRoute({
    responses: {
      '400': {
        content: {
          'application/json': {
            examples: {
              someOtherError: { value: { error_message: '', success: false } },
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
        description: 'your own account is waitlisted, or some other error occurred',
      },
    },
    summary: 'wave to another user on the waitlist to give them access',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
