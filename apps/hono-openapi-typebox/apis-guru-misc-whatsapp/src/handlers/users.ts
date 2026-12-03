import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateUserRequestBodySchema,
  DetailedUserResponseSchema,
  LoginAdminRequestBodySchema,
  UpdateUserRequestBodySchema,
  UserLoginResponseSchema,
  UserResponseSchema,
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

export const usersHandler = new Hono()
  .post(
    '/users',
    describeRoute({
      deprecated: false,
      operationId: 'CreateUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Create-User',
      tags: ['Users'],
    }),
    validator('json', toStandardSchemaV1(CreateUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/login',
    describeRoute({
      deprecated: false,
      operationId: 'LoginUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserLoginResponseSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ httpBasic: [] }],
      summary: 'Login-User',
      tags: ['Users'],
    }),
    validator('json', toStandardSchemaV1(LoginAdminRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/logout',
    describeRoute({
      deprecated: false,
      operationId: 'LogoutUser',
      responses: { '200': { description: '' } },
      summary: 'Logout-User',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:UserUsername',
    describeRoute({
      deprecated: false,
      operationId: 'GetUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailedUserResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get-User',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ UserUsername: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:UserUsername',
    describeRoute({
      deprecated: false,
      operationId: 'UpdateUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Update-User',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ UserUsername: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:UserUsername',
    describeRoute({
      deprecated: false,
      operationId: 'DeleteUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Delete-User',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ UserUsername: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
