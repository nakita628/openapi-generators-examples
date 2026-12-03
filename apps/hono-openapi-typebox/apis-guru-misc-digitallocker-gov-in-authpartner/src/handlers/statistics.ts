import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetStatisticsSchema, GetStatisticsResponseSchema } from '../components'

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

export const statisticsHandler = new Hono().post(
  '/statistics/1/counts',
  describeRoute({
    description:
      'Returns DigiLocker statistics such as the count of users, authentic documents, issuers and requesters as on a specific date.',
    operationId: 'Get Statistics id',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GetStatisticsResponseSchema)) },
        },
        description: 'successful operation',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(Type.String({ description: 'invalid_parameter' })),
                  error_description: Type.Optional(
                    Type.String({
                      description:
                        'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Bad request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(Type.String({ description: 'invalid_client_id' })),
                  error_description: Type.Optional(
                    Type.String({ description: 'The client_id parameter is invalid' }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Unauthorized error',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(Type.String({ description: 'unexpected_error' })),
                  error_description: Type.Optional(
                    Type.String({ description: 'Internal server error' }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Internal Error',
      },
    },
    security: [{ oauthsecurity: [] }],
    summary: 'Get Statistics',
    tags: ['DigiLocker Meta APIs'],
  }),
  validator('form', toStandardSchemaV1(GetStatisticsSchema)),
  (c) => { throw new Error('Not implemented') },
)
