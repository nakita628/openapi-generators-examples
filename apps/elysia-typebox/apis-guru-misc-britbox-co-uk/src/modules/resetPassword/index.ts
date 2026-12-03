import { Elysia, t } from 'elysia'
import { PasswordResetRequestSchema, ServiceErrorSchema } from '../../components/schemas'
import { ResetPasswordModel } from './model'

export const resetPassword = new Elysia()
  .model({ PasswordResetRequest: PasswordResetRequestSchema, ServiceError: ServiceErrorSchema })
  .post('/reset-password', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ResetPasswordModel.resetPasswordQuery,
    body: 'PasswordResetRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['support'],
      description:
        'When a user requests to reset their password via the /request-password-reset endpoint, an\nemail is sent to the email address of the primary profile of the account. This email contains a link\nwith a reset token as query parameter. The link should take the user to the "reset-password"\npage of the website.\n\nFrom the reset-password page a user should enter the new password they wish to use. \nIt should then be submitted to this endpoint,\nalong with the reset token from the email link. \nThe token should be provided in the body as resetToken property.\n',
      operationId: 'resetPassword',
    },
  })
