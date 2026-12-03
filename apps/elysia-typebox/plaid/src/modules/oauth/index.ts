import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  OAuthAccessTokenSchema,
  OAuthAnyTokenSchema,
  OAuthErrorCodeSchema,
  OAuthErrorDescriptionSchema,
  OAuthErrorResponseSchema,
  OAuthErrorURISchema,
  OAuthGrantTypeSchema,
  OAuthIntrospectRequestSchema,
  OAuthIntrospectResponseSchema,
  OAuthRefreshTokenSchema,
  OAuthRevokeRequestSchema,
  OAuthRevokeResponseSchema,
  OAuthScopeSchema,
  OAuthSubjectTokenTypeSchema,
  OAuthTokenRequestSchema,
  OAuthTokenResponseSchema,
  OauthAPISecretSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    OAuthAccessToken: OAuthAccessTokenSchema,
    OAuthAnyToken: OAuthAnyTokenSchema,
    OAuthErrorCode: OAuthErrorCodeSchema,
    OAuthErrorDescription: OAuthErrorDescriptionSchema,
    OAuthErrorResponse: OAuthErrorResponseSchema,
    OAuthErrorURI: OAuthErrorURISchema,
    OAuthGrantType: OAuthGrantTypeSchema,
    OAuthIntrospectRequest: OAuthIntrospectRequestSchema,
    OAuthIntrospectResponse: OAuthIntrospectResponseSchema,
    OAuthRefreshToken: OAuthRefreshTokenSchema,
    OAuthRevokeRequest: OAuthRevokeRequestSchema,
    OAuthRevokeResponse: OAuthRevokeResponseSchema,
    OAuthScope: OAuthScopeSchema,
    OAuthSubjectTokenType: OAuthSubjectTokenTypeSchema,
    OAuthTokenRequest: OAuthTokenRequestSchema,
    OAuthTokenResponse: OAuthTokenResponseSchema,
    OauthAPISecret: OauthAPISecretSchema,
    RequestID: RequestIDSchema,
  })
  .post('/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthTokenRequest',
    response: { 200: 'OAuthTokenResponse', default: 'OAuthErrorResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Create or refresh an OAuth access token',
      description:
        '`/oauth/token` issues an access token and refresh token depending on the `grant_type` provided. This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
      operationId: 'oauthToken',
    },
  })
  .post('/oauth/introspect', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthIntrospectRequest',
    response: { 200: 'OAuthIntrospectResponse', default: 'OAuthErrorResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Get metadata about an OAuth token',
      description:
        '`/oauth/introspect` returns metadata about an access token or refresh token.\n\nNote: This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
      operationId: 'oauthIntrospect',
    },
  })
  .post('/oauth/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthRevokeRequest',
    response: { 200: 'OAuthRevokeResponse', default: 'OAuthErrorResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Revoke an OAuth token',
      description:
        '`/oauth/revoke` revokes an access or refresh token, preventing any further use. If a refresh token is revoked, all access and refresh tokens derived from it are also revoked, including exchanged tokens.\n\nNote: This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
      operationId: 'oauthRevoke',
    },
  })
