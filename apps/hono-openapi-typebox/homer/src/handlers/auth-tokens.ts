import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdResponseSchema,
  AuthTokenCreateSchema,
  AuthTokenUpdateSchema,
  AuthTokenCreateResponseSchema,
  AuthTokenResponseSchema,
  AuthTokenListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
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

export const authTokensHandler = new Hono()
  .get(
    '/auth-tokens',
    describeRoute({
      tags: ['Tokens'],
      summary: 'List auth tokens (admin)',
      operationId: 'authTokensList',
      responses: {
        '200': {
          description: 'Tokens',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthTokenListResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[limit]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[cursor]': Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          'filter[name]': Type.Optional(Type.String()),
          'filter[active]': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth-tokens',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Create auth token (admin)',
      operationId: 'authTokensCreate',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthTokenCreateResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(AuthTokenCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth-tokens/:tokenId',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Get auth token (admin)',
      operationId: 'authTokensGet',
      responses: {
        '200': {
          description: 'Token',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthTokenResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth-tokens/:tokenId',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Update auth token (admin)',
      operationId: 'authTokensUpdate',
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenId: Type.String() }))),
    validator('json', toStandardSchemaV1(AuthTokenUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth-tokens/:tokenId',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Delete auth token (admin)',
      operationId: 'authTokensDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
