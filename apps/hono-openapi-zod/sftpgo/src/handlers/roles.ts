import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RoleSchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      tags: ['roles'],
      summary: 'Get roles',
      description: 'Returns an array with one or more roles',
      operationId: 'get_roles',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(z.array(RoleSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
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
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    describeRoute({
      tags: ['roles'],
      summary: 'Add role',
      operationId: 'add_role',
      description: 'Adds a new role',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              schema: { type: 'string' },
              description: 'URI of the newly created object',
            },
          },
          content: { 'application/json': { schema: resolver(RoleSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:name',
    describeRoute({
      tags: ['roles'],
      summary: 'Find roles by name',
      description: 'Returns the role with the given name if it exists.',
      operationId: 'get_role_by_name',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(RoleSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/roles/:name',
    describeRoute({
      tags: ['roles'],
      summary: 'Update role',
      description: 'Updates an existing role',
      operationId: 'update_role',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Group updated' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:name',
    describeRoute({
      tags: ['roles'],
      summary: 'Delete role',
      description:
        'Deletes an existing role. A role referenced by users or admins cannot be deleted, remove the references first',
      operationId: 'delete_role',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Group deleted' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
