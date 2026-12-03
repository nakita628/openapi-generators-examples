import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
        search: v.optional(v.string()),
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
      v.object({
        email: UserEmailSchema,
        is_admin: v.optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: v.optional(UserTitleSchema),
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
    validator('param', v.object({ id: IdSchema })),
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
    validator('param', v.object({ id: IdSchema })),
    validator(
      'json',
      v.object({
        email: UserEmailSchema,
        is_admin: v.optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: v.optional(UserTitleSchema),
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
    validator('param', v.object({ id: IdSchema })),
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
    validator('param', v.object({ id: IdSchema })),
    validator(
      'json',
      v.object({
        email: UserEmailSchema,
        is_admin: v.optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: v.optional(UserTitleSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
