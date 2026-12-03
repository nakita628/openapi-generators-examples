import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
        'filter[username]': z.string().exactOptional(),
        'filter[email]': z.string().exactOptional(),
        'filter[user_group]': z.string().exactOptional(),
        'filter[enabled]': z.stringbool().exactOptional(),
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
    validator('param', z.object({ userId: z.uuid() })),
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
    validator('param', z.object({ userId: z.uuid() })),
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
    validator('param', z.object({ userId: z.uuid() })),
    validator('json', UserPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
