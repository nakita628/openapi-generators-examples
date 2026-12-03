import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RoleSchema,
  UserSchema,
  UserCollectionSchema,
  UserCollectionItemSchema,
  AlreadyExistsResponse,
  BadRequestResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description: 'Get a list of users.\n\n*New in version 2.1.0*\n',
      operationId: 'get_users',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List users',
      tags: ['User'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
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
        order_by: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description: 'Create a new user with unique username and email.\n\n*New in version 2.2.0*\n',
      operationId: 'post_user',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '409': AlreadyExistsResponse,
      },
      summary: 'Create a user',
      tags: ['User'],
    }),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username',
    describeRoute({
      description: 'Get a user with a specific username.\n\n*New in version 2.1.0*\n',
      operationId: 'get_user',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserCollectionItemSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a user',
      tags: ['User'],
    }),
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:username',
    describeRoute({
      description: 'Delete a user with a specific username.\n\n*New in version 2.2.0*\n',
      operationId: 'delete_user',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a user',
      tags: ['User'],
    }),
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:username',
    describeRoute({
      description: 'Update fields for a user.\n\n*New in version 2.2.0*\n',
      operationId: 'patch_user',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a user',
      tags: ['User'],
    }),
    validator('param', v.object({ username: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          update_mask: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
