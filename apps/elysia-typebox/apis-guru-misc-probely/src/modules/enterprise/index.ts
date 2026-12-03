import { Elysia } from 'elysia'
import {
  LoginSchema,
  PasswordSchema,
  TokenSchema,
  TokenBodySchema,
  TtlSchema,
  UsernameSchema,
} from '../../components/schemas'
import { EnterpriseModel } from './model'

export const enterprise = new Elysia()
  .model({
    Login: LoginSchema,
    Password: PasswordSchema,
    Token: TokenSchema,
    TokenBody: TokenBodySchema,
    Ttl: TtlSchema,
    Username: UsernameSchema,
  })
  .post('/enterprise/auth/obtain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Login',
    response: {
      200: EnterpriseModel.postEnterpriseAuthObtainResponse200,
      400: EnterpriseModel.postEnterpriseAuthObtainResponse400,
      500: EnterpriseModel.postEnterpriseAuthObtainResponse500,
    },
    detail: {
      tags: ['Login'],
      summary: 'Enterprise user authentication',
      description:
        'The received token should be used for authenticated requests by including in the Authorization header as `Authorization: JWT <token>`.\n',
      operationId: 'postEnterpriseAuthObtain',
    },
  })
  .post('/enterprise/auth/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: EnterpriseModel.postEnterpriseAuthRefreshBody,
    response: {
      200: EnterpriseModel.postEnterpriseAuthRefreshResponse200,
      400: EnterpriseModel.postEnterpriseAuthRefreshResponse400,
      500: EnterpriseModel.postEnterpriseAuthRefreshResponse500,
    },
    detail: {
      tags: ['Login'],
      summary: 'Enterprise token refresh',
      operationId: 'postEnterpriseAuthRefresh',
    },
  })
  .post('/enterprise/auth/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: EnterpriseModel.postEnterpriseAuthRevokeBody,
    response: {
      200: EnterpriseModel.postEnterpriseAuthRevokeResponse200,
      400: EnterpriseModel.postEnterpriseAuthRevokeResponse400,
      500: EnterpriseModel.postEnterpriseAuthRevokeResponse500,
    },
    detail: {
      tags: ['Login'],
      summary: 'Enterprise token revokation',
      operationId: 'postEnterpriseAuthRevoke',
    },
  })
  .post('/enterprise/auth/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: EnterpriseModel.postEnterpriseAuthVerifyBody,
    response: {
      200: EnterpriseModel.postEnterpriseAuthVerifyResponse200,
      400: EnterpriseModel.postEnterpriseAuthVerifyResponse400,
      500: EnterpriseModel.postEnterpriseAuthVerifyResponse500,
    },
    detail: {
      tags: ['Login'],
      summary: 'Enterprise token verification',
      description: 'Check for the validity of a user token.\n',
      operationId: 'postEnterpriseAuthVerify',
    },
  })
