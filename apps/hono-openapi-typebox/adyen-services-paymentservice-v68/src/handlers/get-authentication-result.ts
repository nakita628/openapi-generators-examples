import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthenticationResultRequestSchema,
  AuthenticationResultResponseSchema,
  ServiceErrorSchema,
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

export const getAuthenticationResultHandler = new Hono().post(
  '/getAuthenticationResult',
  describeRoute({
    tags: ['Payments'],
    summary: 'Get the 3DS authentication result',
    description: 'Return the authentication result after doing a 3D Secure authentication only.',
    operationId: 'post-getAuthenticationResult',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AuthenticationResultResponseSchema)),
          },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-400' } },
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-401' } },
          },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-500' } },
          },
        },
      },
    },
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', toStandardSchemaV1(AuthenticationResultRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
