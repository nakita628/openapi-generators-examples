import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema, TokenRequestSchema, TokenResponseSchema } from '../components'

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

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    summary: 'Create or rotate a bearer token',
    operationId: 'token',
    description:
      'Create or rotate a bearer token for the authenticated HTTP user.\nRequires HTTP Basic authentication with a Manticore user name and password. The endpoint returns the raw token.\nExample:\n\n  ```\n  curl -u admin:password -X POST http://127.0.0.1:9308/token -d "{}"\n  ```\n',
    tags: ['Utils'],
    security: [{ basicAuth: [] }],
    externalDocs: {
      url: 'https://manual.manticoresearch.com/Security/Authentication_and_authorization',
    },
    responses: {
      '200': {
        description: 'Bearer token created or rotated successfully',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TokenResponseSchema)) },
          'text/plain': { schema: resolver(toStandardSchemaV1(TokenResponseSchema)) },
        },
      },
      '401': {
        description: 'Missing or invalid credentials',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
      default: {
        description: 'error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(TokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
