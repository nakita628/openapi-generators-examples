import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.pipe(
        v.partial(
          v.object({
            assertion: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_assertion: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_assertion_type: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_id: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_secret: v.pipe(v.string(), v.metadata({ examples: [null] })),
            code: v.pipe(v.string(), v.metadata({ examples: [null] })),
            code_verifier: v.pipe(v.string(), v.metadata({ examples: [null] })),
            grant_type: v.pipe(
              v.picklist([
                'authorization_code',
                'client_credentials',
                'refresh_token',
                'urn:ietf:params:oauth:grant-type:jwt-bearer',
              ]),
              v.metadata({ examples: [null] }),
            ),
            redirect_uri: v.pipe(v.string(), v.metadata({ examples: [null] })),
            refresh_token: v.pipe(v.string(), v.metadata({ examples: [null] })),
            scope: v.pipe(v.string(), v.metadata({ examples: [null] })),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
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
      v.pipe(
        v.partial(
          v.object({
            client_id: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_secret: v.pipe(v.string(), v.metadata({ examples: [null] })),
            token: v.pipe(v.string(), v.metadata({ examples: [null] })),
            token_type_hint: v.pipe(v.string(), v.metadata({ examples: [null] })),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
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
      v.pipe(
        v.partial(
          v.object({
            client_id: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_secret: v.pipe(v.string(), v.metadata({ examples: [null] })),
            token: v.pipe(v.string(), v.metadata({ examples: [null] })),
            token_type_hint: v.pipe(v.string(), v.metadata({ examples: [null] })),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
