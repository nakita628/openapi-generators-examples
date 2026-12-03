import { Elysia } from 'elysia'
import {
  AuthTokenSchema,
  AuthTokenPartialSchema,
  AuthTokenRequestSchema,
  AuthTokenRequestPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  RefreshTokenRequestSchema,
  RefreshTokenRequestPartialSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AuthToken: AuthTokenSchema,
    AuthTokenPartial: AuthTokenPartialSchema,
    AuthTokenRequest: AuthTokenRequestSchema,
    AuthTokenRequestPartial: AuthTokenRequestPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    RefreshTokenRequest: RefreshTokenRequestSchema,
    RefreshTokenRequestPartial: RefreshTokenRequestPartialSchema,
  })
  .post('/auth/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefreshTokenRequest',
    response: {
      201: 'AuthToken',
      400: AuthModel.auth_token_refreshResponse400,
      401: AuthModel.auth_token_refreshResponse401,
    },
    detail: {
      tags: ['auth'],
      description:
        'Reauthenticate the API user, issue a new `access_token`\nand `refresh_token` pair by providing the `refresh_token`\nin the request body.',
      operationId: 'auth_token_refresh',
    },
  })
  .post('/auth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthTokenRequest',
    response: {
      201: 'AuthToken',
      400: AuthModel.auth_token_createResponse400,
      401: AuthModel.auth_token_createResponse401,
    },
    detail: {
      tags: ['auth'],
      description: 'Authenticate an API user identified by `api_key` and\n`api_secret`.',
      operationId: 'auth_token_create',
    },
  })
