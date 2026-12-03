import { Elysia, t } from 'elysia'
import { ErrorSchema, VerifyEmailSchema } from '../../components/schemas'
import { VerifyEmailModel } from './model'

export const verifyEmail = new Elysia()
  .model({ Error: ErrorSchema, VerifyEmail: VerifyEmailSchema })
  .put('/verify-email', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: VerifyEmailModel.consumeVerificationRequestQuery,
    body: 'VerifyEmail',
    response: { 200: t.Void(), 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['UserVerificationTokens'],
      summary: 'Verify a user using an email verification token',
      description: 'Consumes an email verification token and verifies the user associated with it.',
      operationId: 'consumeVerificationRequest',
    },
  })
  .post('/verify-email', ({ query }) => { throw new Error('Not implemented') }, {
    query: VerifyEmailModel.createValidationRequestQuery,
    response: { 201: t.Void(), 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['UserVerificationTokens'],
      summary: 'Create an email verification request',
      description: 'Creates an email verification request',
      operationId: 'createValidationRequest',
    },
  })
