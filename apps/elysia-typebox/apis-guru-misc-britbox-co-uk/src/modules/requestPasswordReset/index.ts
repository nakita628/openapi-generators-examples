import { Elysia, t } from 'elysia'
import { PasswordResetEmailRequestSchema, ServiceErrorSchema } from '../../components/schemas'
import { RequestPasswordResetModel } from './model'

export const requestPasswordReset = new Elysia()
  .model({
    PasswordResetEmailRequest: PasswordResetEmailRequestSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/request-password-reset', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RequestPasswordResetModel.forgotPasswordQuery,
    body: 'PasswordResetEmailRequest',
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
        'Request the password of an account\'s primary profile be reset.\n\nShould be called when a user has forgotten their password.\n\nThis will send an email with a password reset link to the email address of the\nprimary profile of an account.\n\nThe link, once clicked, should take the user to the "reset-password" page of the\nwebsite. Here they will enter their new password and submit to the /reset-password\nendpoint here, along with the password reset token provided in the original link.\n',
      operationId: 'forgotPassword',
    },
  })
