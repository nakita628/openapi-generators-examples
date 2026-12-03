import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { OperationStatusSchema } from '../components'

export const resendEmailConfirmationHandler = new Hono().post(
  '/resend-email-confirmation',
  describeRoute({
    operationId: 'sendEmailConfirmation',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type(OperationStatusSchema).and(
                type({ 'status?': "'success' | 'already_confirmed'" }),
              ),
            ),
          },
        },
        description:
          'When confirmation email is sent, status is `success`, or `already_confirmed` when user has already confirmed their email address.',
      },
    },
    summary: 'Sends email confirmation email for current user',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
