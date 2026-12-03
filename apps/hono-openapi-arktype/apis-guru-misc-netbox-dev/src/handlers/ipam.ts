import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ASNSchema,
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  AvailableVLANSchema,
  FHRPGroupSchema,
  FHRPGroupAssignmentSchema,
  IPAddressSchema,
  IPRangeSchema,
  L2VPNSchema,
  L2VPNTerminationSchema,
  PrefixSchema,
  PrefixLengthSchema,
  RIRSchema,
  RoleSchema,
  RouteTargetSchema,
  ServiceSchema,
  ServiceTemplateSchema,
  VLANSchema,
  VLANGroupSchema,
  VRFSchema,
  WritableASNSchema,
  WritableAggregateSchema,
  WritableAvailableIPSchema,
  WritableCreateAvailableVLANSchema,
  WritableFHRPGroupAssignmentSchema,
  WritableIPAddressSchema,
  WritableIPRangeSchema,
  WritableL2VPNSchema,
  WritableL2VPNTerminationSchema,
  WritablePrefixSchema,
  WritableRouteTargetSchema,
  WritableServiceSchema,
  WritableServiceTemplateSchema,
  WritableVLANSchema,
  WritableVRFSchema,
} from '../components'

export const ipamHandler = new Hono()
  .get(
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(AggregateSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'date_added?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'family?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'prefix?': 'string',
        'rir_id?': 'string',
        'rir?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'date_added__n?': 'string',
        'date_added__lte?': 'string',
        'date_added__lt?': 'string',
        'date_added__gte?': 'string',
        'date_added__gt?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'rir_id__n?': 'string',
        'rir__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AggregateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableAggregateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AggregateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableAggregateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AggregateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableAggregateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AggregateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AggregateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableAggregateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AggregateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableAggregateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/asns/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ASNSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'asn?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'rir_id?': 'string',
        'rir?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'asn__n?': 'string',
        'asn__lte?': 'string',
        'asn__lt?': 'string',
        'asn__gte?': 'string',
        'asn__gt?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'rir_id__n?': 'string',
        'rir__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/asns/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ASNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableASNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/asns/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ASNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableASNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/asns/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/asns/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ASNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableASNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/asns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ASNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/asns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ASNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableASNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/asns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/asns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ASNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableASNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-group-assignments/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(FHRPGroupAssignmentSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'group_id?': 'string',
        'interface_type?': 'string',
        'interface_id?': 'string',
        'priority?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'device?': 'string',
        'device_id?': 'string',
        'virtual_machine?': 'string',
        'virtual_machine_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'group_id__n?': 'string',
        'interface_type__n?': 'string',
        'interface_id__n?': 'string',
        'interface_id__lte?': 'string',
        'interface_id__lt?': 'string',
        'interface_id__gte?': 'string',
        'interface_id__gt?': 'string',
        'priority__n?': 'string',
        'priority__lte?': 'string',
        'priority__lt?': 'string',
        'priority__gte?': 'string',
        'priority__gt?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/fhrp-group-assignments/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FHRPGroupAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableFHRPGroupAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/fhrp-group-assignments/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FHRPGroupAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableFHRPGroupAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/fhrp-group-assignments/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/fhrp-group-assignments/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FHRPGroupAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableFHRPGroupAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-group-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FHRPGroupAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/fhrp-group-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FHRPGroupAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableFHRPGroupAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/fhrp-group-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/fhrp-group-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FHRPGroupAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableFHRPGroupAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(FHRPGroupSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'group_id?': 'string',
        'name?': 'string',
        'auth_key?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'protocol?': 'string',
        'auth_type?': 'string',
        'related_ip?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'group_id__n?': 'string',
        'group_id__lte?': 'string',
        'group_id__lt?': 'string',
        'group_id__gte?': 'string',
        'group_id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'auth_key__n?': 'string',
        'auth_key__ic?': 'string',
        'auth_key__nic?': 'string',
        'auth_key__iew?': 'string',
        'auth_key__niew?': 'string',
        'auth_key__isw?': 'string',
        'auth_key__nisw?': 'string',
        'auth_key__ie?': 'string',
        'auth_key__nie?': 'string',
        'auth_key__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'protocol__n?': 'string',
        'auth_type__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/fhrp-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FHRPGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', FHRPGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/fhrp-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FHRPGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', FHRPGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/fhrp-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/fhrp-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FHRPGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', FHRPGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FHRPGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/fhrp-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FHRPGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', FHRPGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/fhrp-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/fhrp-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FHRPGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', FHRPGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(IPAddressSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'dns_name?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'family?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'parent?': 'string',
        'address?': 'string',
        'mask_length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vrf_id?': 'string',
        'vrf?': 'string',
        'present_in_vrf_id?': 'string',
        'present_in_vrf?': 'string',
        'device?': 'string',
        'device_id?': 'string',
        'virtual_machine?': 'string',
        'virtual_machine_id?': 'string',
        'interface?': 'string',
        'interface_id?': 'string',
        'vminterface?': 'string',
        'vminterface_id?': 'string',
        'fhrpgroup_id?': 'string',
        'assigned_to_interface?': 'string',
        'status?': 'string',
        'role?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'dns_name__n?': 'string',
        'dns_name__ic?': 'string',
        'dns_name__nic?': 'string',
        'dns_name__iew?': 'string',
        'dns_name__niew?': 'string',
        'dns_name__isw?': 'string',
        'dns_name__nisw?': 'string',
        'dns_name__ie?': 'string',
        'dns_name__nie?': 'string',
        'dns_name__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'vrf_id__n?': 'string',
        'vrf__n?': 'string',
        'interface__n?': 'string',
        'interface_id__n?': 'string',
        'vminterface__n?': 'string',
        'vminterface_id__n?': 'string',
        'fhrpgroup_id__n?': 'string',
        'status__n?': 'string',
        'role__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAddressSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableIPAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(IPAddressSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableIPAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAddressSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableIPAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAddressSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAddressSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableIPAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAddressSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableIPAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-ranges/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(IPRangeSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'description?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'family?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'start_address?': 'string',
        'end_address?': 'string',
        'contains?': 'string',
        'vrf_id?': 'string',
        'vrf?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'status?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'vrf_id__n?': 'string',
        'vrf__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'status__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/ip-ranges/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPRangeSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableIPRangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/ip-ranges/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(IPRangeSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableIPRangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-ranges/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/ip-ranges/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPRangeSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableIPRangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-ranges/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPRangeSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/ip-ranges/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPRangeSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableIPRangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-ranges/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/ip-ranges/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPRangeSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableIPRangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-ranges/:id/available-ips/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_available-ips_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AvailableIPSchema).array()) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/ip-ranges/:id/available-ips/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_available-ips_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type(IPAddressSchema).array()) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableAvailableIPSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpn-terminations/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(L2VPNTerminationSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'assigned_object_type_id?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'l2vpn_id?': 'string',
        'l2vpn?': 'string',
        'region?': 'string',
        'region_id?': 'string',
        'site?': 'string',
        'site_id?': 'string',
        'device?': 'string',
        'device_id?': 'string',
        'virtual_machine?': 'string',
        'virtual_machine_id?': 'string',
        'interface?': 'string',
        'interface_id?': 'string',
        'vminterface?': 'string',
        'vminterface_id?': 'string',
        'vlan?': 'string',
        'vlan_vid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_id?': 'string',
        'assigned_object_type?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'assigned_object_type_id__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'l2vpn_id__n?': 'string',
        'l2vpn__n?': 'string',
        'device__n?': 'string',
        'device_id__n?': 'string',
        'virtual_machine__n?': 'string',
        'virtual_machine_id__n?': 'string',
        'interface__n?': 'string',
        'interface_id__n?': 'string',
        'vminterface__n?': 'string',
        'vminterface_id__n?': 'string',
        'vlan__n?': 'string',
        'vlan_vid__n?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_id__n?': 'string',
        'assigned_object_type__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/l2vpn-terminations/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(L2VPNTerminationSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableL2VPNTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/l2vpn-terminations/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(L2VPNTerminationSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableL2VPNTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/l2vpn-terminations/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/l2vpn-terminations/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(L2VPNTerminationSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableL2VPNTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpn-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(L2VPNTerminationSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/l2vpn-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(L2VPNTerminationSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableL2VPNTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/l2vpn-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/l2vpn-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(L2VPNTerminationSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableL2VPNTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpns/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(L2VPNSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'identifier?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'type?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'import_target_id?': 'string',
        'import_target?': 'string',
        'export_target_id?': 'string',
        'export_target?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'identifier__n?': 'string',
        'identifier__lte?': 'string',
        'identifier__lt?': 'string',
        'identifier__gte?': 'string',
        'identifier__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'type__n?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'import_target_id__n?': 'string',
        'import_target__n?': 'string',
        'export_target_id__n?': 'string',
        'export_target__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/l2vpns/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(L2VPNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableL2VPNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/l2vpns/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(L2VPNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableL2VPNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/l2vpns/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/l2vpns/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(L2VPNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableL2VPNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(L2VPNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/l2vpns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(L2VPNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableL2VPNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/l2vpns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/l2vpns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(L2VPNSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableL2VPNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(PrefixSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'is_pool?': 'string',
        'mark_utilized?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'family?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'prefix?': 'string',
        'within?': 'string',
        'within_include?': 'string',
        'contains?': 'string',
        'depth?': 'string',
        'children?': 'string',
        'mask_length?': 'string',
        'mask_length__gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'mask_length__lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vrf_id?': 'string',
        'vrf?': 'string',
        'present_in_vrf_id?': 'string',
        'present_in_vrf?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'vlan_id?': 'string',
        'vlan_vid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'role_id?': 'string',
        'role?': 'string',
        'status?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'depth__n?': 'string',
        'depth__lte?': 'string',
        'depth__lt?': 'string',
        'depth__gte?': 'string',
        'depth__gt?': 'string',
        'children__n?': 'string',
        'children__lte?': 'string',
        'children__lt?': 'string',
        'children__gte?': 'string',
        'children__gt?': 'string',
        'vrf_id__n?': 'string',
        'vrf__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'vlan_id__n?': 'string',
        'vlan_vid__n?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'role_id__n?': 'string',
        'role__n?': 'string',
        'status__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrefixSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PrefixSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrefixSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrefixSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrefixSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrefixSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/available-ips/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_available-ips_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AvailableIPSchema).array()) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/prefixes/:id/available-ips/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_available-ips_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type(IPAddressSchema).array()) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableAvailableIPSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/available-prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_available-prefixes_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AvailablePrefixSchema).array()) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/prefixes/:id/available-prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_available-prefixes_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type(PrefixSchema).array()) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PrefixLengthSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(RIRSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'is_private?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RIRSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', RIRSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RIRSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', RIRSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RIRSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', RIRSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RIRSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RIRSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', RIRSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RIRSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', RIRSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(RoleSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/route-targets/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(RouteTargetSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'importing_vrf_id?': 'string',
        'importing_vrf?': 'string',
        'exporting_vrf_id?': 'string',
        'exporting_vrf?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'importing_vrf_id__n?': 'string',
        'importing_vrf__n?': 'string',
        'exporting_vrf_id__n?': 'string',
        'exporting_vrf__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/route-targets/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RouteTargetSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableRouteTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/route-targets/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RouteTargetSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableRouteTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/route-targets/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/route-targets/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RouteTargetSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableRouteTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/route-targets/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RouteTargetSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/route-targets/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RouteTargetSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableRouteTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/route-targets/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/route-targets/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RouteTargetSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableRouteTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/service-templates/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ServiceTemplateSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'protocol?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'protocol__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/service-templates/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableServiceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/service-templates/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ServiceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableServiceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/service-templates/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/service-templates/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableServiceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/service-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/service-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableServiceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/service-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/service-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableServiceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ServiceSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'protocol?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_machine_id?': 'string',
        'virtual_machine?': 'string',
        'ipaddress_id?': 'string',
        'ipaddress?': 'string',
        'port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'protocol__n?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'virtual_machine_id__n?': 'string',
        'virtual_machine__n?': 'string',
        'ipaddress_id__n?': 'string',
        'ipaddress__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(VLANGroupSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'min_vid?': 'string',
        'max_vid?': 'string',
        'description?': 'string',
        'scope_id?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'scope_type?': 'string',
        'region?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sitegroup?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'site?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'location?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'rack?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'clustergroup?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cluster?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'min_vid__n?': 'string',
        'min_vid__lte?': 'string',
        'min_vid__lt?': 'string',
        'min_vid__gte?': 'string',
        'min_vid__gt?': 'string',
        'max_vid__n?': 'string',
        'max_vid__lte?': 'string',
        'max_vid__lt?': 'string',
        'max_vid__gte?': 'string',
        'max_vid__gt?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'scope_id__n?': 'string',
        'scope_id__lte?': 'string',
        'scope_id__lt?': 'string',
        'scope_id__gte?': 'string',
        'scope_id__gt?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'scope_type__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', VLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', VLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', VLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', VLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', VLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlan-groups/:id/available-vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_available-vlans_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AvailableVLANSchema).array()) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/vlan-groups/:id/available-vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_available-vlans_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type(VLANSchema).array()) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableCreateAvailableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(VLANSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'vid?': 'string',
        'name?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'status?': 'string',
        'available_on_device?': 'string',
        'available_on_virtualmachine?': 'string',
        'l2vpn_id?': 'string',
        'l2vpn?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'vid__n?': 'string',
        'vid__lte?': 'string',
        'vid__lt?': 'string',
        'vid__gte?': 'string',
        'vid__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'status__n?': 'string',
        'l2vpn_id__n?': 'string',
        'l2vpn__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(VLANSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(VRFSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'rd?': 'string',
        'enforce_unique?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'import_target_id?': 'string',
        'import_target?': 'string',
        'export_target_id?': 'string',
        'export_target?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'rd__n?': 'string',
        'rd__ic?': 'string',
        'rd__nic?': 'string',
        'rd__iew?': 'string',
        'rd__niew?': 'string',
        'rd__isw?': 'string',
        'rd__nisw?': 'string',
        'rd__ie?': 'string',
        'rd__nie?': 'string',
        'rd__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'import_target_id__n?': 'string',
        'import_target__n?': 'string',
        'export_target_id__n?': 'string',
        'export_target__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VRFSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(VRFSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VRFSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VRFSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VRFSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VRFSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )
