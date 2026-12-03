import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClusterSchema,
  ClusterGroupSchema,
  ClusterTypeSchema,
  VMInterfaceSchema,
  VirtualMachineWithConfigContextSchema,
  WritableClusterSchema,
  WritableVMInterfaceSchema,
  WritableVirtualMachineWithConfigContextSchema,
} from '../components'

export const virtualizationHandler = new Hono()
  .get(
    '/virtualization/cluster-groups/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ClusterGroupSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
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
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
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
    '/virtualization/cluster-groups/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterGroupSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', ClusterGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualization/cluster-groups/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ClusterGroupSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', ClusterGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/cluster-groups/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/virtualization/cluster-groups/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterGroupSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', ClusterGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/cluster-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterGroupSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/cluster-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterGroupSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', ClusterGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/cluster-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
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
    '/virtualization/cluster-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterGroupSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', ClusterGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/cluster-types/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ClusterTypeSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/cluster-types/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterTypeSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', ClusterTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualization/cluster-types/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ClusterTypeSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', ClusterTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/cluster-types/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/virtualization/cluster-types/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterTypeSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', ClusterTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/cluster-types/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterTypeSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/cluster-types/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterTypeSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', ClusterTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/cluster-types/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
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
    '/virtualization/cluster-types/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterTypeSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', ClusterTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/clusters/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ClusterSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          group_id: v.string(),
          group: v.string(),
          type_id: v.string(),
          type: v.string(),
          status: v.string(),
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
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          type_id__n: v.string(),
          type__n: v.string(),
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
    '/virtualization/clusters/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', WritableClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualization/clusters/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ClusterSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', WritableClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/clusters/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/virtualization/clusters/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', WritableClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/clusters/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/clusters/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', WritableClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/clusters/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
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
    '/virtualization/clusters/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClusterSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', WritableClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/interfaces/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(VMInterfaceSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          enabled: v.string(),
          mtu: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          cluster_id: v.string(),
          cluster: v.string(),
          virtual_machine_id: v.string(),
          virtual_machine: v.string(),
          parent_id: v.string(),
          bridge_id: v.string(),
          mac_address: v.string(),
          vrf_id: v.string(),
          vrf: v.string(),
          l2vpn_id: v.string(),
          l2vpn: v.string(),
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
          mtu__n: v.string(),
          mtu__lte: v.string(),
          mtu__lt: v.string(),
          mtu__gte: v.string(),
          mtu__gt: v.string(),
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
          cluster_id__n: v.string(),
          cluster__n: v.string(),
          virtual_machine_id__n: v.string(),
          virtual_machine__n: v.string(),
          parent_id__n: v.string(),
          bridge_id__n: v.string(),
          mac_address__n: v.string(),
          mac_address__ic: v.string(),
          mac_address__nic: v.string(),
          mac_address__iew: v.string(),
          mac_address__niew: v.string(),
          mac_address__isw: v.string(),
          mac_address__nisw: v.string(),
          mac_address__ie: v.string(),
          mac_address__nie: v.string(),
          vrf_id__n: v.string(),
          vrf__n: v.string(),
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
    '/virtualization/interfaces/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VMInterfaceSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', WritableVMInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualization/interfaces/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(VMInterfaceSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', WritableVMInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/interfaces/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/virtualization/interfaces/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VMInterfaceSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', WritableVMInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VMInterfaceSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VMInterfaceSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', WritableVMInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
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
    '/virtualization/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VMInterfaceSchema) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', WritableVMInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/virtual-machines/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(VirtualMachineWithConfigContextSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          cluster: v.string(),
          vcpus: v.string(),
          memory: v.string(),
          disk: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          local_context_data: v.string(),
          status: v.string(),
          cluster_group_id: v.string(),
          cluster_group: v.string(),
          cluster_type_id: v.string(),
          cluster_type: v.string(),
          cluster_id: v.string(),
          device_id: v.string(),
          device: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          name: v.string(),
          role_id: v.string(),
          role: v.string(),
          platform_id: v.string(),
          platform: v.string(),
          mac_address: v.string(),
          has_primary_ip: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          cluster__n: v.string(),
          vcpus__n: v.string(),
          vcpus__lte: v.string(),
          vcpus__lt: v.string(),
          vcpus__gte: v.string(),
          vcpus__gt: v.string(),
          memory__n: v.string(),
          memory__lte: v.string(),
          memory__lt: v.string(),
          memory__gte: v.string(),
          memory__gt: v.string(),
          disk__n: v.string(),
          disk__lte: v.string(),
          disk__lt: v.string(),
          disk__gte: v.string(),
          disk__gt: v.string(),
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
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          status__n: v.string(),
          cluster_group_id__n: v.string(),
          cluster_group__n: v.string(),
          cluster_type_id__n: v.string(),
          cluster_type__n: v.string(),
          cluster_id__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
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
          role_id__n: v.string(),
          role__n: v.string(),
          platform_id__n: v.string(),
          platform__n: v.string(),
          mac_address__n: v.string(),
          mac_address__ic: v.string(),
          mac_address__nic: v.string(),
          mac_address__iew: v.string(),
          mac_address__niew: v.string(),
          mac_address__isw: v.string(),
          mac_address__nisw: v.string(),
          mac_address__ie: v.string(),
          mac_address__nie: v.string(),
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
    '/virtualization/virtual-machines/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VirtualMachineWithConfigContextSchema) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', WritableVirtualMachineWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualization/virtual-machines/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(VirtualMachineWithConfigContextSchema) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', WritableVirtualMachineWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/virtual-machines/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/virtualization/virtual-machines/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VirtualMachineWithConfigContextSchema) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', WritableVirtualMachineWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/virtual-machines/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VirtualMachineWithConfigContextSchema) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/virtual-machines/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VirtualMachineWithConfigContextSchema) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', WritableVirtualMachineWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/virtual-machines/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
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
    '/virtualization/virtual-machines/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VirtualMachineWithConfigContextSchema) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', WritableVirtualMachineWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
