import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiKeySchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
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

export const apiKeysCreateHandler = new Hono().post(
  '/apiKeys.create',
  describeRoute({
    tags: ['ApiKeys'],
    summary: 'Create an API key',
    description:
      'Create a new personal API key for the authenticated user. The full key `value` is only returned in this response and cannot be retrieved again, so it should be stored securely.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ data: Type.Optional(ApiKeySchema) })),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'apiKeysCreate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        name: Type.String({ maxLength: 255, description: 'A name to identify the API key.' }),
        expiresAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'An optional date and time when the key should expire.',
          }),
        ),
        scope: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An optional list of scopes to restrict which endpoints the key can access.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
