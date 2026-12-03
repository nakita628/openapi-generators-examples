import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginatedRouteOptimizationSerializerV2ListSchema,
  RouteOptimizationSerializerV2Schema,
} from '../components'

export const routeOptimizationsHandler = new Hono()
  .get(
    '/route_optimizations/',
    describeRoute({
      operationId: 'route_optimizations_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedRouteOptimizationSerializerV2ListSchema),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(PaginatedRouteOptimizationSerializerV2ListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator(
      'query',
      type({
        'account?': 'string',
        'assignees__id__in?': 'string',
        'commited_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'commited_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'commited_at__gt?': 'string',
        'commited_at__gt_or_isnull?': 'string',
        'commited_at__gte?': 'string',
        'commited_at__gte_or_isnull?': 'string',
        'commited_at__lt?': 'string',
        'commited_at__lt_or_isnull?': 'string',
        'commited_at__lte?': 'string',
        'commited_at__lte_or_isnull?': 'string',
        'completed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__gt?': 'string',
        'completed_at__gt_or_isnull?': 'string',
        'completed_at__gte?': 'string',
        'completed_at__gte_or_isnull?': 'string',
        'completed_at__lt?': 'string',
        'completed_at__lt_or_isnull?': 'string',
        'completed_at__lte?': 'string',
        'completed_at__lte_or_isnull?': 'string',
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
        'failed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'failed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'failed_at__gt?': 'string',
        'failed_at__gt_or_isnull?': 'string',
        'failed_at__gte?': 'string',
        'failed_at__gte_or_isnull?': 'string',
        'failed_at__lt?': 'string',
        'failed_at__lt_or_isnull?': 'string',
        'failed_at__lte?': 'string',
        'failed_at__lte_or_isnull?': 'string',
        'format?': "'json' | 'xml'",
        'id?': 'string',
        'objective?': "'vehicles' | 'transport_time' | 'completion_time'",
        'objective__in?': 'string',
        'ordering?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ready_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ready_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ready_at__gt?': 'string',
        'ready_at__gt_or_isnull?': 'string',
        'ready_at__gte?': 'string',
        'ready_at__gte_or_isnull?': 'string',
        'ready_at__lt?': 'string',
        'ready_at__lt_or_isnull?': 'string',
        'ready_at__lte?': 'string',
        'ready_at__lte_or_isnull?': 'string',
        'scheduled_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduled_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduled_at__gt?': 'string',
        'scheduled_at__gt_or_isnull?': 'string',
        'scheduled_at__gte?': 'string',
        'scheduled_at__gte_or_isnull?': 'string',
        'scheduled_at__lt?': 'string',
        'scheduled_at__lt_or_isnull?': 'string',
        'scheduled_at__lte?': 'string',
        'scheduled_at__lte_or_isnull?': 'string',
        'started_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'started_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'started_at__gt?': 'string',
        'started_at__gt_or_isnull?': 'string',
        'started_at__gte?': 'string',
        'started_at__gte_or_isnull?': 'string',
        'started_at__lt?': 'string',
        'started_at__lt_or_isnull?': 'string',
        'started_at__lte?': 'string',
        'started_at__lte_or_isnull?': 'string',
        'state?': "'pending' | 'started' | 'ready' | 'completed' | 'over_quota' | 'failed'",
        'state__in?': 'string',
        'total_distance__gt?': 'string',
        'total_distance__gte?': 'string',
        'total_distance__lt?': 'string',
        'total_distance__lte?': 'string',
        'total_duration__gt?': 'string',
        'total_duration__gte?': 'string',
        'total_duration__lt?': 'string',
        'total_duration__lte?': 'string',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/',
    describeRoute({
      operationId: 'route_optimizations_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
    validator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/',
    describeRoute({
      operationId: 'route_optimizations_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/commit/',
    describeRoute({
      operationId: 'route_optimizations_commit_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
    validator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/results/',
    describeRoute({
      operationId: 'route_optimizations_results_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/routes/',
    describeRoute({
      operationId: 'route_optimizations_routes_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/routes/',
    describeRoute({
      operationId: 'route_optimizations_routes_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
    validator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/schedule/',
    describeRoute({
      operationId: 'route_optimizations_schedule_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(RouteOptimizationSerializerV2Schema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
    validator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
