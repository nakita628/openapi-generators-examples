import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserSchema } from '../components'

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
  .post(
    '/user',
    describeRoute({
      tags: ['user'],
      summary: 'Create user',
      description: 'This can only be done by the logged in user.',
      operationId: 'createUser',
      responses: { default: { description: 'successful operation' } },
    }),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/createWithArray',
    describeRoute({
      tags: ['user'],
      summary: 'Creates list of users with given input array',
      description: '',
      operationId: 'createUsersWithArrayInput',
      responses: { default: { description: 'successful operation' } },
    }),
    validator('json', toStandardSchemaV1(Type.Array(UserSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/createWithList',
    describeRoute({
      tags: ['user'],
      summary: 'Creates list of users with given input array',
      description: '',
      operationId: 'createUsersWithListInput',
      responses: { default: { description: 'successful operation' } },
    }),
    validator('json', toStandardSchemaV1(Type.Array(UserSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/login',
    describeRoute({
      tags: ['user'],
      summary: 'Logs user into the system',
      description: '',
      operationId: 'loginUser',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-Rate-Limit': {
              description: 'calls per hour allowed by the user',
              schema: { type: 'integer', format: 'int32' },
            },
            'X-Expires-After': {
              description: 'date in UTC when token expires',
              schema: { type: 'string', format: 'date-time' },
            },
          },
          content: {
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': { description: 'Invalid username/password supplied' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ username: Type.String(), password: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/logout',
    describeRoute({
      tags: ['user'],
      summary: 'Logs out current logged in user session',
      description: '',
      operationId: 'logoutUser',
      responses: { default: { description: 'successful operation' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:username',
    describeRoute({
      tags: ['user'],
      summary: 'Get user by user name',
      description: '',
      operationId: 'getUserByName',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/xml': { schema: resolver(toStandardSchemaV1(UserSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
        },
        '400': { description: 'Invalid username supplied' },
        '404': { description: 'User not found' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:username',
    describeRoute({
      tags: ['user'],
      summary: 'Updated user',
      description: 'This can only be done by the logged in user.',
      operationId: 'updateUser',
      responses: {
        '400': { description: 'Invalid user supplied' },
        '404': { description: 'User not found' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:username',
    describeRoute({
      tags: ['user'],
      summary: 'Delete user',
      description: 'This can only be done by the logged in user.',
      operationId: 'deleteUser',
      responses: {
        '400': { description: 'Invalid username supplied' },
        '404': { description: 'User not found' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
