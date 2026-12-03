import { Elysia } from 'elysia'
import { ClerkErrorSchema, ClerkErrorsSchema, SignInTokenSchema } from '../../components/schemas'
import { SignInTokensModel } from './model'

export const signInTokens = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    SignInToken: SignInTokenSchema,
  })
  .post('/sign_in_tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: SignInTokensModel.CreateSignInTokenBody,
    response: { 200: 'SignInToken', 403: 'ClerkErrors', 404: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Sign-in Tokens'],
      summary: 'Create sign-in token',
      description:
        'Creates a new sign-in token and associates it with the given user.\nBy default, sign-in tokens expire in 30 days.\nYou can optionally supply a different duration in seconds using the `expires_in_seconds` property.',
      operationId: 'CreateSignInToken',
    },
  })
  .post('/sign_in_tokens/:sign_in_token_id/revoke', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignInTokensModel.RevokeSignInTokenParams,
    response: { 200: 'SignInToken', 400: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Sign-in Tokens'],
      summary: 'Revoke the given sign-in token',
      description: 'Revokes a pending sign-in token',
      operationId: 'RevokeSignInToken',
    },
  })
