import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApplicationSecretSchema, ErrorModelSchema } from '../components'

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

export const secretHandler = new Hono()
  .get(
    '/Secret/:SecretId',
    describeRoute({
      description: 'Get the public visible Application secret object',
      operationId: 'GetApplicationSecret',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSecretSchema)) },
          },
          description: 'The application secret object.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get Application secret',
      tags: ['Application'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ SecretId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String({ default: 'Auto' })),
          'api-version': Type.Optional(Type.String({ default: 'default' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Secret/:SecretId',
    describeRoute({
      description: 'Create / update an Application secret at the given resource location',
      operationId: 'PutApplicationSecret',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSecretSchema)) },
          },
          description: 'The application secret object.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new Application secret',
      tags: ['Application'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ SecretId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String({ default: 'Auto' })),
          'api-version': Type.Optional(Type.String({ default: 'default' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Secret/:SecretId',
    describeRoute({
      description: 'Deletes an Application secret from the given resource location',
      operationId: 'DeleteApplicationSecret',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes Application secret',
      tags: ['Application'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ SecretId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String({ default: 'Auto' })),
          'api-version': Type.Optional(Type.String({ default: 'default' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
