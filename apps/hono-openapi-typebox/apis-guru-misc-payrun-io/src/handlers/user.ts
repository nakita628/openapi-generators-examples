import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, LinkCollectionSchema, TagSchema, UserSchema } from '../components'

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

export const userHandler = new Hono()
  .get(
    '/User/:UserId',
    describeRoute({
      description: 'Gets the user object for application',
      operationId: 'GetUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'The user object.',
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
      summary: 'Gets the user object',
      tags: ['User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ UserId: Type.String() }))),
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
    '/User/:UserId',
    describeRoute({
      description: 'Puts the user object into the specified resource location',
      operationId: 'PutUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'The user object.',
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
      summary: 'Puts user object',
      tags: ['User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ UserId: Type.String() }))),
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
    '/User/:UserId',
    describeRoute({
      description: 'Deletes the user object from the application',
      operationId: 'DeleteUser',
      responses: {
        '200': { description: 'No Content' },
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
      summary: 'Deletes the user object',
      tags: ['User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ UserId: Type.String() }))),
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
  .patch(
    '/User/:UserId',
    describeRoute({
      description: 'Patch the user object at the specified resource location',
      operationId: 'PatchUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'The user object.',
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
      summary: 'Patch user object',
      tags: ['User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ UserId: Type.String() }))),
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
    '/User/:UserId/Permissions',
    describeRoute({
      description: 'Gets the user permission instances',
      operationId: 'GetUserPermissions',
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
      summary: 'Gets the user permissions',
      tags: ['Permission', 'User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ UserId: Type.String() }))),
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
    '/User/:UserId/Tag/:TagId',
    describeRoute({
      description: 'Gets a tag from the user',
      operationId: 'GetTagFromUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: 'The tag object.',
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
      summary: 'Get user tag',
      tags: ['Tagging', 'User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ UserId: Type.String(), TagId: Type.String() })),
    ),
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
    '/User/:UserId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a tag on the user',
      operationId: 'PutUserTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: 'The tag object.',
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
      summary: 'Insert user tag',
      tags: ['Tagging', 'User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ UserId: Type.String(), TagId: Type.String() })),
    ),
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
    '/User/:UserId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the user',
      operationId: 'DeleteUserTag',
      responses: {
        '200': { description: 'No Content' },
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
      summary: 'Delete user tag',
      tags: ['Tagging', 'User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ UserId: Type.String(), TagId: Type.String() })),
    ),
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
    '/User/:UserId/Tags',
    describeRoute({
      description: 'Gets all tags from the user',
      operationId: 'GetTagsFromUser',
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
      summary: 'Get tags from user',
      tags: ['Tagging', 'User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ UserId: Type.String() }))),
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
