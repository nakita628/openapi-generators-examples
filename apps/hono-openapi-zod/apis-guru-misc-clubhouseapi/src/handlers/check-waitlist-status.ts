import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const checkWaitlistStatusHandler = new Hono().post(
  '/check_waitlist_status',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              waitlisted: { value: { is_onboarding: true, is_waitlisted: true, success: true } },
            },
          },
        },
        description: 'got waitlist status',
      },
      '401': {
        content: {
          'application/json': {
            examples: {
              error: { value: { detail: 'Authentication credentials were not provided.' } },
            },
          },
        },
        description: 'authorization not provided',
      },
    },
    summary: 'checks waitlist status.',
  }),
  (c) => { throw new Error('Not implemented') },
)
