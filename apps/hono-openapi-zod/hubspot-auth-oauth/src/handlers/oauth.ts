import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z
        .object({
          assertion: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_assertion: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_assertion_type: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_id: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_secret: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          code: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          code_verifier: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          grant_type: z
            .enum([
              'authorization_code',
              'client_credentials',
              'refresh_token',
              'urn:ietf:params:oauth:grant-type:jwt-bearer',
            ])
            .meta({ examples: [null] })
            .exactOptional(),
          redirect_uri: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          refresh_token: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          scope: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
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
      z
        .object({
          client_id: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_secret: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          token: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          token_type_hint: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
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
      z
        .object({
          client_id: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_secret: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          token: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          token_type_hint: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
