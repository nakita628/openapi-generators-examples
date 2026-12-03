import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TokenInfoResponseBaseIFSchema, TokenResponseIFSchema, ErrorResponse } from '../components'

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
              schema: resolver(toStandardSchemaV1(TokenResponseIFSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            assertion: Type.Optional(Type.String({ examples: [null] })),
            client_assertion: Type.Optional(Type.String({ examples: [null] })),
            client_assertion_type: Type.Optional(Type.String({ examples: [null] })),
            client_id: Type.Optional(Type.String({ examples: [null] })),
            client_secret: Type.Optional(Type.String({ examples: [null] })),
            code: Type.Optional(Type.String({ examples: [null] })),
            code_verifier: Type.Optional(Type.String({ examples: [null] })),
            grant_type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('authorization_code'),
                  Type.Literal('client_credentials'),
                  Type.Literal('refresh_token'),
                  Type.Literal('urn:ietf:params:oauth:grant-type:jwt-bearer'),
                ],
                { examples: [null] },
              ),
            ),
            redirect_uri: Type.Optional(Type.String({ examples: [null] })),
            refresh_token: Type.Optional(Type.String({ examples: [null] })),
            scope: Type.Optional(Type.String({ examples: [null] })),
          },
          { examples: [null] },
        ),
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
              schema: resolver(toStandardSchemaV1(TokenInfoResponseBaseIFSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            client_id: Type.Optional(Type.String({ examples: [null] })),
            client_secret: Type.Optional(Type.String({ examples: [null] })),
            token: Type.Optional(Type.String({ examples: [null] })),
            token_type_hint: Type.Optional(Type.String({ examples: [null] })),
          },
          { examples: [null] },
        ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            client_id: Type.Optional(Type.String({ examples: [null] })),
            client_secret: Type.Optional(Type.String({ examples: [null] })),
            token: Type.Optional(Type.String({ examples: [null] })),
            token_type_hint: Type.Optional(Type.String({ examples: [null] })),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
