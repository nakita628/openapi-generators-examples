import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserSchema, UserOutputSchema, UserSearchSchema, NameSearchSchema } from '../components'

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
  .post(
    '/users',
    describeRoute({
      operationId: 'userCreate',
      summary: 'Create a user',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Returns the created user.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserOutputSchema)),
              examples: { user: { $ref: '#/components/examples/user' } },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId',
    describeRoute({
      operationId: 'userGetById',
      summary: 'Retrieve a user',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Returns the retrieved user.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserOutputSchema)),
              examples: { user: { $ref: '#/components/examples/user' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId',
    describeRoute({
      operationId: 'userUpdate',
      summary: 'Update a user',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Returns the updated user.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserOutputSchema)),
              examples: { user: { $ref: '#/components/examples/user' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    describeRoute({
      operationId: 'userDestroy',
      summary: 'Delete a user',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Returns the deleted user.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserOutputSchema)),
              examples: { user: { $ref: '#/components/examples/user' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/search',
    describeRoute({
      operationId: 'userSearch',
      summary: 'Search for users',
      description: 'Based on user properties (currently only name) search for users.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Returns the found users based on search parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserSearchSchema)),
              examples: { users: { $ref: '#/components/examples/users' } },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
