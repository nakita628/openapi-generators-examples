import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          account: v.string(),
          assignees__id__in: v.string(),
          commited_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          commited_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          commited_at__gt: v.string(),
          commited_at__gt_or_isnull: v.string(),
          commited_at__gte: v.string(),
          commited_at__gte_or_isnull: v.string(),
          commited_at__lt: v.string(),
          commited_at__lt_or_isnull: v.string(),
          commited_at__lte: v.string(),
          commited_at__lte_or_isnull: v.string(),
          completed_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          completed_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          completed_at__gt: v.string(),
          completed_at__gt_or_isnull: v.string(),
          completed_at__gte: v.string(),
          completed_at__gte_or_isnull: v.string(),
          completed_at__lt: v.string(),
          completed_at__lt_or_isnull: v.string(),
          completed_at__lte: v.string(),
          completed_at__lte_or_isnull: v.string(),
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
          failed_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          failed_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          failed_at__gt: v.string(),
          failed_at__gt_or_isnull: v.string(),
          failed_at__gte: v.string(),
          failed_at__gte_or_isnull: v.string(),
          failed_at__lt: v.string(),
          failed_at__lt_or_isnull: v.string(),
          failed_at__lte: v.string(),
          failed_at__lte_or_isnull: v.string(),
          format: v.picklist(['json', 'xml']),
          id: v.string(),
          objective: v.picklist(['vehicles', 'transport_time', 'completion_time']),
          objective__in: v.string(),
          ordering: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ready_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          ready_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          ready_at__gt: v.string(),
          ready_at__gt_or_isnull: v.string(),
          ready_at__gte: v.string(),
          ready_at__gte_or_isnull: v.string(),
          ready_at__lt: v.string(),
          ready_at__lt_or_isnull: v.string(),
          ready_at__lte: v.string(),
          ready_at__lte_or_isnull: v.string(),
          scheduled_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          scheduled_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          scheduled_at__gt: v.string(),
          scheduled_at__gt_or_isnull: v.string(),
          scheduled_at__gte: v.string(),
          scheduled_at__gte_or_isnull: v.string(),
          scheduled_at__lt: v.string(),
          scheduled_at__lt_or_isnull: v.string(),
          scheduled_at__lte: v.string(),
          scheduled_at__lte_or_isnull: v.string(),
          started_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          started_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          started_at__gt: v.string(),
          started_at__gt_or_isnull: v.string(),
          started_at__gte: v.string(),
          started_at__gte_or_isnull: v.string(),
          started_at__lt: v.string(),
          started_at__lt_or_isnull: v.string(),
          started_at__lte: v.string(),
          started_at__lte_or_isnull: v.string(),
          state: v.picklist(['pending', 'started', 'ready', 'completed', 'over_quota', 'failed']),
          state__in: v.string(),
          total_distance__gt: v.string(),
          total_distance__gte: v.string(),
          total_distance__lt: v.string(),
          total_distance__lte: v.string(),
          total_duration__gt: v.string(),
          total_duration__gte: v.string(),
          total_duration__lt: v.string(),
          total_duration__lte: v.string(),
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
        }),
      ),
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
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
    validator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
