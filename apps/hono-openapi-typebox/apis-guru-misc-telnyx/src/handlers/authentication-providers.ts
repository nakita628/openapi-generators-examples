import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthenticationProviderCreateSchema,
  UpdateAuthenticationProviderRequestSchema,
  AuthenticationProviderResponseResponse,
  GetAllAuthenticationProviderResponseResponse,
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

export const authenticationProvidersHandler = new Hono()
  .get(
    '/authentication_providers',
    describeRoute({
      description: 'Returns a list of your SSO authentication providers.',
      operationId: 'findAuthenticationProviders',
      responses: {
        '200': GetAllAuthenticationProviderResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all SSO authentication providers',
      tags: ['Authentication Providers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-name'),
                Type.Literal('short_name'),
                Type.Literal('-short_name'),
                Type.Literal('active'),
                Type.Literal('-active'),
                Type.Literal('created_at'),
                Type.Literal('-created_at'),
                Type.Literal('updated_at'),
                Type.Literal('-updated_at'),
              ],
              { examples: ['name'], default: '-created_at' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication_providers',
    describeRoute({
      description: 'Creates an authentication provider.',
      operationId: 'CreateAuthenticationProvider',
      responses: {
        '200': AuthenticationProviderResponseResponse,
        '422': { description: 'Bad request' },
      },
      summary: 'Creates an authentication provider',
      tags: ['Authentication Providers'],
    }),
    validator('json', toStandardSchemaV1(AuthenticationProviderCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication_providers/:id',
    describeRoute({
      description: 'Retrieves the details of an existing authentication provider.',
      operationId: 'getAuthenticationProvider',
      responses: {
        '200': AuthenticationProviderResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve an authentication provider',
      tags: ['Authentication Providers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authentication_providers/:id',
    describeRoute({
      description: 'Deletes an existing authentication provider.',
      operationId: 'DeleteAuthenticationProvider',
      responses: {
        '200': AuthenticationProviderResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Deletes an authentication provider',
      tags: ['Authentication Providers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication_providers/:id',
    describeRoute({
      description: 'Updates settings of an existing authentication provider.',
      operationId: 'updateAuthenticationProvider',
      responses: {
        '200': AuthenticationProviderResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a authentication provider',
      tags: ['Authentication Providers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateAuthenticationProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
