import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        after: z.string().exactOptional(),
        name: z.string().exactOptional(),
        id: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ userID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ userID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ userID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ userID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
