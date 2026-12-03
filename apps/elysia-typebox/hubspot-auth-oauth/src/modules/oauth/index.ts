import { Elysia, t } from 'elysia'
import {
  AccessTokenResponseSchema,
  ClientCredentialsTokenResponseSchema,
  PublicAccessTokenInfoResponseSchema,
  PublicRefreshTokenInfoResponseSchema,
  SignedAccessTokenSchema,
  TokenInfoResponseBaseIFSchema,
  TokenResponseIFSchema,
} from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({
    AccessTokenResponse: AccessTokenResponseSchema,
    ClientCredentialsTokenResponse: ClientCredentialsTokenResponseSchema,
    PublicAccessTokenInfoResponse: PublicAccessTokenInfoResponseSchema,
    PublicRefreshTokenInfoResponse: PublicRefreshTokenInfoResponseSchema,
    SignedAccessToken: SignedAccessTokenSchema,
    TokenInfoResponseBaseIF: TokenInfoResponseBaseIFSchema,
    TokenResponseIF: TokenResponseIFSchema,
  })
  .post('/oauth/2026-09/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.postOauth202609TokenOauthV3TokenBody,
    response: { 200: 'TokenResponseIF', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'OAuth token endpoint',
      description: 'Authenticates a client and returns access and refresh tokens.',
      operationId: 'post-/oauth/2026-09/token_/oauth/v3/token',
    },
  })
  .post('/oauth/2026-09/token/introspect', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.postOauth202609TokenIntrospectOauthV3TokenIntrospectBody,
    response: { 200: 'TokenInfoResponseBaseIF', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Token introspection endpoint',
      description: 'Returns validity and metadata for access and refresh tokens.',
      operationId: 'post-/oauth/2026-09/token/introspect_/oauth/v3/token/introspect',
    },
  })
  .post('/oauth/2026-09/token/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.postOauth202609TokenRevokeOauthV3TokenRevokeBody,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Token Revocation endpoint',
      description: 'Deletes/Revokes provided Refresh Token',
      operationId: 'post-/oauth/2026-09/token/revoke_/oauth/v3/token/revoke',
    },
  })
