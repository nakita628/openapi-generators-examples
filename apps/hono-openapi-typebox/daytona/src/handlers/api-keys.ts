import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreateApiKeySchema, ApiKeyResponseSchema, ApiKeyListSchema } from '../components'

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

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    describeRoute({
      operationId: 'listApiKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ApiKeyListSchema))),
            },
          },
          description: 'API keys retrieved successfully.',
        },
        '500': { description: 'Error fetching API keys.' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List API keys',
      tags: ['api-keys'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-keys',
    describeRoute({
      operationId: 'createApiKey',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiKeyResponseSchema)) },
          },
          description: 'API key created successfully.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create API key',
      tags: ['api-keys'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/current',
    describeRoute({
      operationId: 'getCurrentApiKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiKeyListSchema)) },
          },
          description: 'API key retrieved successfully.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: "Get current API key's details",
      tags: ['api-keys'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/:name',
    describeRoute({
      operationId: 'getApiKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiKeyListSchema)) },
          },
          description: 'API key retrieved successfully.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get API key',
      tags: ['api-keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:name',
    describeRoute({
      operationId: 'deleteApiKey',
      responses: { '204': { description: 'API key deleted successfully.' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete API key',
      tags: ['api-keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:userId/:name',
    describeRoute({
      operationId: 'deleteApiKeyForUser',
      responses: { '204': { description: 'API key deleted successfully.' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete API key for user',
      tags: ['api-keys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), name: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
