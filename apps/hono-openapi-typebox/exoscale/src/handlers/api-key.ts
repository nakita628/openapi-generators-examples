import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { IamApiKeySchema, OperationSchema, IamApiKeyCreatedSchema } from '../components'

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

export const apiKeyHandler = new Hono()
  .get(
    '/api-key',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ 'api-keys': Type.Optional(Type.Array(IamApiKeySchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: null,
      summary: 'List API keys',
      operationId: 'list-api-keys',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-key',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IamApiKeyCreatedSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a new API key',
      operationId: 'create-api-key',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'role-id': Type.String({ format: 'uuid', description: 'IAM API Key Role ID' }),
          name: Type.String({ minLength: 1, maxLength: 255, description: 'IAM API Key Name' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-key/:id',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IamApiKeySchema)) },
          },
        },
      },
      description: null,
      summary: 'Get API key',
      operationId: 'get-api-key',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-key/:id',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete an API key',
      operationId: 'delete-api-key',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
