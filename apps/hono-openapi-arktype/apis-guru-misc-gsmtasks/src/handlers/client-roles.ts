import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientRoleSchema,
  PaginatedClientRoleListSchema,
  PatchedClientRoleSchema,
} from '../components'

export const clientRolesHandler = new Hono()
  .get(
    '/client_roles/',
    describeRoute({
      operationId: 'client_roles_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedClientRoleListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedClientRoleListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['client_roles'],
    }),
    validator(
      'query',
      type({
        'account?': 'string',
        'client?': 'string',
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
        'format?': "'json' | 'xlsx'",
        'is_active?': 'string',
        'is_manager?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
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
    '/client_roles/',
    describeRoute({
      operationId: 'client_roles_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(ClientRoleSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ClientRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['client_roles'],
    }),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', ClientRoleSchema),
    validator(
      'form',
      type({
        account: 'string.url',
        client: 'string.url',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: 'string.uuid',
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Designates whether this Client Role should be treated as active.'),
        'is_manager?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
        user: 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/client_roles/:id/',
    describeRoute({
      operationId: 'client_roles_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(ClientRoleSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ClientRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['client_roles'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/client_roles/:id/',
    describeRoute({
      operationId: 'client_roles_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(ClientRoleSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ClientRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['client_roles'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', ClientRoleSchema),
    validator(
      'form',
      type({
        account: 'string.url',
        client: 'string.url',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: 'string.uuid',
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Designates whether this Client Role should be treated as active.'),
        'is_manager?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
        user: 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/client_roles/:id/',
    describeRoute({
      operationId: 'client_roles_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(ClientRoleSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ClientRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['client_roles'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', PatchedClientRoleSchema),
    validator(
      'form',
      type({
        'account?': 'string.url',
        'client?': 'string.url',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'id?': 'string.uuid',
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Designates whether this Client Role should be treated as active.'),
        'is_manager?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': 'string.url',
        'user?': 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client_roles/:id/notify/',
    describeRoute({
      operationId: 'client_roles_notify_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(ClientRoleSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ClientRoleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['client_roles'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', ClientRoleSchema),
    validator(
      'form',
      type({
        account: 'string.url',
        client: 'string.url',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: 'string.uuid',
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Designates whether this Client Role should be treated as active.'),
        'is_manager?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
        user: 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
