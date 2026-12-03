import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GroupSchema,
  ObjectPermissionSchema,
  TokenSchema,
  UserSchema,
  WritableObjectPermissionSchema,
  WritableTokenSchema,
  WritableUserSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/config/',
    describeRoute({
      description: 'Return the UserConfig for the currently authenticated User.',
      operationId: 'users_config_list',
      responses: { '200': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(GroupSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'q?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/groups/:id/',
    describeRoute({
      description: '',
      operationId: 'users_groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
  .put(
    '/users/groups/:id/',
    describeRoute({
      description: '',
      operationId: 'users_groups_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/groups/:id/',
    describeRoute({
      description: '',
      operationId: 'users_groups_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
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
    '/users/groups/:id/',
    describeRoute({
      description: '',
      operationId: 'users_groups_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ObjectPermissionSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'enabled?': 'string',
        'object_types?': 'string',
        'description?': 'string',
        'q?': 'string',
        'user_id?': 'string',
        'user?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'object_types__n?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'user_id__n?': 'string',
        'user__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectPermissionSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', WritableObjectPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ObjectPermissionSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', WritableObjectPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectPermissionSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', WritableObjectPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/permissions/:id/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectPermissionSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
  .put(
    '/users/permissions/:id/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectPermissionSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', WritableObjectPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/permissions/:id/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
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
    '/users/permissions/:id/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectPermissionSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', WritableObjectPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(TokenSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'key?': 'string',
        'write_enabled?': 'string',
        'description?': 'string',
        'q?': 'string',
        'user_id?': 'string',
        'user?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'expires?': 'string',
        'expires__gte?': 'string',
        'expires__lte?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'key__n?': 'string',
        'key__ic?': 'string',
        'key__nic?': 'string',
        'key__iew?': 'string',
        'key__niew?': 'string',
        'key__isw?': 'string',
        'key__nisw?': 'string',
        'key__ie?': 'string',
        'key__nie?': 'string',
        'key__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'user_id__n?': 'string',
        'user__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', WritableTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', WritableTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', WritableTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/provision/',
    describeRoute({
      description: 'Non-authenticated REST API endpoint via which a user may create a Token.',
      operationId: 'users_tokens_provision_create',
      responses: { '201': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/:id/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
  .put(
    '/users/tokens/:id/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', WritableTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/:id/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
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
    '/users/tokens/:id/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', WritableTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(UserSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'username?': 'string',
        'first_name?': 'string',
        'last_name?': 'string',
        'email?': 'string',
        'is_staff?': 'string',
        'is_active?': 'string',
        'q?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'username__n?': 'string',
        'username__ic?': 'string',
        'username__nic?': 'string',
        'username__iew?': 'string',
        'username__niew?': 'string',
        'username__isw?': 'string',
        'username__nisw?': 'string',
        'username__ie?': 'string',
        'username__nie?': 'string',
        'username__empty?': 'string',
        'first_name__n?': 'string',
        'first_name__ic?': 'string',
        'first_name__nic?': 'string',
        'first_name__iew?': 'string',
        'first_name__niew?': 'string',
        'first_name__isw?': 'string',
        'first_name__nisw?': 'string',
        'first_name__ie?': 'string',
        'first_name__nie?': 'string',
        'first_name__empty?': 'string',
        'last_name__n?': 'string',
        'last_name__ic?': 'string',
        'last_name__nic?': 'string',
        'last_name__iew?': 'string',
        'last_name__niew?': 'string',
        'last_name__isw?': 'string',
        'last_name__nisw?': 'string',
        'last_name__ie?': 'string',
        'last_name__nie?': 'string',
        'last_name__empty?': 'string',
        'email__n?': 'string',
        'email__ic?': 'string',
        'email__nic?': 'string',
        'email__iew?': 'string',
        'email__niew?': 'string',
        'email__isw?': 'string',
        'email__nisw?': 'string',
        'email__ie?': 'string',
        'email__nie?': 'string',
        'email__empty?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', WritableUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', WritableUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', WritableUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/users/:id/',
    describeRoute({
      description: '',
      operationId: 'users_users_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
  .put(
    '/users/users/:id/',
    describeRoute({
      description: '',
      operationId: 'users_users_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', WritableUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/users/:id/',
    describeRoute({
      description: '',
      operationId: 'users_users_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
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
    '/users/users/:id/',
    describeRoute({
      description: '',
      operationId: 'users_users_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', WritableUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
