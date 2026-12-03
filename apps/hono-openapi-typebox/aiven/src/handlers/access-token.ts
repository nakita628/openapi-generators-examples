import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenCreateResponseSchema,
  AccessTokenListResponseSchema,
  AccessTokenRevokeResponseSchema,
  AccessTokenUpdateRequestBodySchema,
  AccessTokenUpdateResponseSchema,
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

export const accessTokenHandler = new Hono()
  .get(
    '/access_token',
    describeRoute({
      summary: 'List all valid access tokens',
      tags: ['Users'],
      operationId: 'AccessTokenList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessTokenListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:read', 'authentication:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_token',
    describeRoute({
      summary: 'Create new access token',
      tags: ['Users'],
      operationId: 'AccessTokenCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessTokenCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('json', toStandardSchemaV1(AccessTokenCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/access_token/:token_prefix',
    describeRoute({
      summary: 'Update an existing access token',
      tags: ['Users'],
      operationId: 'AccessTokenUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessTokenUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token_prefix: Type.String() }))),
    validator('json', toStandardSchemaV1(AccessTokenUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_token/:token_prefix',
    describeRoute({
      summary: 'Revoke an access token',
      tags: ['Users'],
      operationId: 'AccessTokenRevoke',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessTokenRevokeResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token_prefix: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
