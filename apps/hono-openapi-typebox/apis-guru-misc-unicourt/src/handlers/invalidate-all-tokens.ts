import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AccessTokenRequestSchema, ExceptionSchema, SuccessSchema } from '../components'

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

export const invalidateAllTokensHandler = new Hono().put(
  '/invalidateAllTokens',
  describeRoute({
    description:
      'An endpoint which allows you to invalidate all existing access tokens associated with your UniCourt account.',
    operationId: 'invalidateAllTokens',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse: {
                value: {
                  message: 'All the access tokens are invalidated successfully.',
                  object: 'Success',
                },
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
              NO_TOKENS_FOUND: {
                value: {
                  code: 'UN400',
                  details: 'No tokens found.',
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
    summary: 'API to invalidate all access tokens.',
    tags: ['Authentication API'],
  }),
  validator('json', toStandardSchemaV1(AccessTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
