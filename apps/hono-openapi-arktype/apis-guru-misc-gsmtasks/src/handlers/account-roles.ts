import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'account?': 'string',
        'activated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'activated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'activated_at__gt?': 'string',
        'activated_at__gt_or_isnull?': 'string',
        'activated_at__gte?': 'string',
        'activated_at__gte_or_isnull?': 'string',
        'activated_at__lt?': 'string',
        'activated_at__lt_or_isnull?': 'string',
        'activated_at__lte?': 'string',
        'activated_at__lte_or_isnull?': 'string',
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': 'string',
        'created_at__gt_or_isnull?': 'string',
        'created_at__gte?': 'string',
        'created_at__gte_or_isnull?': 'string',
        'created_at__lt?': 'string',
        'created_at__lt_or_isnull?': 'string',
        'created_at__lte?': 'string',
        'created_at__lte_or_isnull?': 'string',
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deleted_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'deleted_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'deleted_at__gt?': 'string',
        'deleted_at__gt_or_isnull?': 'string',
        'deleted_at__gte?': 'string',
        'deleted_at__gte_or_isnull?': 'string',
        'deleted_at__lt?': 'string',
        'deleted_at__lt_or_isnull?': 'string',
        'deleted_at__lte?': 'string',
        'deleted_at__lte_or_isnull?': 'string',
        'display_name?': 'string',
        'format?': "'json' | 'xml'",
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_integration?': 'string',
        'is_manager?': 'string',
        'is_worker?': 'string',
        'ordering?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'state?': "'inactive' | 'active' | 'deleted'",
        'state__in?': 'string',
        'state__in_or_isnull?': 'string',
        'state__not_in?': 'string',
        'state__not_in_or_isnull?': 'string',
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': 'string',
        'updated_at__gt_or_isnull?': 'string',
        'updated_at__gte?': 'string',
        'updated_at__gte_or_isnull?': 'string',
        'updated_at__lt?': 'string',
        'updated_at__lt_or_isnull?': 'string',
        'updated_at__lte?': 'string',
        'updated_at__lte_or_isnull?': 'string',
        'user?': 'string',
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
    validator('query', type({ 'format?': "'json' | 'xml'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
