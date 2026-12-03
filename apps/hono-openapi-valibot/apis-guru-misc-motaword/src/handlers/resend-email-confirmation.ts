import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
              v.intersect([
                OperationStatusSchema,
                v.object({
                  status: v.optional(v.picklist(['success', 'already_confirmed']), 'success'),
                }),
              ]),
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
