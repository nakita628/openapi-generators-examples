import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidApiKeyErrorSchema,
  MissingArgumentErrorSchema,
  IncompatibleParametersErrorSchema,
  UserNotAuthorizedErrorSchema,
  UserDeactivatedErrorSchema,
  RateLimitedErrorSchema,
  RealmDeactivatedErrorSchema,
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

export const restErrorHandlingHandler = new Hono().post(
  '/rest-error-handling',
  describeRoute({
    operationId: 'rest-error-handling',
    summary: 'Error handling',
    tags: ['real_time_events'],
    description: 'Common error to many endpoints\n',
    responses: {
      '400': {
        description: 'Bad request.\n',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([
                  InvalidApiKeyErrorSchema,
                  MissingArgumentErrorSchema,
                  IncompatibleParametersErrorSchema,
                  UserNotAuthorizedErrorSchema,
                ]),
              ),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized.\n',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([UserDeactivatedErrorSchema, RealmDeactivatedErrorSchema]),
              ),
            ),
          },
        },
      },
      '429': {
        description: 'Rate limit exceeded.\n',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Union([RateLimitedErrorSchema]))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
