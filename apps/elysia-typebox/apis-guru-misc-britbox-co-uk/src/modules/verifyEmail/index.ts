import { Elysia, t } from 'elysia'
import { ServiceErrorSchema } from '../../components/schemas'
import { VerifyEmailModel } from './model'

export const verifyEmail = new Elysia()
  .model({ ServiceError: ServiceErrorSchema })
  .post('/verify-email', ({ query }) => { throw new Error('Not implemented') }, {
    query: VerifyEmailModel.verifyEmailQuery,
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
        'When an account is created an email is sent to the email address of the new account.\nThis contains a link, which once clicked, verifies the email address of the account is correct.\n\nThe link contains a token as a query parameter which should be passed as the authorization\nbearer token to this endpoint to complete email verification.\n\nThe token has en expiry, so if the link is not clicked before it expires, the account holder\nmay need to request a new verification email be sent. This can be done via the endpoint\n/account/request-email-verification.\n',
      operationId: 'verifyEmail',
      security: [{ verifyEmailAuth: [] }],
    },
  })
