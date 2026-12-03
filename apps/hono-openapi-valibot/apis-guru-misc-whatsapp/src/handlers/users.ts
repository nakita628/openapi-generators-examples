import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: '',
        },
      },
      summary: 'Create-User',
      tags: ['Users'],
    }),
    validator('json', CreateUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/login',
    describeRoute({
      deprecated: false,
      operationId: 'LoginUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserLoginResponseSchema) } },
          description: 'OK',
        },
      },
      security: [{ httpBasic: [] }],
      summary: 'Login-User',
      tags: ['Users'],
    }),
    validator('json', LoginAdminRequestBodySchema),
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
          content: { 'application/json': { schema: resolver(DetailedUserResponseSchema) } },
          description: '',
        },
      },
      summary: 'Get-User',
      tags: ['Users'],
    }),
    validator('param', v.object({ UserUsername: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:UserUsername',
    describeRoute({
      deprecated: false,
      operationId: 'UpdateUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: '',
        },
      },
      summary: 'Update-User',
      tags: ['Users'],
    }),
    validator('param', v.object({ UserUsername: v.string() })),
    validator('json', UpdateUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:UserUsername',
    describeRoute({
      deprecated: false,
      operationId: 'DeleteUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: '',
        },
      },
      summary: 'Delete-User',
      tags: ['Users'],
    }),
    validator('param', v.object({ UserUsername: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
