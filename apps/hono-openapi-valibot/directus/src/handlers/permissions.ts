import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MetadataSchema,
  PermissionsSchema,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    describeRoute({
      summary: 'List Permissions',
      description: 'List all permissions.',
      operationId: 'getPermissions',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ data: v.array(PermissionsSchema), meta: MetadataSchema })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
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
    '/permissions',
    describeRoute({
      summary: 'Create a Permission',
      description: 'Create a new permission.',
      operationId: 'createPermission',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PermissionsSchema }))),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'json',
      v.partial(
        v.object({
          collection: v.pipe(
            v.string(),
            v.description('What collection this permission applies to.'),
            v.metadata({ examples: ['customers'] }),
          ),
          comment: v.pipe(
            v.picklist(['none', 'create', 'update', 'full']),
            v.description('If the user can post comments.'),
          ),
          create: v.pipe(
            v.picklist(['none', 'full']),
            v.description('If the user can create items.'),
          ),
          delete: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
          explain: v.pipe(
            v.picklist(['none', 'create', 'update', 'always']),
            v.description(
              'If the user is required to leave a comment explaining what was changed.',
            ),
          ),
          read: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can read items.'),
          ),
          role: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Unique identifier of the role this permission applies to.'),
            v.metadata({ examples: [3] }),
          ),
          read_field_blacklist: v.pipe(
            v.array(v.string()),
            v.description('Explicitly denies read access for specific fields.'),
            v.metadata({ examples: [['featured_image']] }),
          ),
          status: v.pipe(v.string(), v.description('What status this permission applies to.')),
          status_blacklist: v.pipe(
            v.array(v.string()),
            v.description('Explicitly denies specific statuses to be used.'),
          ),
          update: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
          write_field_blacklist: v.pipe(
            v.array(v.string()),
            v.description('Explicitly denies write access for specific fields.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permissions',
    describeRoute({
      summary: 'Delete Multiple Permissions',
      description: 'Delete multiple existing permissions.',
      tags: ['Permissions'],
      operationId: 'deletePermissions',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions',
    describeRoute({
      summary: 'Update Multiple Permissions',
      description: 'Update multiple permissions at the same time.',
      tags: ['Permissions'],
      operationId: 'updatePermissions',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(PermissionsSchema) }))),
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
              collection: v.pipe(
                v.string(),
                v.description('What collection this permission applies to.'),
                v.metadata({ examples: ['customers'] }),
              ),
              comment: v.pipe(
                v.picklist(['none', 'create', 'update', 'full']),
                v.description('If the user can post comments.'),
              ),
              create: v.pipe(
                v.picklist(['none', 'full']),
                v.description('If the user can create items.'),
              ),
              delete: v.pipe(
                v.picklist(['none', 'mine', 'role', 'full']),
                v.description('If the user can update items.'),
              ),
              explain: v.pipe(
                v.picklist(['none', 'create', 'update', 'always']),
                v.description(
                  'If the user is required to leave a comment explaining what was changed.',
                ),
              ),
              read: v.pipe(
                v.picklist(['none', 'mine', 'role', 'full']),
                v.description('If the user can read items.'),
              ),
              role: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique identifier of the role this permission applies to.'),
                v.metadata({ examples: [3] }),
              ),
              read_field_blacklist: v.pipe(
                v.array(v.string()),
                v.description('Explicitly denies read access for specific fields.'),
                v.metadata({ examples: [['featured_image']] }),
              ),
              status: v.pipe(v.string(), v.description('What status this permission applies to.')),
              status_blacklist: v.pipe(
                v.array(v.string()),
                v.description('Explicitly denies specific statuses to be used.'),
              ),
              update: v.pipe(
                v.picklist(['none', 'mine', 'role', 'full']),
                v.description('If the user can update items.'),
              ),
              write_field_blacklist: v.pipe(
                v.array(v.string()),
                v.description('Explicitly denies write access for specific fields.'),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/permissions/me',
    describeRoute({
      summary: 'List My Permissions',
      description: 'List the permissions that apply to the current user.',
      operationId: 'getMyPermissions',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(PermissionsSchema) }))),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/permissions/:id',
    describeRoute({
      summary: 'Retrieve a Permission',
      description: 'Retrieve a single permissions object by unique identifier.',
      operationId: 'getPermission',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PermissionsSchema }))),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    '/permissions/:id',
    describeRoute({
      summary: 'Delete a Permission',
      description: 'Delete an existing permission',
      operationId: 'deletePermission',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:id',
    describeRoute({
      summary: 'Update a Permission',
      description: 'Update an existing permission',
      operationId: 'updatePermission',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PermissionsSchema }))),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          collection: v.pipe(
            v.object({}),
            v.description('What collection this permission applies to.'),
          ),
          comment: v.pipe(
            v.picklist(['none', 'create', 'update']),
            v.description('If the user can post comments. `full`.'),
          ),
          create: v.pipe(
            v.picklist(['none', 'full']),
            v.description('If the user can create items.'),
          ),
          delete: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
          explain: v.pipe(
            v.picklist(['none', 'create', 'update', 'always']),
            v.description(
              'If the user is required to leave a comment explaining what was changed.',
            ),
          ),
          read: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can read items.'),
          ),
          read_field_blacklist: v.pipe(
            v.object({}),
            v.description('Explicitly denies read access for specific fields.'),
          ),
          role: v.pipe(
            v.object({}),
            v.description('Unique identifier of the role this permission applies to.'),
          ),
          status: v.pipe(v.object({}), v.description('What status this permission applies to.')),
          status_blacklist: v.pipe(
            v.object({}),
            v.description('Explicitly denies specific statuses to be used.'),
          ),
          update: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
          write_field_blacklist: v.pipe(
            v.object({}),
            v.description('Explicitly denies write access for specific fields.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
