import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClusterGroupSchema,
  ClusterSchema,
  ClusterTypeSchema,
  NestedTagSchema,
  VMInterfaceSchema,
  VirtualMachineWithConfigContextSchema,
  WritableClusterSchema,
  WritableVMInterfaceSchema,
  WritableVirtualMachineWithConfigContextSchema,
} from '../components'

const t = initTRPC.create()

export const virtualizationRouter = t.router({
  getVirtualizationClusterGroups: t.procedure
    .input(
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
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ClusterGroupSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationClusterGroups: t.procedure
    .input(ClusterGroupSchema)
    .output(ClusterGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualizationClusterGroups: t.procedure
    .input(ClusterGroupSchema)
    .output(ClusterGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationClusterGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVirtualizationClusterGroups: t.procedure
    .input(ClusterGroupSchema)
    .output(ClusterGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationClusterGroupsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ClusterGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationClusterGroupsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'cluster_count?': 'number.integer',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
      }),
    )
    .output(ClusterGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationClusterGroupsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVirtualizationClusterGroupsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'cluster_count?': 'number.integer',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
      }),
    )
    .output(ClusterGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationClusterTypes: t.procedure
    .input(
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
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ClusterTypeSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationClusterTypes: t.procedure
    .input(ClusterTypeSchema)
    .output(ClusterTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualizationClusterTypes: t.procedure
    .input(ClusterTypeSchema)
    .output(ClusterTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationClusterTypes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVirtualizationClusterTypes: t.procedure
    .input(ClusterTypeSchema)
    .output(ClusterTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationClusterTypesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ClusterTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationClusterTypesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'cluster_count?': 'number.integer',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
      }),
    )
    .output(ClusterTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationClusterTypesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVirtualizationClusterTypesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'cluster_count?': 'number.integer',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
      }),
    )
    .output(ClusterTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationClusters: t.procedure
    .input(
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
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ClusterSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationClusters: t.procedure
    .input(WritableClusterSchema)
    .output(ClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualizationClusters: t.procedure
    .input(WritableClusterSchema)
    .output(ClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationClusters: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVirtualizationClusters: t.procedure
    .input(WritableClusterSchema)
    .output(ClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationClustersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationClustersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'comments?': 'string',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': 'number.integer',
        'display?': 'string',
        'group?': 'number.integer | null',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'site?': 'number.integer | null',
        'status?': "'planned' | 'staging' | 'active' | 'decommissioning' | 'offline'",
        'tags?': type(NestedTagSchema).array(),
        'tenant?': 'number.integer | null',
        type: 'number.integer',
        'url?': 'string.url',
        'virtualmachine_count?': 'number.integer',
      }),
    )
    .output(ClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationClustersId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVirtualizationClustersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'comments?': 'string',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': 'number.integer',
        'display?': 'string',
        'group?': 'number.integer | null',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'site?': 'number.integer | null',
        'status?': "'planned' | 'staging' | 'active' | 'decommissioning' | 'offline'",
        'tags?': type(NestedTagSchema).array(),
        'tenant?': 'number.integer | null',
        type: 'number.integer',
        'url?': 'string.url',
        'virtualmachine_count?': 'number.integer',
      }),
    )
    .output(ClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationInterfaces: t.procedure
    .input(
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
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(VMInterfaceSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationInterfaces: t.procedure
    .input(WritableVMInterfaceSchema)
    .output(VMInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualizationInterfaces: t.procedure
    .input(WritableVMInterfaceSchema)
    .output(VMInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationInterfaces: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVirtualizationInterfaces: t.procedure
    .input(WritableVMInterfaceSchema)
    .output(VMInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationInterfacesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(VMInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationInterfacesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'bridge?': 'number.integer | null',
        'count_fhrp_groups?': 'number.integer',
        'count_ipaddresses?': 'number.integer',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'enabled?': 'boolean',
        'l2vpn_termination?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'mac_address?': 'string | null',
        'mode?': "'access' | 'tagged' | 'tagged-all'",
        'mtu?': 'number.integer >= 1 & number.integer <= 65536 | null',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'parent?': 'number.integer | null',
        'tagged_vlans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(NestedTagSchema).array(),
        'untagged_vlan?': 'number.integer | null',
        'url?': 'string.url',
        virtual_machine: 'number.integer',
        'vrf?': 'number.integer | null',
      }),
    )
    .output(VMInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationInterfacesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVirtualizationInterfacesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'bridge?': 'number.integer | null',
        'count_fhrp_groups?': 'number.integer',
        'count_ipaddresses?': 'number.integer',
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': 'string',
        'enabled?': 'boolean',
        'l2vpn_termination?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'mac_address?': 'string | null',
        'mode?': "'access' | 'tagged' | 'tagged-all'",
        'mtu?': 'number.integer >= 1 & number.integer <= 65536 | null',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'parent?': 'number.integer | null',
        'tagged_vlans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(NestedTagSchema).array(),
        'untagged_vlan?': 'number.integer | null',
        'url?': 'string.url',
        virtual_machine: 'number.integer',
        'vrf?': 'number.integer | null',
      }),
    )
    .output(VMInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationVirtualMachines: t.procedure
    .input(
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
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(VirtualMachineWithConfigContextSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationVirtualMachines: t.procedure
    .input(WritableVirtualMachineWithConfigContextSchema)
    .output(VirtualMachineWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualizationVirtualMachines: t.procedure
    .input(WritableVirtualMachineWithConfigContextSchema)
    .output(VirtualMachineWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationVirtualMachines: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVirtualizationVirtualMachines: t.procedure
    .input(WritableVirtualMachineWithConfigContextSchema)
    .output(VirtualMachineWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationVirtualMachinesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(VirtualMachineWithConfigContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationVirtualMachinesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'cluster?': 'number.integer | null',
        'comments?': 'string',
        'config_context?': type({}),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device?': 'number.integer | null',
        'disk?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'local_context_data?': type(type({})).or('null'),
        'memory?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'platform?': 'number.integer | null',
        'primary_ip?': 'string',
        'primary_ip4?': 'number.integer | null',
        'primary_ip6?': 'number.integer | null',
        'role?': 'number.integer | null',
        'site?': 'number.integer | null',
        'status?': "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
        'tags?': type(NestedTagSchema).array(),
        'tenant?': 'number.integer | null',
        'url?': 'string.url',
        'vcpus?': 'number >= 0.01 | null',
      }),
    )
    .output(VirtualMachineWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationVirtualMachinesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVirtualizationVirtualMachinesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'cluster?': 'number.integer | null',
        'comments?': 'string',
        'config_context?': type({}),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device?': 'number.integer | null',
        'disk?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'local_context_data?': type(type({})).or('null'),
        'memory?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'platform?': 'number.integer | null',
        'primary_ip?': 'string',
        'primary_ip4?': 'number.integer | null',
        'primary_ip6?': 'number.integer | null',
        'role?': 'number.integer | null',
        'site?': 'number.integer | null',
        'status?': "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
        'tags?': type(NestedTagSchema).array(),
        'tenant?': 'number.integer | null',
        'url?': 'string.url',
        'vcpus?': 'number >= 0.01 | null',
      }),
    )
    .output(VirtualMachineWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
