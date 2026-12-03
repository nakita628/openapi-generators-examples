import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(GroupSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          q: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ObjectPermissionSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          enabled: v.string(),
          object_types: v.string(),
          description: v.string(),
          q: v.string(),
          user_id: v.string(),
          user: v.string(),
          group_id: v.string(),
          group: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          object_types__n: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          user_id__n: v.string(),
          user__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(TokenSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          key: v.string(),
          write_enabled: v.string(),
          description: v.string(),
          q: v.string(),
          user_id: v.string(),
          user: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          expires: v.string(),
          expires__gte: v.string(),
          expires__lte: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          key__n: v.string(),
          key__ic: v.string(),
          key__nic: v.string(),
          key__iew: v.string(),
          key__niew: v.string(),
          key__isw: v.string(),
          key__nisw: v.string(),
          key__ie: v.string(),
          key__nie: v.string(),
          key__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          user_id__n: v.string(),
          user__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(UserSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          username: v.string(),
          first_name: v.string(),
          last_name: v.string(),
          email: v.string(),
          is_staff: v.string(),
          is_active: v.string(),
          q: v.string(),
          group_id: v.string(),
          group: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          username__n: v.string(),
          username__ic: v.string(),
          username__nic: v.string(),
          username__iew: v.string(),
          username__niew: v.string(),
          username__isw: v.string(),
          username__nisw: v.string(),
          username__ie: v.string(),
          username__nie: v.string(),
          username__empty: v.string(),
          first_name__n: v.string(),
          first_name__ic: v.string(),
          first_name__nic: v.string(),
          first_name__iew: v.string(),
          first_name__niew: v.string(),
          first_name__isw: v.string(),
          first_name__nisw: v.string(),
          first_name__ie: v.string(),
          first_name__nie: v.string(),
          first_name__empty: v.string(),
          last_name__n: v.string(),
          last_name__ic: v.string(),
          last_name__nic: v.string(),
          last_name__iew: v.string(),
          last_name__niew: v.string(),
          last_name__isw: v.string(),
          last_name__nisw: v.string(),
          last_name__ie: v.string(),
          last_name__nie: v.string(),
          last_name__empty: v.string(),
          email__n: v.string(),
          email__ic: v.string(),
          email__nic: v.string(),
          email__iew: v.string(),
          email__niew: v.string(),
          email__isw: v.string(),
          email__nisw: v.string(),
          email__ie: v.string(),
          email__nie: v.string(),
          email__empty: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    validator('json', WritableUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
