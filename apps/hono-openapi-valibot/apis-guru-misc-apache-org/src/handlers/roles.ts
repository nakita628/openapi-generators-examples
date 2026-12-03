import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RoleSchema,
  RoleCollectionSchema,
  BadRequestResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      description: 'Get a list of roles.\n\n*New in version 2.1.0*\n',
      operationId: 'get_roles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List roles',
      tags: ['Role'],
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
    '/roles',
    describeRoute({
      description: 'Create a new role.\n\n*New in version 2.1.0*\n',
      operationId: 'post_role',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'Create a role',
      tags: ['Role'],
    }),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_name',
    describeRoute({
      description: 'Get a role.\n\n*New in version 2.1.0*\n',
      operationId: 'get_role',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a role',
      tags: ['Role'],
    }),
    validator('param', v.object({ role_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:role_name',
    describeRoute({
      description: 'Delete a role.\n\n*New in version 2.1.0*\n',
      operationId: 'delete_role',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a role',
      tags: ['Role'],
    }),
    validator('param', v.object({ role_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:role_name',
    describeRoute({
      description: 'Update a role.\n\n*New in version 2.1.0*\n',
      operationId: 'patch_role',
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
      summary: 'Update a role',
      tags: ['Role'],
    }),
    validator('param', v.object({ role_name: v.string() })),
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
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
