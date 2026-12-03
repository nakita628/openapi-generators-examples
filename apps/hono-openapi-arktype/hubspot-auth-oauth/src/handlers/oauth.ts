import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TokenInfoResponseBaseIFSchema, TokenResponseIFSchema, ErrorResponse } from '../components'

export const oauthHandler = new Hono()
  .post(
    '/oauth/2026-09/token',
    describeRoute({
      tags: ['Advanced'],
      summary: 'OAuth token endpoint',
      description: 'Authenticates a client and returns access and refresh tokens.',
      operationId: 'post-/oauth/2026-09/token_/oauth/v3/token',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(TokenResponseIFSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'form',
      type({
        'assertion?': 'string',
        'client_assertion?': 'string',
        'client_assertion_type?': 'string',
        'client_id?': 'string',
        'client_secret?': 'string',
        'code?': 'string',
        'code_verifier?': 'string',
        'grant_type?':
          "'authorization_code' | 'client_credentials' | 'refresh_token' | 'urn:ietf:params:oauth:grant-type:jwt-bearer'",
        'redirect_uri?': 'string',
        'refresh_token?': 'string',
        'scope?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/introspect',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Token introspection endpoint',
      description: 'Returns validity and metadata for access and refresh tokens.',
      operationId: 'post-/oauth/2026-09/token/introspect_/oauth/v3/token/introspect',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(TokenInfoResponseBaseIFSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'form',
      type({
        'client_id?': 'string',
        'client_secret?': 'string',
        'token?': 'string',
        'token_type_hint?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/revoke',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Token Revocation endpoint',
      description: 'Deletes/Revokes provided Refresh Token',
      operationId: 'post-/oauth/2026-09/token/revoke_/oauth/v3/token/revoke',
      responses: {
        '200': { description: 'successful operation', content: {} },
        default: ErrorResponse,
      },
    }),
    validator(
      'form',
      type({
        'client_id?': 'string',
        'client_secret?': 'string',
        'token?': 'string',
        'token_type_hint?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
