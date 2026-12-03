import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PaginatedWorkingStateListSchema, WorkingStateSchema } from '../components'

export const usersOnDutyLogHandler = new Hono()
  .get(
    '/users_on_duty_log/',
    describeRoute({
      operationId: 'users_on_duty_log_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedWorkingStateListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedWorkingStateListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users_on_duty_log'],
    }),
    validator(
      'query',
      type({
        'account?': 'string',
        'account_role?': 'string',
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
        'mode?': "'online' | 'offline'",
        'ordering?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': "'on_duty' | 'off_duty'",
        'timestamp__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timestamp__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timestamp__gt?': 'string',
        'timestamp__gt_or_isnull?': 'string',
        'timestamp__gte?': 'string',
        'timestamp__gte_or_isnull?': 'string',
        'timestamp__lt?': 'string',
        'timestamp__lt_or_isnull?': 'string',
        'timestamp__lte?': 'string',
        'timestamp__lte_or_isnull?': 'string',
        'user?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users_on_duty_log/',
    describeRoute({
      operationId: 'users_on_duty_log_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WorkingStateSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WorkingStateSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users_on_duty_log'],
    }),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', WorkingStateSchema),
    validator('form', WorkingStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users_on_duty_log/:id/',
    describeRoute({
      operationId: 'users_on_duty_log_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WorkingStateSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WorkingStateSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users_on_duty_log'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
