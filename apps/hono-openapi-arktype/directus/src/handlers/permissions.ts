import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({ 'data?': type(PermissionsSchema).array(), 'meta?': MetadataSchema }),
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
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'groupBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
            'application/json': { schema: resolver(type({ 'data?': PermissionsSchema })) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'json',
      type({
        'collection?': type('string').describe('What collection this permission applies to.'),
        'comment?': type("'none' | 'create' | 'update' | 'full'").describe(
          'If the user can post comments.',
        ),
        'create?': type("'none' | 'full'").describe('If the user can create items.'),
        'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
          'If the user is required to leave a comment explaining what was changed.',
        ),
        'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
        'role?': type('number.integer').describe(
          'Unique identifier of the role this permission applies to.',
        ),
        'read_field_blacklist?': type('string[]').describe(
          'Explicitly denies read access for specific fields.',
        ),
        'status?': type('string').describe('What status this permission applies to.'),
        'status_blacklist?': type('string[]').describe(
          'Explicitly denies specific statuses to be used.',
        ),
        'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'write_field_blacklist?': type('string[]').describe(
          'Explicitly denies write access for specific fields.',
        ),
      }),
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
              schema: resolver(type({ 'data?': type(PermissionsSchema).array() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator(
      'json',
      type({
        'keys?': 'string[]',
        'data?': type({
          'collection?': type('string').describe('What collection this permission applies to.'),
          'comment?': type("'none' | 'create' | 'update' | 'full'").describe(
            'If the user can post comments.',
          ),
          'create?': type("'none' | 'full'").describe('If the user can create items.'),
          'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
            'If the user can update items.',
          ),
          'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
            'If the user is required to leave a comment explaining what was changed.',
          ),
          'read?': type("'none' | 'mine' | 'role' | 'full'").describe(
            'If the user can read items.',
          ),
          'role?': type('number.integer').describe(
            'Unique identifier of the role this permission applies to.',
          ),
          'read_field_blacklist?': type('string[]').describe(
            'Explicitly denies read access for specific fields.',
          ),
          'status?': type('string').describe('What status this permission applies to.'),
          'status_blacklist?': type('string[]').describe(
            'Explicitly denies specific statuses to be used.',
          ),
          'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
            'If the user can update items.',
          ),
          'write_field_blacklist?': type('string[]').describe(
            'Explicitly denies write access for specific fields.',
          ),
        }),
      }),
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
              schema: resolver(type({ 'data?': type(PermissionsSchema).array() })),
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
            'application/json': { schema: resolver(type({ 'data?': PermissionsSchema })) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
            'application/json': { schema: resolver(type({ 'data?': PermissionsSchema })) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'json',
      type({
        'collection?': type({}).describe('What collection this permission applies to.'),
        'comment?': type("'none' | 'create' | 'update'").describe(
          'If the user can post comments. `full`.',
        ),
        'create?': type("'none' | 'full'").describe('If the user can create items.'),
        'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
          'If the user is required to leave a comment explaining what was changed.',
        ),
        'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
        'read_field_blacklist?': type({}).describe(
          'Explicitly denies read access for specific fields.',
        ),
        'role?': type({}).describe('Unique identifier of the role this permission applies to.'),
        'status?': type({}).describe('What status this permission applies to.'),
        'status_blacklist?': type({}).describe('Explicitly denies specific statuses to be used.'),
        'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'write_field_blacklist?': type({}).describe(
          'Explicitly denies write access for specific fields.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
