import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GroupSchema,
  ObjectPermissionSchema,
  TokenSchema,
  UserSchema,
  WritableObjectPermissionSchema,
  WritableTokenSchema,
  WritableUserSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(GroupSchema),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(GroupSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/groups/:id/',
    describeRoute({
      description: '',
      operationId: 'users_groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GroupSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GroupSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ObjectPermissionSchema),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          enabled: Type.Optional(Type.String()),
          object_types: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          user_id: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
          group_id: Type.Optional(Type.String()),
          group: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          object_types__n: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          user_id__n: Type.Optional(Type.String()),
          user__n: Type.Optional(Type.String()),
          group_id__n: Type.Optional(Type.String()),
          group__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectPermissionSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(WritableObjectPermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectPermissionSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(WritableObjectPermissionSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectPermissionSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(WritableObjectPermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/permissions/:id/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectPermissionSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectPermissionSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableObjectPermissionSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectPermissionSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableObjectPermissionSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(TokenSchema),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          write_enabled: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          user_id: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          expires: Type.Optional(Type.String()),
          expires__gte: Type.Optional(Type.String()),
          expires__lte: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          key__n: Type.Optional(Type.String()),
          key__ic: Type.Optional(Type.String()),
          key__nic: Type.Optional(Type.String()),
          key__iew: Type.Optional(Type.String()),
          key__niew: Type.Optional(Type.String()),
          key__isw: Type.Optional(Type.String()),
          key__nisw: Type.Optional(Type.String()),
          key__ie: Type.Optional(Type.String()),
          key__nie: Type.Optional(Type.String()),
          key__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          user_id__n: Type.Optional(Type.String()),
          user__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(WritableTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(WritableTokenSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(WritableTokenSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableTokenSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableTokenSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(UserSchema),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          first_name: Type.Optional(Type.String()),
          last_name: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          is_staff: Type.Optional(Type.String()),
          is_active: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          group_id: Type.Optional(Type.String()),
          group: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          username__n: Type.Optional(Type.String()),
          username__ic: Type.Optional(Type.String()),
          username__nic: Type.Optional(Type.String()),
          username__iew: Type.Optional(Type.String()),
          username__niew: Type.Optional(Type.String()),
          username__isw: Type.Optional(Type.String()),
          username__nisw: Type.Optional(Type.String()),
          username__ie: Type.Optional(Type.String()),
          username__nie: Type.Optional(Type.String()),
          username__empty: Type.Optional(Type.String()),
          first_name__n: Type.Optional(Type.String()),
          first_name__ic: Type.Optional(Type.String()),
          first_name__nic: Type.Optional(Type.String()),
          first_name__iew: Type.Optional(Type.String()),
          first_name__niew: Type.Optional(Type.String()),
          first_name__isw: Type.Optional(Type.String()),
          first_name__nisw: Type.Optional(Type.String()),
          first_name__ie: Type.Optional(Type.String()),
          first_name__nie: Type.Optional(Type.String()),
          first_name__empty: Type.Optional(Type.String()),
          last_name__n: Type.Optional(Type.String()),
          last_name__ic: Type.Optional(Type.String()),
          last_name__nic: Type.Optional(Type.String()),
          last_name__iew: Type.Optional(Type.String()),
          last_name__niew: Type.Optional(Type.String()),
          last_name__isw: Type.Optional(Type.String()),
          last_name__nisw: Type.Optional(Type.String()),
          last_name__ie: Type.Optional(Type.String()),
          last_name__nie: Type.Optional(Type.String()),
          last_name__empty: Type.Optional(Type.String()),
          email__n: Type.Optional(Type.String()),
          email__ic: Type.Optional(Type.String()),
          email__nic: Type.Optional(Type.String()),
          email__iew: Type.Optional(Type.String()),
          email__niew: Type.Optional(Type.String()),
          email__isw: Type.Optional(Type.String()),
          email__nisw: Type.Optional(Type.String()),
          email__ie: Type.Optional(Type.String()),
          email__nie: Type.Optional(Type.String()),
          email__empty: Type.Optional(Type.String()),
          group_id__n: Type.Optional(Type.String()),
          group__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(WritableUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(WritableUserSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(WritableUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/users/:id/',
    describeRoute({
      description: '',
      operationId: 'users_users_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableUserSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
