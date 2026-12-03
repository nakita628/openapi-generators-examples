import { Elysia } from 'elysia'
import {
  LoginSchema,
  PasswordSchema,
  TokenSchema,
  TokenBodySchema,
  TtlSchema,
  UsernameSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    Login: LoginSchema,
    Password: PasswordSchema,
    Token: TokenSchema,
    TokenBody: TokenBodySchema,
    Ttl: TtlSchema,
    Username: UsernameSchema,
  })
  .post('/auth/obtain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Login',
    response: {
      200: AuthModel.postAuthObtainResponse200,
      400: AuthModel.postAuthObtainResponse400,
      500: AuthModel.postAuthObtainResponse500,
    },
    detail: {
      tags: ['Login'],
      summary: 'Authenticate user',
      description:
        'The received token should be used for authenticated requests by including in the Authorization header as `Authorization: JWT <token>`.\n',
      operationId: 'postAuthObtain',
    },
  })
  .post('/auth/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthRefreshBody,
    response: {
      200: AuthModel.postAuthRefreshResponse200,
      400: AuthModel.postAuthRefreshResponse400,
      500: AuthModel.postAuthRefreshResponse500,
    },
    detail: {
      tags: ['Login'],
      summary: 'Replace token with a new one',
      operationId: 'postAuthRefresh',
    },
  })
  .post('/auth/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthRevokeBody,
    response: {
      200: AuthModel.postAuthRevokeResponse200,
      400: AuthModel.postAuthRevokeResponse400,
      500: AuthModel.postAuthRevokeResponse500,
    },
    detail: { tags: ['Login'], summary: 'Revoke a token', operationId: 'postAuthRevoke' },
  })
  .post('/auth/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthVerifyBody,
    response: {
      200: AuthModel.postAuthVerifyResponse200,
      400: AuthModel.postAuthVerifyResponse400,
      500: AuthModel.postAuthVerifyResponse500,
    },
    detail: {
      tags: ['Login'],
      summary: 'Verify a token',
      description: 'Check for the validity of a user token.\n',
      operationId: 'postAuthVerify',
    },
  })
