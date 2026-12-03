import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IdResponseSchema,
  UserCreateSchema,
  UserPatchSchema,
  UserResponseSchema,
  UserListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      tags: ['Users'],
      summary: 'List users',
      operationId: 'usersList',
      responses: {
        '200': {
          description: 'Users',
          content: { 'application/json': { schema: resolver(UserListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
        'search?': 'string',
        'filter[username]?': 'string',
        'filter[email]?': 'string',
        'filter[user_group]?': 'string',
        'filter[enabled]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      tags: ['Users'],
      summary: 'Create user (admin)',
      operationId: 'usersCreate',
      responses: {
        '201': {
          description: 'User created',
          content: { 'application/json': { schema: resolver(IdResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', UserCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId',
    describeRoute({
      tags: ['Users'],
      summary: 'Get user',
      operationId: 'usersGet',
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', type({ userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    describeRoute({
      tags: ['Users'],
      summary: 'Delete user (admin)',
      operationId: 'usersDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', type({ userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId',
    describeRoute({
      tags: ['Users'],
      summary: 'Update user',
      operationId: 'usersUpdate',
      responses: {
        '200': {
          description: 'User updated',
          content: { 'application/json': { schema: resolver(IdResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', type({ userId: 'string.uuid' })),
    validator('json', UserPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
