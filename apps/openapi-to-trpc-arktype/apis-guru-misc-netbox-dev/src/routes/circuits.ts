import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CircuitSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  NestedCableSchema,
  NestedTagSchema,
  ProviderNetworkSchema,
  ProviderSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
  WritableProviderNetworkSchema,
  WritableProviderSchema,
} from '../components'

const t = initTRPC.create()

export const circuitsRouter = t.router({
  getCircuitsCircuitTerminations: t.procedure
    .input(
      type({
        'id?': 'string',
        'term_side?': 'string',
        'port_speed?': 'string',
        'upstream_speed?': 'string',
        'xconnect_id?': 'string',
        'description?': 'string',
        'cable_end?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
        'occupied?': 'string',
        'circuit_id?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'provider_network_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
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
        'xconnect_id__empty?': 'string',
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
        'cable_end__n?': 'string',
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
        'circuit_id__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'provider_network_id__n?': 'string',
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
        results: type(CircuitTerminationSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsCircuitTerminations: t.procedure
    .input(WritableCircuitTerminationSchema)
    .output(CircuitTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsCircuitTerminations: t.procedure
    .input(WritableCircuitTerminationSchema)
    .output(CircuitTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsCircuitTerminations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCircuitsCircuitTerminations: t.procedure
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
        '_occupied?': 'boolean',
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        circuit: 'number.integer',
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
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': 'string',
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'port_speed?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        'pp_info?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'provider_network?': 'number.integer | null',
        'site?': 'number.integer | null',
        'tags?': type(NestedTagSchema).array(),
        term_side: "'A' | 'Z'",
        'upstream_speed?': type(
          'number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Upstream speed, if different from port speed'),
        'url?': 'string.url',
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
        '_occupied?': 'boolean',
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        circuit: 'number.integer',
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
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': 'string',
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'port_speed?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        'pp_info?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'provider_network?': 'number.integer | null',
        'site?': 'number.integer | null',
        'tags?': type(NestedTagSchema).array(),
        term_side: "'A' | 'Z'",
        'upstream_speed?': type(
          'number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Upstream speed, if different from port speed'),
        'url?': 'string.url',
        'xconnect_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      }),
    )
    .output(CircuitTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuitTerminationsIdPaths: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CircuitTerminationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuitTypes: t.procedure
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
        results: type(CircuitTypeSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsCircuitTypes: t.procedure
    .input(CircuitTypeSchema)
    .output(CircuitTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsCircuitTypes: t.procedure
    .input(CircuitTypeSchema)
    .output(CircuitTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsCircuitTypes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCircuitsCircuitTypes: t.procedure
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
    .output(CircuitTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuits: t.procedure
    .input(
      type({
        'id?': 'string',
        'cid?': 'string',
        'description?': 'string',
        'install_date?': 'string',
        'termination_date?': 'string',
        'commit_rate?': 'string',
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
        'provider_id?': 'string',
        'provider?': 'string',
        'provider_network_id?': 'string',
        'type_id?': 'string',
        'type?': 'string',
        'status?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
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
        'cid__empty?': 'string',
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
        'install_date__n?': 'string',
        'install_date__lte?': 'string',
        'install_date__lt?': 'string',
        'install_date__gte?': 'string',
        'install_date__gt?': 'string',
        'termination_date__n?': 'string',
        'termination_date__lte?': 'string',
        'termination_date__lt?': 'string',
        'termination_date__gte?': 'string',
        'termination_date__gt?': 'string',
        'commit_rate__n?': 'string',
        'commit_rate__lte?': 'string',
        'commit_rate__lt?': 'string',
        'commit_rate__gte?': 'string',
        'commit_rate__gt?': 'string',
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
        'provider_id__n?': 'string',
        'provider__n?': 'string',
        'provider_network_id__n?': 'string',
        'type_id__n?': 'string',
        'type__n?': 'string',
        'status__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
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
        results: type(CircuitSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsCircuits: t.procedure
    .input(WritableCircuitSchema)
    .output(CircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsCircuits: t.procedure
    .input(WritableCircuitSchema)
    .output(CircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsCircuits: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCircuitsCircuits: t.procedure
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
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'comments?': 'string',
        'commit_rate?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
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
        'install_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        provider: 'number.integer',
        'status?':
          "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
        'tags?': type(NestedTagSchema).array(),
        'tenant?': 'number.integer | null',
        'termination_a?': 'number.integer | null',
        'termination_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'termination_z?': 'number.integer | null',
        type: 'number.integer',
        'url?': 'string.url',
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
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'comments?': 'string',
        'commit_rate?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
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
        'install_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        provider: 'number.integer',
        'status?':
          "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
        'tags?': type(NestedTagSchema).array(),
        'tenant?': 'number.integer | null',
        'termination_a?': 'number.integer | null',
        'termination_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'termination_z?': 'number.integer | null',
        type: 'number.integer',
        'url?': 'string.url',
      }),
    )
    .output(CircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsProviderNetworks: t.procedure
    .input(
      type({
        'id?': 'string',
        'name?': 'string',
        'service_id?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'provider_id?': 'string',
        'provider?': 'string',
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
        'service_id__n?': 'string',
        'service_id__ic?': 'string',
        'service_id__nic?': 'string',
        'service_id__iew?': 'string',
        'service_id__niew?': 'string',
        'service_id__isw?': 'string',
        'service_id__nisw?': 'string',
        'service_id__ie?': 'string',
        'service_id__nie?': 'string',
        'service_id__empty?': 'string',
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
        'provider_id__n?': 'string',
        'provider__n?': 'string',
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
        results: type(ProviderNetworkSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsProviderNetworks: t.procedure
    .input(WritableProviderNetworkSchema)
    .output(ProviderNetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsProviderNetworks: t.procedure
    .input(WritableProviderNetworkSchema)
    .output(ProviderNetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsProviderNetworks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCircuitsProviderNetworks: t.procedure
    .input(WritableProviderNetworkSchema)
    .output(ProviderNetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsProviderNetworksId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ProviderNetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsProviderNetworksId: t.procedure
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
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        provider: 'number.integer',
        'service_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
      }),
    )
    .output(ProviderNetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsProviderNetworksId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCircuitsProviderNetworksId: t.procedure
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
        'display?': 'string',
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        provider: 'number.integer',
        'service_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'tags?': type(NestedTagSchema).array(),
        'url?': 'string.url',
      }),
    )
    .output(ProviderNetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsProviders: t.procedure
    .input(
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'account?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'asn_id?': 'string',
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
        'account__n?': 'string',
        'account__ic?': 'string',
        'account__nic?': 'string',
        'account__iew?': 'string',
        'account__niew?': 'string',
        'account__isw?': 'string',
        'account__nisw?': 'string',
        'account__ie?': 'string',
        'account__nie?': 'string',
        'account__empty?': 'string',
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
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'asn_id__n?': 'string',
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
        results: type(ProviderSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsProviders: t.procedure
    .input(WritableProviderSchema)
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsProviders: t.procedure
    .input(WritableProviderSchema)
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsProviders: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCircuitsProviders: t.procedure
    .input(WritableProviderSchema)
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
        'asns?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'circuit_count?': 'number.integer',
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
        'asns?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'circuit_count?': 'number.integer',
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
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
