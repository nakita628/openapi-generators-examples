import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessTokenIdListResponseSchema,
  AccessTokenRequestSchema,
  ExceptionSchema,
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

export const listAllTokenIdsHandler = new Hono().put(
  '/listAllTokenIds',
  describeRoute({
    description:
      'An endpoint which allows you to view all active access tokens associated with your Client ID and Client Secret ID.',
    operationId: 'listAllTokenIds',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse: {
                value: {
                  AccessTokenIdArray: [
                    {
                      issueAddress: '192.0.2.1',
                      issuedDate: '2022-11-10T10:17:56+00:00',
                      object: 'AccessTokenIdResponse',
                      tokenId: 'TKID384a057WFC3Dp3',
                    },
                  ],
                  object: 'AccessTokenIdListResponse',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(AccessTokenIdListResponseSchema)),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              sample400Response: {
                value: {
                  code: 'UN400',
                  details: 'Invalid request. Please check the `clientId`.',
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
    summary: 'API to list all the access tokens Id.',
    tags: ['Authentication API'],
  }),
  validator('json', toStandardSchemaV1(AccessTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
