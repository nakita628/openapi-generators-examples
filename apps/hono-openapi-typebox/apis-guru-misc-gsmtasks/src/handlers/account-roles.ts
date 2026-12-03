import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountRoleSchema,
  AccountRoleActivationSchema,
  AccountRoleTokenSchema,
  PaginatedAccountRoleListSchema,
  PatchedAccountRoleSchema,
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

export const accountRolesHandler = new Hono()
  .get(
    '/account_roles/',
    describeRoute({
      operationId: 'account_roles_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedAccountRoleListSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedAccountRoleListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String()),
          activated_at__date: Type.Optional(Type.String({ format: 'date' })),
          activated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          activated_at__gt: Type.Optional(Type.String()),
          activated_at__gt_or_isnull: Type.Optional(Type.String()),
          activated_at__gte: Type.Optional(Type.String()),
          activated_at__gte_or_isnull: Type.Optional(Type.String()),
          activated_at__lt: Type.Optional(Type.String()),
          activated_at__lt_or_isnull: Type.Optional(Type.String()),
          activated_at__lte: Type.Optional(Type.String()),
          activated_at__lte_or_isnull: Type.Optional(Type.String()),
          created_at__date: Type.Optional(Type.String({ format: 'date' })),
          created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          created_at__gt: Type.Optional(Type.String()),
          created_at__gt_or_isnull: Type.Optional(Type.String()),
          created_at__gte: Type.Optional(Type.String()),
          created_at__gte_or_isnull: Type.Optional(Type.String()),
          created_at__lt: Type.Optional(Type.String()),
          created_at__lt_or_isnull: Type.Optional(Type.String()),
          created_at__lte: Type.Optional(Type.String()),
          created_at__lte_or_isnull: Type.Optional(Type.String()),
          cursor: Type.Optional(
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
          deleted_at__date: Type.Optional(Type.String({ format: 'date' })),
          deleted_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          deleted_at__gt: Type.Optional(Type.String()),
          deleted_at__gt_or_isnull: Type.Optional(Type.String()),
          deleted_at__gte: Type.Optional(Type.String()),
          deleted_at__gte_or_isnull: Type.Optional(Type.String()),
          deleted_at__lt: Type.Optional(Type.String()),
          deleted_at__lt_or_isnull: Type.Optional(Type.String()),
          deleted_at__lte: Type.Optional(Type.String()),
          deleted_at__lte_or_isnull: Type.Optional(Type.String()),
          display_name: Type.Optional(Type.String()),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
          is_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_integration: Type.Optional(Type.String()),
          is_manager: Type.Optional(Type.String()),
          is_worker: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page_size: Type.Optional(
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
          search: Type.Optional(Type.String()),
          state: Type.Optional(
            Type.Union([Type.Literal('inactive'), Type.Literal('active'), Type.Literal('deleted')]),
          ),
          state__in: Type.Optional(Type.String()),
          state__in_or_isnull: Type.Optional(Type.String()),
          state__not_in: Type.Optional(Type.String()),
          state__not_in_or_isnull: Type.Optional(Type.String()),
          updated_at__date: Type.Optional(Type.String({ format: 'date' })),
          updated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          updated_at__gt: Type.Optional(Type.String()),
          updated_at__gt_or_isnull: Type.Optional(Type.String()),
          updated_at__gte: Type.Optional(Type.String()),
          updated_at__gte_or_isnull: Type.Optional(Type.String()),
          updated_at__lt: Type.Optional(Type.String()),
          updated_at__lt_or_isnull: Type.Optional(Type.String()),
          updated_at__lte: Type.Optional(Type.String()),
          updated_at__lte_or_isnull: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_roles/',
    describeRoute({
      operationId: 'account_roles_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_roles/:id/',
    describeRoute({
      operationId: 'account_roles_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account_roles/:id/',
    describeRoute({
      operationId: 'account_roles_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account_roles/:id/',
    describeRoute({
      operationId: 'account_roles_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account_roles/:id/',
    describeRoute({
      operationId: 'account_roles_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedAccountRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_roles/:id/activate/',
    describeRoute({
      operationId: 'account_roles_activate_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleActivationSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleActivationSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountRoleActivationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_roles/:id/notify/',
    describeRoute({
      operationId: 'account_roles_notify_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_roles/:id/token/',
    describeRoute({
      operationId: 'account_roles_token_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleTokenSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(AccountRoleTokenSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
