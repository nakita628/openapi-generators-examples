import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  OAuthTokenGenerateRequestSchema,
  OAuthTokenRefreshRequestSchema,
  OAuthTokenResponseSchema,
} from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    OAuthTokenGenerateRequest: OAuthTokenGenerateRequestSchema,
    OAuthTokenRefreshRequest: OAuthTokenRefreshRequestSchema,
    OAuthTokenResponse: OAuthTokenResponseSchema,
  })
  .post('/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthTokenGenerateRequest',
    response: { 200: 'OAuthTokenResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['OAuth'],
      summary: 'OAuth Token Generate',
      description:
        'Once you have retrieved the code from the user callback, you will need to exchange it for an access token via a backend call.',
      operationId: 'oauthTokenGenerate',
    },
  })
  .post('/oauth/token?refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthTokenRefreshRequest',
    response: { 200: 'OAuthTokenResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['OAuth'],
      summary: 'OAuth Token Refresh',
      description:
        'Access tokens are only valid for a given period of time (typically one hour) for security reasons. Whenever acquiring an new access token its TTL is also given (see `expires_in`), along with a refresh token that can be used to acquire a new access token after the current one has expired.',
      operationId: 'oauthTokenRefresh',
    },
  })
