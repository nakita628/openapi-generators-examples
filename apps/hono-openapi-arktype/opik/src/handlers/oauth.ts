import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConsentResponseSchema,
  ConsentRequestSchema,
  AuthorizeContextSchema,
  ClientRegistrationResponseSchema,
  ClientRegistrationRequestSchema,
  TokenResponseSchema,
  OAuthErrorSchema,
} from '../components'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    describeRoute({
      tags: ['MCP OAuth'],
      summary: 'OAuth Authorization Endpoint',
      description:
        'OAuth 2.1 authorization endpoint (RFC 6749 §3.1). Validates the client and PKCE parameters, then redirects to the login or consent page',
      operationId: 'authorize',
      responses: {
        '302': { description: 'Redirect to login, consent, or client redirect_uri with an error' },
      },
    }),
    validator(
      'query',
      type({
        client_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        redirect_uri: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'response_type?': 'string',
        'code_challenge?': 'string',
        'code_challenge_method?': 'string',
        'resource?': 'string',
        'state?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize',
    describeRoute({
      tags: ['MCP OAuth'],
      summary: 'Submit Authorization Consent',
      description:
        "Submit the user's consent, issue an authorization code, and return the client redirect target",
      operationId: 'consent',
      responses: {
        '200': {
          description: 'Consent response with the client redirect target',
          content: { 'application/json': { schema: resolver(ConsentResponseSchema) } },
        },
      },
    }),
    validator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize/context',
    describeRoute({
      tags: ['MCP OAuth'],
      summary: 'Get Authorization Consent Context',
      description:
        'Get the client details, eligible workspaces, and a CSRF token used to render the consent screen',
      operationId: 'getAuthorizeContext',
      responses: {
        '200': {
          description: 'Authorization consent context',
          content: { 'application/json': { schema: resolver(AuthorizeContextSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        client_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        redirect_uri: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/register',
    describeRoute({
      tags: ['MCP OAuth'],
      summary: 'OAuth Dynamic Client Registration Endpoint',
      description:
        'OAuth 2.0 Dynamic Client Registration (RFC 7591). Registers a public client for the MCP OAuth flow; throttled per source IP',
      operationId: 'registerOAuthClient',
      responses: {
        '201': {
          description: 'Registered client metadata',
          content: { 'application/json': { schema: resolver(ClientRegistrationResponseSchema) } },
        },
        '429': { description: 'Registration rate limit exceeded' },
      },
    }),
    validator('json', ClientRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/revoke',
    describeRoute({
      tags: ['MCP OAuth'],
      summary: 'OAuth Token Revocation Endpoint',
      description:
        'OAuth 2.0 token revocation endpoint (RFC 7009). Always returns 200, whether the token was revoked, never existed, or was invalid',
      operationId: 'revoke',
      responses: { '200': { description: 'Revocation acknowledged' } },
    }),
    validator('form', type({ 'token?': 'string', 'client_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    describeRoute({
      tags: ['MCP OAuth'],
      summary: 'OAuth Token Endpoint',
      description:
        'OAuth 2.1 token endpoint (RFC 6749 §4.1.3, §6). Exchanges an authorization code with PKCE or a refresh token for an access/refresh token pair',
      operationId: 'token',
      responses: {
        '200': {
          description: 'Token response',
          content: { 'application/json': { schema: resolver(TokenResponseSchema) } },
        },
        '400': {
          description: 'OAuth error (RFC 6749 §5.2)',
          content: { 'application/json': { schema: resolver(OAuthErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      type({
        'grant_type?': 'string',
        'code?': 'string',
        'redirect_uri?': 'string',
        'client_id?': 'string',
        'code_verifier?': 'string',
        'refresh_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
