import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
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
    validator('param', z.object({ id: IdSchema })),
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
    validator('param', z.object({ id: IdSchema })),
    validator(
      'json',
      z.object({
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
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
    validator('param', z.object({ id: IdSchema })),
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
    validator('param', z.object({ id: IdSchema })),
    validator(
      'json',
      z.object({
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
