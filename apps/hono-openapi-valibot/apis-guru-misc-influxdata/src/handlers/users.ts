import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        after: v.optional(v.string()),
        name: v.optional(v.string()),
        id: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
    validator('param', v.object({ userID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
    validator('param', v.object({ userID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
    validator('param', v.object({ userID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
    validator('param', v.object({ userID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
