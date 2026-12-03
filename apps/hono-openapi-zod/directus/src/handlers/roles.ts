import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MetadataSchema,
  RolesSchema,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      summary: 'List Roles',
      description: 'List the roles.',
      operationId: 'getRoles',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(RolesSchema).exactOptional(),
                  meta: MetadataSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Roles'],
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    describeRoute({
      summary: 'Create a Role',
      description: 'Create a new role.',
      operationId: 'createRole',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: RolesSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Roles'],
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
        enforce_tfa: z
          .boolean()
          .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ description: 'ID used with external services in SCIM.' })
          .exactOptional(),
        ip_access: z
          .array(z.string())
          .meta({
            description:
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          })
          .exactOptional(),
        module_listing: z
          .string()
          .meta({ description: 'Custom override for the admin app module bar navigation.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the role.', examples: ['Interns'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles',
    describeRoute({
      summary: 'Delete Multiple Roles',
      description: 'Delete multiple existing roles.',
      tags: ['Roles'],
      operationId: 'deleteRoles',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles',
    describeRoute({
      summary: 'Update Multiple Roles',
      description: 'Update multiple roles at the same time.',
      tags: ['Roles'],
      operationId: 'updateRoles',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(RolesSchema).exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        keys: z.array(z.string()).exactOptional(),
        data: z
          .object({
            description: z
              .string()
              .meta({ description: 'Description of the role.' })
              .exactOptional(),
            enforce_tfa: z
              .boolean()
              .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
              .exactOptional(),
            external_id: z
              .string()
              .meta({ description: 'ID used with external services in SCIM.' })
              .exactOptional(),
            ip_access: z
              .array(z.string())
              .meta({
                description:
                  'Array of IP addresses that are allowed to connect to the API as a user of this role.',
              })
              .exactOptional(),
            module_listing: z
              .string()
              .meta({ description: 'Custom override for the admin app module bar navigation.' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the role.', examples: ['Interns'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:id',
    describeRoute({
      summary: 'Retrieve a Role',
      description: 'Retrieve a single role by unique identifier.',
      operationId: 'getRole',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: RolesSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Roles'],
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:id',
    describeRoute({
      summary: 'Delete a Role',
      description: 'Delete an existing role',
      operationId: 'deleteRole',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Roles'],
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:id',
    describeRoute({
      summary: 'Update a Role',
      description: 'Update an existing role',
      operationId: 'updateRole',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: RolesSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Roles'],
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
        enforce_tfa: z
          .boolean()
          .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ description: 'ID used with external services in SCIM.' })
          .exactOptional(),
        ip_access: z
          .array(z.string())
          .meta({
            description:
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          })
          .exactOptional(),
        module_listing: z
          .string()
          .meta({ description: 'Custom override for the admin app module bar navigation.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
