import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ClusterGroupSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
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
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ClusterTypeSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ClusterSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'type_id?': 'string',
        'type?': 'string',
        'status?': 'string',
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
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'type_id__n?': 'string',
        'type__n?': 'string',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(VMInterfaceSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'enabled?': 'string',
        'mtu?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'cluster_id?': 'string',
        'cluster?': 'string',
        'virtual_machine_id?': 'string',
        'virtual_machine?': 'string',
        'parent_id?': 'string',
        'bridge_id?': 'string',
        'mac_address?': 'string',
        'vrf_id?': 'string',
        'vrf?': 'string',
        'l2vpn_id?': 'string',
        'l2vpn?': 'string',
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
        'mtu__n?': 'string',
        'mtu__lte?': 'string',
        'mtu__lt?': 'string',
        'mtu__gte?': 'string',
        'mtu__gt?': 'string',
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
        'cluster_id__n?': 'string',
        'cluster__n?': 'string',
        'virtual_machine_id__n?': 'string',
        'virtual_machine__n?': 'string',
        'parent_id__n?': 'string',
        'bridge_id__n?': 'string',
        'mac_address__n?': 'string',
        'mac_address__ic?': 'string',
        'mac_address__nic?': 'string',
        'mac_address__iew?': 'string',
        'mac_address__niew?': 'string',
        'mac_address__isw?': 'string',
        'mac_address__nisw?': 'string',
        'mac_address__ie?': 'string',
        'mac_address__nie?': 'string',
        'vrf_id__n?': 'string',
        'vrf__n?': 'string',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(VirtualMachineWithConfigContextSchema).array(),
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
      type({
        'id?': 'string',
        'cluster?': 'string',
        'vcpus?': 'string',
        'memory?': 'string',
        'disk?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'local_context_data?': 'string',
        'status?': 'string',
        'cluster_group_id?': 'string',
        'cluster_group?': 'string',
        'cluster_type_id?': 'string',
        'cluster_type?': 'string',
        'cluster_id?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'name?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'platform_id?': 'string',
        'platform?': 'string',
        'mac_address?': 'string',
        'has_primary_ip?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'cluster__n?': 'string',
        'vcpus__n?': 'string',
        'vcpus__lte?': 'string',
        'vcpus__lt?': 'string',
        'vcpus__gte?': 'string',
        'vcpus__gt?': 'string',
        'memory__n?': 'string',
        'memory__lte?': 'string',
        'memory__lt?': 'string',
        'memory__gte?': 'string',
        'memory__gt?': 'string',
        'disk__n?': 'string',
        'disk__lte?': 'string',
        'disk__lt?': 'string',
        'disk__gte?': 'string',
        'disk__gt?': 'string',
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
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'status__n?': 'string',
        'cluster_group_id__n?': 'string',
        'cluster_group__n?': 'string',
        'cluster_type_id__n?': 'string',
        'cluster_type__n?': 'string',
        'cluster_id__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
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
        'role_id__n?': 'string',
        'role__n?': 'string',
        'platform_id__n?': 'string',
        'platform__n?': 'string',
        'mac_address__n?': 'string',
        'mac_address__ic?': 'string',
        'mac_address__nic?': 'string',
        'mac_address__iew?': 'string',
        'mac_address__niew?': 'string',
        'mac_address__isw?': 'string',
        'mac_address__nisw?': 'string',
        'mac_address__ie?': 'string',
        'mac_address__nie?': 'string',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableVirtualMachineWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
