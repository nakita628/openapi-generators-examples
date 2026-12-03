import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, LinkSchema, LinkCollectionSchema } from '../components'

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

export const usersHandler = new Hono()
  .get(
    '/Users',
    describeRoute({
      description: 'Gets all user objects for application',
      operationId: 'GetUsers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkCollectionSchema)) },
          },
          description: 'The link collection object.',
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
      summary: 'Gets all user objects',
      tags: ['User'],
    }),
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
  .post(
    '/Users',
    describeRoute({
      description: 'Post the new user object into the application',
      operationId: 'PostUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LinkSchema)) } },
          description: 'The link object.',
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
      summary: 'Post user object',
      tags: ['User'],
    }),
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
  .get(
    '/Users/Tag/:TagId',
    describeRoute({
      description: 'Gets the users with the specified tag',
      operationId: 'GetAllUsersWithTag',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkCollectionSchema)) },
          },
          description: 'The link collection object.',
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
      summary: 'Get links to tagged users',
      tags: ['Tagging', 'User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ TagId: Type.String() }))),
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
  .get(
    '/Users/Tags',
    describeRoute({
      description: 'Get all tags from all users',
      operationId: 'GetAllUserTags',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkCollectionSchema)) },
          },
          description: 'The link collection object.',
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
      summary: 'Get all user tags',
      tags: ['Tagging', 'User'],
    }),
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
