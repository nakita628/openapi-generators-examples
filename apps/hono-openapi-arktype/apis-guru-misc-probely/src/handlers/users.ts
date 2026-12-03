import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IdSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserTitleSchema,
  BadRequestErrorResponse,
  ForbiddenErrorResponse,
  NoContentResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
  UserResponse,
  UserListResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/',
    describeRoute({
      responses: { '200': UserListResponse, '401': UnauthorizedErrorResponse },
      summary: 'List users',
      tags: ['Users'],
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/',
    describeRoute({
      responses: { '201': UserResponse },
      summary: 'Create/Reactivate a user.',
      tags: ['Users'],
    }),
    validator(
      'json',
      type({
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/',
    describeRoute({
      responses: {
        '200': UserResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve user',
      tags: ['Users'],
    }),
    validator('param', type({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/',
    describeRoute({
      responses: {
        '200': UserResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update user',
      tags: ['Users'],
    }),
    validator('param', type({ id: IdSchema })),
    validator(
      'json',
      type({
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/',
    describeRoute({
      responses: {
        '204': NoContentResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Deactivate a user',
      tags: ['Users'],
    }),
    validator('param', type({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id/',
    describeRoute({
      responses: {
        '200': UserResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update user',
      tags: ['Users'],
    }),
    validator('param', type({ id: IdSchema })),
    validator(
      'json',
      type({
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
