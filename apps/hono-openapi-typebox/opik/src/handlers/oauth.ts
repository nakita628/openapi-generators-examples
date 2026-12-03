import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConsentResponseSchema,
  ConsentRequestSchema,
  AuthorizeContextSchema,
  ClientRegistrationResponseSchema,
  ClientRegistrationRequestSchema,
  TokenResponseSchema,
  OAuthErrorSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String({ minLength: 1 }),
          redirect_uri: Type.String({ minLength: 1 }),
          response_type: Type.Optional(Type.String()),
          code_challenge: Type.Optional(Type.String()),
          code_challenge_method: Type.Optional(Type.String()),
          resource: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsentResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ConsentRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthorizeContextSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String({ minLength: 1 }),
          redirect_uri: Type.String({ minLength: 1 }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClientRegistrationResponseSchema)),
            },
          },
        },
        '429': { description: 'Registration rate limit exceeded' },
      },
    }),
    validator('json', toStandardSchemaV1(ClientRegistrationRequestSchema)),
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
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          token: Type.Optional(Type.String()),
          client_id: Type.Optional(Type.String()),
        }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TokenResponseSchema)) },
          },
        },
        '400': {
          description: 'OAuth error (RFC 6749 §5.2)',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          grant_type: Type.Optional(Type.String()),
          code: Type.Optional(Type.String()),
          redirect_uri: Type.Optional(Type.String()),
          client_id: Type.Optional(Type.String()),
          code_verifier: Type.Optional(Type.String()),
          refresh_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
