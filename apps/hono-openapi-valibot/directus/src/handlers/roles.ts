import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(v.object({ data: v.array(RolesSchema), meta: MetadataSchema })),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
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
        page: v.optional(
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
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: RolesSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Roles'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Description of the role.')),
          enforce_tfa: v.pipe(
            v.boolean(),
            v.description('Whether or not this role enforces the use of 2FA.'),
          ),
          external_id: v.pipe(v.string(), v.description('ID used with external services in SCIM.')),
          ip_access: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
            ),
          ),
          module_listing: v.pipe(
            v.string(),
            v.description('Custom override for the admin app module bar navigation.'),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the role.'),
            v.metadata({ examples: ['Interns'] }),
          ),
        }),
      ),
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
              schema: resolver(v.partial(v.object({ data: v.array(RolesSchema) }))),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          keys: v.array(v.string()),
          data: v.partial(
            v.object({
              description: v.pipe(v.string(), v.description('Description of the role.')),
              enforce_tfa: v.pipe(
                v.boolean(),
                v.description('Whether or not this role enforces the use of 2FA.'),
              ),
              external_id: v.pipe(
                v.string(),
                v.description('ID used with external services in SCIM.'),
              ),
              ip_access: v.pipe(
                v.array(v.string()),
                v.description(
                  'Array of IP addresses that are allowed to connect to the API as a user of this role.',
                ),
              ),
              module_listing: v.pipe(
                v.string(),
                v.description('Custom override for the admin app module bar navigation.'),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the role.'),
                v.metadata({ examples: ['Interns'] }),
              ),
            }),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: RolesSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Roles'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: RolesSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Roles'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Description of the role.')),
          enforce_tfa: v.pipe(
            v.boolean(),
            v.description('Whether or not this role enforces the use of 2FA.'),
          ),
          external_id: v.pipe(v.string(), v.description('ID used with external services in SCIM.')),
          ip_access: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
            ),
          ),
          module_listing: v.pipe(
            v.string(),
            v.description('Custom override for the admin app module bar navigation.'),
          ),
          name: v.pipe(v.string(), v.description('Name of the role.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
