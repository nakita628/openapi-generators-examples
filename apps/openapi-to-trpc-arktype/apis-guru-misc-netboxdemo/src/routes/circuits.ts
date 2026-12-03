import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CircuitSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  NestedCableSchema,
  ProviderSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
} from '../components'

const t = initTRPC.create()

export const circuitsRouter = t.router({
  getCircuitsCircuitTerminations: t.procedure
    .input(
      type({
        'term_side?': 'string',
        'port_speed?': 'string',
        'upstream_speed?': 'string',
        'xconnect_id?': 'string',
        'q?': 'string',
        'circuit_id?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'term_side__n?': 'string',
        'port_speed__n?': 'string',
        'port_speed__lte?': 'string',
        'port_speed__lt?': 'string',
        'port_speed__gte?': 'string',
        'port_speed__gt?': 'string',
        'upstream_speed__n?': 'string',
        'upstream_speed__lte?': 'string',
        'upstream_speed__lt?': 'string',
        'upstream_speed__gte?': 'string',
        'upstream_speed__gt?': 'string',
        'xconnect_id__n?': 'string',
        'xconnect_id__ic?': 'string',
        'xconnect_id__nic?': 'string',
        'xconnect_id__iew?': 'string',
        'xconnect_id__niew?': 'string',
        'xconnect_id__isw?': 'string',
        'xconnect_id__nisw?': 'string',
        'xconnect_id__ie?': 'string',
        'xconnect_id__nie?': 'string',
        'circuit_id__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(CircuitTerminationSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsCircuitTerminations: t.procedure
    .input(WritableCircuitTerminationSchema)
    .output(CircuitTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuitTerminationsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CircuitTerminationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsCircuitTerminationsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'cable?': NestedCableSchema,
        circuit: 'number.integer',
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': 'string',
        'connection_status?': 'false | true',
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        port_speed: 'number.integer >= 0 & number.integer <= 2147483647',
        'pp_info?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        site: 'number.integer',
        term_side: "'A' | 'Z'",
        'upstream_speed?': type(
          'number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Upstream speed, if different from port speed'),
        'xconnect_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      }),
    )
    .output(CircuitTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsCircuitTerminationsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCircuitsCircuitTerminationsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'cable?': NestedCableSchema,
        circuit: 'number.integer',
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': 'string',
        'connection_status?': 'false | true',
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        port_speed: 'number.integer >= 0 & number.integer <= 2147483647',
        'pp_info?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        site: 'number.integer',
        term_side: "'A' | 'Z'",
        'upstream_speed?': type(
          'number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Upstream speed, if different from port speed'),
        'xconnect_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      }),
    )
    .output(CircuitTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuitTypes: t.procedure
    .input(
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'q?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(CircuitTypeSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsCircuitTypes: t.procedure
    .input(CircuitTypeSchema)
    .output(CircuitTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuitTypesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CircuitTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsCircuitTypesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'circuit_count?': 'number.integer',
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(CircuitTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsCircuitTypesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCircuitsCircuitTypesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'circuit_count?': 'number.integer',
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(CircuitTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuits: t.procedure
    .input(
      type({
        'id?': 'string',
        'cid?': 'string',
        'install_date?': 'string',
        'commit_rate?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'provider_id?': 'string',
        'provider?': 'string',
        'type_id?': 'string',
        'type?': 'string',
        'status?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'cid__n?': 'string',
        'cid__ic?': 'string',
        'cid__nic?': 'string',
        'cid__iew?': 'string',
        'cid__niew?': 'string',
        'cid__isw?': 'string',
        'cid__nisw?': 'string',
        'cid__ie?': 'string',
        'cid__nie?': 'string',
        'install_date__n?': 'string',
        'install_date__lte?': 'string',
        'install_date__lt?': 'string',
        'install_date__gte?': 'string',
        'install_date__gt?': 'string',
        'commit_rate__n?': 'string',
        'commit_rate__lte?': 'string',
        'commit_rate__lt?': 'string',
        'commit_rate__gte?': 'string',
        'commit_rate__gt?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'provider_id__n?': 'string',
        'provider__n?': 'string',
        'type_id__n?': 'string',
        'type__n?': 'string',
        'status__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'tag__n?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(CircuitSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsCircuits: t.procedure
    .input(WritableCircuitSchema)
    .output(CircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuitsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CircuitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsCircuitsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        cid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'comments?': 'string',
        'commit_rate?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'install_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        provider: 'number.integer',
        'status?':
          "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': 'number.integer | null',
        'termination_a?': 'string',
        'termination_z?': 'string',
        type: 'number.integer',
      }),
    )
    .output(CircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsCircuitsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCircuitsCircuitsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        cid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'comments?': 'string',
        'commit_rate?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'install_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        provider: 'number.integer',
        'status?':
          "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': 'number.integer | null',
        'termination_a?': 'string',
        'termination_z?': 'string',
        type: 'number.integer',
      }),
    )
    .output(CircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsProviders: t.procedure
    .input(
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'asn?': 'string',
        'account?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'asn__n?': 'string',
        'asn__lte?': 'string',
        'asn__lt?': 'string',
        'asn__gte?': 'string',
        'asn__gt?': 'string',
        'account__n?': 'string',
        'account__ic?': 'string',
        'account__nic?': 'string',
        'account__iew?': 'string',
        'account__niew?': 'string',
        'account__isw?': 'string',
        'account__nisw?': 'string',
        'account__ie?': 'string',
        'account__nie?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'tag__n?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ProviderSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsProviders: t.procedure
    .input(ProviderSchema)
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsProvidersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsProvidersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'account?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'admin_contact?': 'string',
        'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
          '32-bit autonomous system number',
        ),
        'circuit_count?': 'number.integer',
        'comments?': 'string',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'noc_contact?': 'string',
        'portal_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsProvidersId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCircuitsProvidersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'account?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'admin_contact?': 'string',
        'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
          '32-bit autonomous system number',
        ),
        'circuit_count?': 'number.integer',
        'comments?': 'string',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'noc_contact?': 'string',
        'portal_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsProvidersIdGraphs: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
