import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenResponseIFSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assertion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          client_assertion: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          client_assertion_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          client_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          client_secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          code_verifier: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          grant_type: Schema.optionalKey(
            Schema.Literals([
              'authorization_code',
              'client_credentials',
              'refresh_token',
              'urn:ietf:params:oauth:grant-type:jwt-bearer',
            ]).annotate({ jsonSchemaExamples: [null] }),
          ),
          redirect_uri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          refresh_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }).annotate({ jsonSchemaExamples: [null] }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenInfoResponseBaseIFSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          client_secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          token_type_hint: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          client_secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          token_type_hint: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
