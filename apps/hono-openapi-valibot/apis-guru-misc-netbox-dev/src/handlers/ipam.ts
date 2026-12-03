import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(AggregateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          date_added: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          family: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          prefix: v.string(),
          rir_id: v.string(),
          rir: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          date_added__n: v.string(),
          date_added__lte: v.string(),
          date_added__lt: v.string(),
          date_added__gte: v.string(),
          date_added__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          rir_id__n: v.string(),
          rir__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ASNSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          asn: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          rir_id: v.string(),
          rir: v.string(),
          site_id: v.string(),
          site: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          asn__n: v.string(),
          asn__lte: v.string(),
          asn__lt: v.string(),
          asn__gte: v.string(),
          asn__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          rir_id__n: v.string(),
          rir__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(FHRPGroupAssignmentSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          group_id: v.string(),
          interface_type: v.string(),
          interface_id: v.string(),
          priority: v.string(),
          created: v.string(),
          last_updated: v.string(),
          device: v.string(),
          device_id: v.string(),
          virtual_machine: v.string(),
          virtual_machine_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          group_id__n: v.string(),
          interface_type__n: v.string(),
          interface_id__n: v.string(),
          interface_id__lte: v.string(),
          interface_id__lt: v.string(),
          interface_id__gte: v.string(),
          interface_id__gt: v.string(),
          priority__n: v.string(),
          priority__lte: v.string(),
          priority__lt: v.string(),
          priority__gte: v.string(),
          priority__gt: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(FHRPGroupSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          group_id: v.string(),
          name: v.string(),
          auth_key: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          protocol: v.string(),
          auth_type: v.string(),
          related_ip: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          group_id__n: v.string(),
          group_id__lte: v.string(),
          group_id__lt: v.string(),
          group_id__gte: v.string(),
          group_id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          auth_key__n: v.string(),
          auth_key__ic: v.string(),
          auth_key__nic: v.string(),
          auth_key__iew: v.string(),
          auth_key__niew: v.string(),
          auth_key__isw: v.string(),
          auth_key__nisw: v.string(),
          auth_key__ie: v.string(),
          auth_key__nie: v.string(),
          auth_key__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          protocol__n: v.string(),
          auth_type__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(IPAddressSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          dns_name: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          family: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          parent: v.string(),
          address: v.string(),
          mask_length: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vrf_id: v.string(),
          vrf: v.string(),
          present_in_vrf_id: v.string(),
          present_in_vrf: v.string(),
          device: v.string(),
          device_id: v.string(),
          virtual_machine: v.string(),
          virtual_machine_id: v.string(),
          interface: v.string(),
          interface_id: v.string(),
          vminterface: v.string(),
          vminterface_id: v.string(),
          fhrpgroup_id: v.string(),
          assigned_to_interface: v.string(),
          status: v.string(),
          role: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          dns_name__n: v.string(),
          dns_name__ic: v.string(),
          dns_name__nic: v.string(),
          dns_name__iew: v.string(),
          dns_name__niew: v.string(),
          dns_name__isw: v.string(),
          dns_name__nisw: v.string(),
          dns_name__ie: v.string(),
          dns_name__nie: v.string(),
          dns_name__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          vrf_id__n: v.string(),
          vrf__n: v.string(),
          interface__n: v.string(),
          interface_id__n: v.string(),
          vminterface__n: v.string(),
          vminterface_id__n: v.string(),
          fhrpgroup_id__n: v.string(),
          status__n: v.string(),
          role__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(IPRangeSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          description: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          family: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          start_address: v.string(),
          end_address: v.string(),
          contains: v.string(),
          vrf_id: v.string(),
          vrf: v.string(),
          role_id: v.string(),
          role: v.string(),
          status: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          vrf_id__n: v.string(),
          vrf__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          status__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(AvailableIPSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(IPAddressSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(L2VPNTerminationSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          assigned_object_type_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          l2vpn_id: v.string(),
          l2vpn: v.string(),
          region: v.string(),
          region_id: v.string(),
          site: v.string(),
          site_id: v.string(),
          device: v.string(),
          device_id: v.string(),
          virtual_machine: v.string(),
          virtual_machine_id: v.string(),
          interface: v.string(),
          interface_id: v.string(),
          vminterface: v.string(),
          vminterface_id: v.string(),
          vlan: v.string(),
          vlan_vid: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vlan_id: v.string(),
          assigned_object_type: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          assigned_object_type_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          l2vpn_id__n: v.string(),
          l2vpn__n: v.string(),
          device__n: v.string(),
          device_id__n: v.string(),
          virtual_machine__n: v.string(),
          virtual_machine_id__n: v.string(),
          interface__n: v.string(),
          interface_id__n: v.string(),
          vminterface__n: v.string(),
          vminterface_id__n: v.string(),
          vlan__n: v.string(),
          vlan_vid__n: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vlan_vid__lte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vlan_vid__lt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vlan_vid__gte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vlan_vid__gt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vlan_id__n: v.string(),
          assigned_object_type__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(L2VPNSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          identifier: v.string(),
          name: v.string(),
          slug: v.string(),
          type: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          import_target_id: v.string(),
          import_target: v.string(),
          export_target_id: v.string(),
          export_target: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          identifier__n: v.string(),
          identifier__lte: v.string(),
          identifier__lt: v.string(),
          identifier__gte: v.string(),
          identifier__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          type__n: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          import_target_id__n: v.string(),
          import_target__n: v.string(),
          export_target_id__n: v.string(),
          export_target__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PrefixSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          is_pool: v.string(),
          mark_utilized: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          family: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          prefix: v.string(),
          within: v.string(),
          within_include: v.string(),
          contains: v.string(),
          depth: v.string(),
          children: v.string(),
          mask_length: v.string(),
          mask_length__gte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          mask_length__lte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vrf_id: v.string(),
          vrf: v.string(),
          present_in_vrf_id: v.string(),
          present_in_vrf: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          vlan_id: v.string(),
          vlan_vid: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          role_id: v.string(),
          role: v.string(),
          status: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          depth__n: v.string(),
          depth__lte: v.string(),
          depth__lt: v.string(),
          depth__gte: v.string(),
          depth__gt: v.string(),
          children__n: v.string(),
          children__lte: v.string(),
          children__lt: v.string(),
          children__gte: v.string(),
          children__gt: v.string(),
          vrf_id__n: v.string(),
          vrf__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          vlan_id__n: v.string(),
          vlan_vid__n: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vlan_vid__lte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vlan_vid__lt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vlan_vid__gte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vlan_vid__gt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          role_id__n: v.string(),
          role__n: v.string(),
          status__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(AvailableIPSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(IPAddressSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(AvailablePrefixSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(PrefixSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RIRSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          is_private: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RoleSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RouteTargetSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          importing_vrf_id: v.string(),
          importing_vrf: v.string(),
          exporting_vrf_id: v.string(),
          exporting_vrf: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          importing_vrf_id__n: v.string(),
          importing_vrf__n: v.string(),
          exporting_vrf_id__n: v.string(),
          exporting_vrf__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ServiceTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          protocol: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          port: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          protocol__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ServiceSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          protocol: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_machine_id: v.string(),
          virtual_machine: v.string(),
          ipaddress_id: v.string(),
          ipaddress: v.string(),
          port: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          protocol__n: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_machine_id__n: v.string(),
          virtual_machine__n: v.string(),
          ipaddress_id__n: v.string(),
          ipaddress__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(VLANGroupSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          min_vid: v.string(),
          max_vid: v.string(),
          description: v.string(),
          scope_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          scope_type: v.string(),
          region: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          sitegroup: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          site: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          location: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          rack: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          clustergroup: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          cluster: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          min_vid__n: v.string(),
          min_vid__lte: v.string(),
          min_vid__lt: v.string(),
          min_vid__gte: v.string(),
          min_vid__gt: v.string(),
          max_vid__n: v.string(),
          max_vid__lte: v.string(),
          max_vid__lt: v.string(),
          max_vid__gte: v.string(),
          max_vid__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          scope_id__n: v.string(),
          scope_id__lte: v.string(),
          scope_id__lt: v.string(),
          scope_id__gte: v.string(),
          scope_id__gt: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          scope_type__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(AvailableVLANSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(VLANSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(VLANSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          vid: v.string(),
          name: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          group_id: v.string(),
          group: v.string(),
          role_id: v.string(),
          role: v.string(),
          status: v.string(),
          available_on_device: v.string(),
          available_on_virtualmachine: v.string(),
          l2vpn_id: v.string(),
          l2vpn: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          vid__n: v.string(),
          vid__lte: v.string(),
          vid__lt: v.string(),
          vid__gte: v.string(),
          vid__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          status__n: v.string(),
          l2vpn_id__n: v.string(),
          l2vpn__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(VRFSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          rd: v.string(),
          enforce_unique: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          import_target_id: v.string(),
          import_target: v.string(),
          export_target_id: v.string(),
          export_target: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          rd__n: v.string(),
          rd__ic: v.string(),
          rd__nic: v.string(),
          rd__iew: v.string(),
          rd__niew: v.string(),
          rd__isw: v.string(),
          rd__nisw: v.string(),
          rd__ie: v.string(),
          rd__nie: v.string(),
          rd__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          import_target_id__n: v.string(),
          import_target__n: v.string(),
          export_target_id__n: v.string(),
          export_target__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )
