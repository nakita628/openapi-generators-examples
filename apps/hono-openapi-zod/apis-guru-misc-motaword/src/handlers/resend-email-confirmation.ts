import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.intersection(
                OperationStatusSchema,
                z.object({
                  status: z
                    .enum(['success', 'already_confirmed'])
                    .default('success')
                    .exactOptional(),
                }),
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
