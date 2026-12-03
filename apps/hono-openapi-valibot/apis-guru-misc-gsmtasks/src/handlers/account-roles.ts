import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          account: v.string(),
          activated_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          activated_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          activated_at__gt: v.string(),
          activated_at__gt_or_isnull: v.string(),
          activated_at__gte: v.string(),
          activated_at__gte_or_isnull: v.string(),
          activated_at__lt: v.string(),
          activated_at__lt_or_isnull: v.string(),
          activated_at__lte: v.string(),
          activated_at__lte_or_isnull: v.string(),
          created_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__gt: v.string(),
          created_at__gt_or_isnull: v.string(),
          created_at__gte: v.string(),
          created_at__gte_or_isnull: v.string(),
          created_at__lt: v.string(),
          created_at__lt_or_isnull: v.string(),
          created_at__lte: v.string(),
          created_at__lte_or_isnull: v.string(),
          cursor: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          deleted_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          deleted_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          deleted_at__gt: v.string(),
          deleted_at__gt_or_isnull: v.string(),
          deleted_at__gte: v.string(),
          deleted_at__gte_or_isnull: v.string(),
          deleted_at__lt: v.string(),
          deleted_at__lt_or_isnull: v.string(),
          deleted_at__lte: v.string(),
          deleted_at__lte_or_isnull: v.string(),
          display_name: v.string(),
          format: v.picklist(['json', 'xml']),
          is_active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_integration: v.string(),
          is_manager: v.string(),
          is_worker: v.string(),
          ordering: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          state: v.picklist(['inactive', 'active', 'deleted']),
          state__in: v.string(),
          state__in_or_isnull: v.string(),
          state__not_in: v.string(),
          state__not_in_or_isnull: v.string(),
          updated_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__gt: v.string(),
          updated_at__gt_or_isnull: v.string(),
          updated_at__gte: v.string(),
          updated_at__gte_or_isnull: v.string(),
          updated_at__lt: v.string(),
          updated_at__lt_or_isnull: v.string(),
          updated_at__lte: v.string(),
          updated_at__lte_or_isnull: v.string(),
          user: v.string(),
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
            'application/json; version=2.4.13': { schema: resolver(AccountRoleSchema) },
            'application/xml; version=2.4.13': { schema: resolver(AccountRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['account_roles'],
    }),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    (c) => { throw new Error('Not implemented') },
  )
