import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
    validator('param', z.object({ role_name: z.string() })),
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
    validator('param', z.object({ role_name: z.string() })),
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
    validator('param', z.object({ role_name: z.string() })),
    validator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
