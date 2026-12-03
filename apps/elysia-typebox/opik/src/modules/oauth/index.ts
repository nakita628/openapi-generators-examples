import { Elysia, t } from 'elysia'
import {
  AuthorizeContextSchema,
  ClientRegistrationRequestSchema,
  ClientRegistrationResponseSchema,
  ConsentRequestSchema,
  ConsentResponseSchema,
  OAuthErrorSchema,
  TokenResponseSchema,
  WorkspaceInfoSchema,
} from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({
    AuthorizeContext: AuthorizeContextSchema,
    ClientRegistrationRequest: ClientRegistrationRequestSchema,
    ClientRegistrationResponse: ClientRegistrationResponseSchema,
    ConsentRequest: ConsentRequestSchema,
    ConsentResponse: ConsentResponseSchema,
    OAuthError: OAuthErrorSchema,
    TokenResponse: TokenResponseSchema,
    WorkspaceInfo: WorkspaceInfoSchema,
  })
  .get('/oauth/authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.authorizeQuery,
    response: { 302: t.Void() },
    detail: {
      tags: ['MCP OAuth'],
      summary: 'OAuth Authorization Endpoint',
      description:
        'OAuth 2.1 authorization endpoint (RFC 6749 §3.1). Validates the client and PKCE parameters, then redirects to the login or consent page',
      operationId: 'authorize',
    },
  })
  .post('/oauth/authorize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConsentRequest',
    response: { 200: 'ConsentResponse' },
    detail: {
      tags: ['MCP OAuth'],
      summary: 'Submit Authorization Consent',
      description:
        "Submit the user's consent, issue an authorization code, and return the client redirect target",
      operationId: 'consent',
    },
  })
  .get('/oauth/authorize/context', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.getAuthorizeContextQuery,
    response: { 200: 'AuthorizeContext' },
    detail: {
      tags: ['MCP OAuth'],
      summary: 'Get Authorization Consent Context',
      description:
        'Get the client details, eligible workspaces, and a CSRF token used to render the consent screen',
      operationId: 'getAuthorizeContext',
    },
  })
  .post('/oauth/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClientRegistrationRequest',
    response: { 201: 'ClientRegistrationResponse', 429: t.Void() },
    detail: {
      tags: ['MCP OAuth'],
      summary: 'OAuth Dynamic Client Registration Endpoint',
      description:
        'OAuth 2.0 Dynamic Client Registration (RFC 7591). Registers a public client for the MCP OAuth flow; throttled per source IP',
      operationId: 'registerOAuthClient',
    },
  })
  .post('/oauth/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.revokeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['MCP OAuth'],
      summary: 'OAuth Token Revocation Endpoint',
      description:
        'OAuth 2.0 token revocation endpoint (RFC 7009). Always returns 200, whether the token was revoked, never existed, or was invalid',
      operationId: 'revoke',
    },
  })
  .post('/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.tokenBody,
    response: { 200: 'TokenResponse', 400: 'OAuthError' },
    detail: {
      tags: ['MCP OAuth'],
      summary: 'OAuth Token Endpoint',
      description:
        'OAuth 2.1 token endpoint (RFC 6749 §4.1.3, §6). Exchanges an authorization code with PKCE or a refresh token for an access/refresh token pair',
      operationId: 'token',
    },
  })
