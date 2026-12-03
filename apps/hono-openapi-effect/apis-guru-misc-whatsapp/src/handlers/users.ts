import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateUserRequestBodySchema,
  DetailedUserResponseSchema,
  LoginAdminRequestBodySchema,
  UpdateUserRequestBodySchema,
  UserLoginResponseSchema,
  UserResponseSchema,
} from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    describeRoute({
      deprecated: false,
      operationId: 'CreateUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Create-User',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateUserRequestBodySchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserLoginResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ httpBasic: [] }],
      summary: 'Login-User',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(LoginAdminRequestBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DetailedUserResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get-User',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ UserUsername: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Update-User',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ UserUsername: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateUserRequestBodySchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Delete-User',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ UserUsername: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
