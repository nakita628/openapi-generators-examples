import { Elysia } from 'elysia'
import {
  AccessTokenSchema,
  AuthenticatePayloadSchema,
  BadRequestSchema,
  RefreshTokenPayloadSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AccessToken: AccessTokenSchema,
    AuthenticatePayload: AuthenticatePayloadSchema,
    BadRequest: BadRequestSchema,
    RefreshTokenPayload: RefreshTokenPayloadSchema,
  })
  .post('/auth/api-key', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticatePayload',
    response: { 200: 'AccessToken', 400: 'BadRequest' },
    detail: {
      tags: ['Authentication'],
      summary: 'Authenticate',
      description:
        'To get started, submit your API key in the body of your request. api.video returns an access token that is valid for one hour (3600 seconds). A refresh token is also returned. View a [tutorial](https://api.video/blog/tutorials/authentication-tutorial) on authentication.\nAll tutorials using the [authentication endpoint](https://api.video/blog/endpoints/authenticate)',
      operationId: 'POST_auth-api-key',
    },
  })
  .post('/auth/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefreshTokenPayload',
    response: { 200: 'AccessToken', 400: 'BadRequest' },
    detail: {
      tags: ['Authentication'],
      summary: 'Refresh token',
      description:
        'Use the refresh endpoint with the refresh token you received when you first authenticated using the api-key endpoint. Send the refresh token in the body of your request. The api.video API returns a new access token that is valid for one hour (3600 seconds) and a new refresh token. \n',
      operationId: 'POST_auth-refresh',
    },
  })
