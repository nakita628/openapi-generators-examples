import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ExceptionSchema, InvalidateAccessTokenRequestSchema, SuccessSchema } from '../components'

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

export const invalidateTokenHandler = new Hono().put(
  '/invalidateToken',
  describeRoute({
    description: 'An endpoint which allows you to invalidate a given access token.',
    operationId: 'invalidateToken',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse: {
                value: { message: 'Access token invalidated successfully.', object: 'Success' },
              },
            },
            schema: resolver(toStandardSchemaV1(SuccessSchema)),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              INVALID_CLIENT_ID: {
                value: {
                  code: 'UN400',
                  details: 'Invalid request. Please check the `clientId`.',
                  message: 'INVALID_INPUT',
                  object: 'Exception',
                },
              },
              INVALID_TOKEN_ID: {
                value: {
                  code: 'UN400',
                  details: 'Invalid request. Please check the `tokenId`.',
                  message: 'INVALID_INPUT',
                  object: 'Exception',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Bad Request',
      },
      '500': {
        content: {
          'application/json': {
            examples: {
              Internal_Server_Error: {
                value: {
                  code: 'UN500',
                  details: 'Something went wrong. Please retry again later.',
                  message: 'INTERNAL_SERVER_ERROR',
                  object: 'Exception',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Internal Server Error',
      },
    },
    summary: 'API to invalidate the access token.',
    tags: ['Authentication API'],
  }),
  validator('json', toStandardSchemaV1(InvalidateAccessTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
