import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountRoleSchema,
  AccountRoleActivationSchema,
  AccountRoleTokenSchema,
  PaginatedAccountRoleListSchema,
  PatchedAccountRoleSchema,
} from '../components'

export const accountRolesHandler = new Hono()
  .get(
    '/account_roles/',
    describeRoute({
      operationId: 'account_roles_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedAccountRoleListSchema),
            },
            'application/xml; version=2.4.13': { schema: resolver(PaginatedAccountRoleListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        activated_at__date: z.iso.date().exactOptional(),
        activated_at__date_or_isnull: z.iso.date().exactOptional(),
        activated_at__gt: z.string().exactOptional(),
        activated_at__gt_or_isnull: z.string().exactOptional(),
        activated_at__gte: z.string().exactOptional(),
        activated_at__gte_or_isnull: z.string().exactOptional(),
        activated_at__lt: z.string().exactOptional(),
        activated_at__lt_or_isnull: z.string().exactOptional(),
        activated_at__lte: z.string().exactOptional(),
        activated_at__lte_or_isnull: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deleted_at__date: z.iso.date().exactOptional(),
        deleted_at__date_or_isnull: z.iso.date().exactOptional(),
        deleted_at__gt: z.string().exactOptional(),
        deleted_at__gt_or_isnull: z.string().exactOptional(),
        deleted_at__gte: z.string().exactOptional(),
        deleted_at__gte_or_isnull: z.string().exactOptional(),
        deleted_at__lt: z.string().exactOptional(),
        deleted_at__lt_or_isnull: z.string().exactOptional(),
        deleted_at__lte: z.string().exactOptional(),
        deleted_at__lte_or_isnull: z.string().exactOptional(),
        display_name: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        is_active: z.stringbool().exactOptional(),
        is_integration: z.string().exactOptional(),
        is_manager: z.string().exactOptional(),
        is_worker: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        state: z.enum(['inactive', 'active', 'deleted']).exactOptional(),
        state__in: z.string().exactOptional(),
        state__in_or_isnull: z.string().exactOptional(),
        state__not_in: z.string().exactOptional(),
        state__not_in_or_isnull: z.string().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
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
            'application/json; version=2.4.13': { schema: resolver(AccountRoleSchema) },
            'application/xml; version=2.4.13': { schema: resolver(AccountRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    validator('json', AccountRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_roles/:id/',
    describeRoute({
      operationId: 'account_roles_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountRoleSchema) },
            'application/xml; version=2.4.13': { schema: resolver(AccountRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account_roles/:id/',
    describeRoute({
      operationId: 'account_roles_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountRoleSchema) },
            'application/xml; version=2.4.13': { schema: resolver(AccountRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    validator('json', AccountRoleSchema),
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
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account_roles/:id/',
    describeRoute({
      operationId: 'account_roles_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountRoleSchema) },
            'application/xml; version=2.4.13': { schema: resolver(AccountRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    validator('json', PatchedAccountRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_roles/:id/activate/',
    describeRoute({
      operationId: 'account_roles_activate_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountRoleActivationSchema) },
            'application/xml; version=2.4.13': { schema: resolver(AccountRoleActivationSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    validator('json', AccountRoleActivationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_roles/:id/notify/',
    describeRoute({
      operationId: 'account_roles_notify_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountRoleSchema) },
            'application/xml; version=2.4.13': { schema: resolver(AccountRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_roles/:id/token/',
    describeRoute({
      operationId: 'account_roles_token_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AccountRoleTokenSchema) },
            'application/xml; version=2.4.13': { schema: resolver(AccountRoleTokenSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
