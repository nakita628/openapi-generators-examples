import { Elysia, t } from 'elysia'
import {
  ConversionAccessTokenSchema,
  OauthAccessTokenSchema,
  PinterestLibErrorSchema,
  TokenGrantTypeSchema,
} from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({
    ConversionAccessToken: ConversionAccessTokenSchema,
    OauthAccessToken: OauthAccessTokenSchema,
    PinterestLibError: PinterestLibErrorSchema,
    TokenGrantType: TokenGrantTypeSchema,
  })
  .post('/oauth/conversion_token', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ConversionAccessToken',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['oauth'],
      summary: 'Generate OAuth access token for conversion API',
      description:
        'Generate a new and long-lived OAuth access token dedicated for sending conversions using a valid access token.',
      operationId: 'oauth/conversion_token',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
  .post('/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.oauthTokenBody,
    response: {
      200: 'OauthAccessToken',
      201: 'OauthAccessToken',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['oauth'],
      summary: 'Generate OAuth access token',
      description:
        'Generate a new OAuth access token using an authorization code; or refresh an existing one using a continuous refresh token.\n\nFollow the complete steps for [requesting and refreshing tokens](/docs/getting-started/set-up-authentication-and-authorization/).\n\n**Note:** If your app was created **before September 25, 2025**, make sure to set the `continuous_refresh` parameter to `true` to use the continuous refresh token (60-day expiration, refreshable indefinitely). Pinterest no longer supports the legacy refresh token (365-day expiration, hard limit).\n\nDisregard this note if your app was activated on or after September 25, 2025. You are automatically using the continuous refresh token.\n\nUse [Token Debugger](/docs/developer-tools/token-debugger/) to validate and inspect your access token.\n',
      operationId: 'oauth/token',
      security: [{ basic: [] }],
    },
  })
  .post('/oauth/token/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.tokenRevokeBody,
    response: {
      200: t.Void(),
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['oauth'],
      summary: 'Revoke a token',
      description:
        'Revokes an access or refresh token. Only tokens issued for system users are currently supported. Revoked tokens become immediately invalid and unusable.',
      operationId: 'token/revoke',
      security: [{ basic: [] }],
    },
  })
