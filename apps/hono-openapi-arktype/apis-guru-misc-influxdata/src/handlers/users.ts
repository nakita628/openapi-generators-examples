import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  PasswordResetBodySchema,
  UserSchema,
  UserResponseSchema,
  UsersSchema,
  ServerErrorResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      operationId: 'GetUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UsersSchema) } },
          description: 'A list of users',
        },
        default: ServerErrorResponse,
      },
      summary: 'List all users',
      tags: ['Users'],
    }),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'name?': 'string',
        'id?': 'string',
      }),
    ),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      operationId: 'PostUsers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: 'User created',
        },
        default: ServerErrorResponse,
      },
      summary: 'Create a user',
      tags: ['Users'],
    }),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userID',
    describeRoute({
      operationId: 'GetUsersID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: 'User details',
        },
        default: ServerErrorResponse,
      },
      summary: 'Retrieve a user',
      tags: ['Users'],
    }),
    validator('param', type({ userID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userID',
    describeRoute({
      operationId: 'DeleteUsersID',
      responses: { '204': { description: 'User deleted' }, default: ServerErrorResponse },
      summary: 'Delete a user',
      tags: ['Users'],
    }),
    validator('param', type({ userID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userID',
    describeRoute({
      operationId: 'PatchUsersID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: 'User updated',
        },
        default: ServerErrorResponse,
      },
      summary: 'Update a user',
      tags: ['Users'],
    }),
    validator('param', type({ userID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userID/password',
    describeRoute({
      operationId: 'PostUsersIDPassword',
      responses: {
        '204': { description: 'Password successfully updated' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unsuccessful authentication',
        },
      },
      security: [{ BasicAuth: [] }],
      summary: 'Update a password',
      tags: ['Users'],
    }),
    validator('param', type({ userID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
