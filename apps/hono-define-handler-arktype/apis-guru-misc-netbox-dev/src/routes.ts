import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NestedTagSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
})

export type NestedTag = typeof NestedTagSchema.infer

export const NestedTenantSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedTenant = typeof NestedTenantSchema.infer

export const ASNSchema = type({
  asn: type('number.integer >= 1 & number.integer <= 4294967295').describe(
    '32-bit autonomous system number',
  ),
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'provider_count?': 'number.integer',
  rir: 'number.integer',
  'site_count?': 'number.integer',
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
})

export type ASN = typeof ASNSchema.infer

export const NestedRIRSchema = type({
  'aggregate_count?': 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
})

export type NestedRIR = typeof NestedRIRSchema.infer

export const AggregateSchema = type({
  'comments?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'date_added?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'family?': type({ label: "'IPv4' | 'IPv6'", value: '4 | 6' }),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  prefix: 'string',
  rir: NestedRIRSchema,
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
})

export type Aggregate = typeof AggregateSchema.infer

export const NestedVRFSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'prefix_count?': 'number.integer',
    'rd?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
      ),
    )
      .or('null')
      .describe('Unique route distinguisher (as defined in RFC 4364)'),
    'url?': 'string.url',
  }),
).or('null')

export type NestedVRF = typeof NestedVRFSchema.infer

export const AvailableIPSchema = type({
  'address?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'family?': 'number.integer',
  'vrf?': NestedVRFSchema,
})

export type AvailableIP = typeof AvailableIPSchema.infer

export const AvailablePrefixSchema = type({
  'family?': 'number.integer',
  'prefix?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'vrf?': NestedVRFSchema,
})

export type AvailablePrefix = typeof AvailablePrefixSchema.infer

export const NestedVLANGroupSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
  'vlan_count?': 'number.integer',
})

export type NestedVLANGroup = typeof NestedVLANGroupSchema.infer

export const AvailableVLANSchema = type({
  'group?': NestedVLANGroupSchema,
  'vid?': 'number.integer',
})

export type AvailableVLAN = typeof AvailableVLANSchema.infer

export const GenericObjectSchema = type({
  'object?': type({}),
  object_id: 'number.integer',
  object_type: 'string',
})

export type GenericObject = typeof GenericObjectSchema.infer

export const CableSchema = type({
  'a_terminations?': type(GenericObjectSchema).array(),
  'b_terminations?': type(GenericObjectSchema).array(),
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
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
  'id?': 'number.integer',
  'label?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'length?': 'number | null',
  'length_unit?': type({
    label: "'Kilometers' | 'Meters' | 'Centimeters' | 'Miles' | 'Feet' | 'Inches'",
    value: "'km' | 'm' | 'cm' | 'mi' | 'ft' | 'in'",
  }),
  'status?': type({
    label: "'Connected' | 'Planned' | 'Decommissioning'",
    value: "'connected' | 'planned' | 'decommissioning'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'type?': type.enumerated(
    'cat3',
    'cat5',
    'cat5e',
    'cat6',
    'cat6a',
    'cat7',
    'cat7a',
    'cat8',
    'dac-active',
    'dac-passive',
    'mrj21-trunk',
    'coaxial',
    'mmf',
    'mmf-om1',
    'mmf-om2',
    'mmf-om3',
    'mmf-om4',
    'mmf-om5',
    'smf',
    'smf-os1',
    'smf-os2',
    'aoc',
    'power',
  ),
  'url?': 'string.url',
})

export type Cable = typeof CableSchema.infer

export const CableTerminationSchema = type({
  cable: 'number.integer',
  cable_end: "'A' | 'B'",
  'display?': 'string',
  'id?': 'number.integer',
  'termination?': type({}),
  termination_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  termination_type: 'string',
  'url?': 'string.url',
})

export type CableTermination = typeof CableTerminationSchema.infer

export const NestedProviderSchema = type({
  'circuit_count?': 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
})

export type NestedProvider = typeof NestedProviderSchema.infer

export const NestedProviderNetworkSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedProviderNetwork = typeof NestedProviderNetworkSchema.infer

export const NestedSiteSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedSite = typeof NestedSiteSchema.infer

export const CircuitCircuitTerminationSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'id?': 'number.integer',
  'port_speed?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  provider_network: NestedProviderNetworkSchema,
  site: NestedSiteSchema,
  'upstream_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'Upstream speed, if different from port speed',
  ),
  'url?': 'string.url',
  'xconnect_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
})

export type CircuitCircuitTermination = typeof CircuitCircuitTerminationSchema.infer

export const NestedCircuitTypeSchema = type({
  'circuit_count?': 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
})

export type NestedCircuitType = typeof NestedCircuitTypeSchema.infer

export const CircuitSchema = type({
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
  'id?': 'number.integer',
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
  provider: NestedProviderSchema,
  'status?': type({
    label:
      "'Planned' | 'Provisioning' | 'Active' | 'Offline' | 'Deprovisioning' | 'Decommissioned'",
    value:
      "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'termination_a?': CircuitCircuitTerminationSchema,
  'termination_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'termination_z?': CircuitCircuitTerminationSchema,
  type: NestedCircuitTypeSchema,
  'url?': 'string.url',
})

export type Circuit = typeof CircuitSchema.infer

export const NestedCableSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'url?': 'string.url',
})

export type NestedCable = typeof NestedCableSchema.infer

export const NestedCircuitSchema = type({
  cid: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'display?': 'string',
  'id?': 'number.integer',
  'url?': 'string.url',
})

export type NestedCircuit = typeof NestedCircuitSchema.infer

export const CircuitTerminationSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  circuit: NestedCircuitSchema,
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
  'id?': 'number.integer',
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
  'provider_network?': NestedProviderNetworkSchema,
  'site?': NestedSiteSchema,
  'tags?': type(NestedTagSchema).array(),
  term_side: "'A' | 'Z'",
  'upstream_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'Upstream speed, if different from port speed',
  ),
  'url?': 'string.url',
  'xconnect_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
})

export type CircuitTermination = typeof CircuitTerminationSchema.infer

export const CircuitTypeSchema = type({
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
  'id?': 'number.integer',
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
})

export type CircuitType = typeof CircuitTypeSchema.infer

export const NestedClusterGroupSchema = type({
  'cluster_count?': 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
})

export type NestedClusterGroup = typeof NestedClusterGroupSchema.infer

export const NestedClusterTypeSchema = type({
  'cluster_count?': 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
})

export type NestedClusterType = typeof NestedClusterTypeSchema.infer

export const ClusterSchema = type({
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
  'group?': NestedClusterGroupSchema,
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'site?': NestedSiteSchema,
  'status?': type({
    label: "'Planned' | 'Staging' | 'Active' | 'Decommissioning' | 'Offline'",
    value: "'planned' | 'staging' | 'active' | 'decommissioning' | 'offline'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  type: NestedClusterTypeSchema,
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
})

export type Cluster = typeof ClusterSchema.infer

export const ClusterGroupSchema = type({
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
  'id?': 'number.integer',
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
})

export type ClusterGroup = typeof ClusterGroupSchema.infer

export const ClusterTypeSchema = type({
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
  'id?': 'number.integer',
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
})

export type ClusterType = typeof ClusterTypeSchema.infer

export const ModuleNestedModuleBaySchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
})

export type ModuleNestedModuleBay = typeof ModuleNestedModuleBaySchema.infer

export const ComponentNestedModuleSchema = type(
  type({
    device: 'number.integer',
    'display?': 'string',
    'id?': 'number.integer',
    'module_bay?': ModuleNestedModuleBaySchema,
    'url?': 'string.url',
  }),
).or('null')

export type ComponentNestedModule = typeof ComponentNestedModuleSchema.infer

export const NestedClusterSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
    'virtualmachine_count?': 'number.integer',
  }),
).or('null')

export type NestedCluster = typeof NestedClusterSchema.infer

export const NestedManufacturerSchema = type({
  'devicetype_count?': 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
})

export type NestedManufacturer = typeof NestedManufacturerSchema.infer

export const NestedDeviceTypeSchema = type({
  'device_count?': 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'manufacturer?': NestedManufacturerSchema,
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
})

export type NestedDeviceType = typeof NestedDeviceTypeSchema.infer

export const NestedLocationSchema = type(
  type({
    '_depth?': 'number.integer',
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'rack_count?': 'number.integer',
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedLocation = typeof NestedLocationSchema.infer

export const NestedPlatformSchema = type(
  type({
    'device_count?': 'number.integer',
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
    'virtualmachine_count?': 'number.integer',
  }),
).or('null')

export type NestedPlatform = typeof NestedPlatformSchema.infer

export const NestedRegionSchema = type(
  type({
    '_depth?': 'number.integer',
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'site_count?': 'number.integer',
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedRegion = typeof NestedRegionSchema.infer

export const NestedDeviceRoleSchema = type({
  'device_count?': 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
})

export type NestedDeviceRole = typeof NestedDeviceRoleSchema.infer

export const NestedSiteGroupSchema = type(
  type({
    '_depth?': 'number.integer',
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'site_count?': 'number.integer',
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedSiteGroup = typeof NestedSiteGroupSchema.infer

export const NestedTenantGroupSchema = type({
  '_depth?': 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tenant_count?': 'number.integer',
  'url?': 'string.url',
})

export type NestedTenantGroup = typeof NestedTenantGroupSchema.infer

export const ConfigContextSchema = type({
  'cluster_groups?': type(NestedClusterGroupSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'cluster_types?': type(NestedClusterTypeSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'clusters?': type(NestedClusterSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  data: type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_types?': type(NestedDeviceTypeSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'display?': 'string',
  'id?': 'number.integer',
  'is_active?': 'boolean',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'locations?': type(NestedLocationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'platforms?': type(NestedPlatformSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'regions?': type(NestedRegionSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'roles?': type(NestedDeviceRoleSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'site_groups?': type(NestedSiteGroupSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'sites?': type(NestedSiteSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tags?': type(type('string').and(/^[-\w]+$/))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tenant_groups?': type(NestedTenantGroupSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tenants?': type(NestedTenantSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'url?': 'string.url',
  'weight?': 'number.integer >= 0 & number.integer <= 32767',
})

export type ConfigContext = typeof ConfigContextSchema.infer

export const NestedDeviceSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  ).or('null'),
  'url?': 'string.url',
})

export type NestedDevice = typeof NestedDeviceSchema.infer

export const ConsolePortSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'module?': ComponentNestedModuleSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'speed?': type(
    type({
      label:
        "'1200 bps' | '2400 bps' | '4800 bps' | '9600 bps' | '19.2 kbps' | '38.4 kbps' | '57.6 kbps' | '115.2 kbps'",
      value: '1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200',
    }),
  ).or('null'),
  'tags?': type(NestedTagSchema).array(),
  'type?': type({
    label:
      "'DE-9' | 'DB-25' | 'RJ-11' | 'RJ-12' | 'RJ-45' | 'Mini-DIN 8' | 'USB Type A' | 'USB Type B' | 'USB Type C' | 'USB Mini A' | 'USB Mini B' | 'USB Micro A' | 'USB Micro B' | 'USB Micro AB' | 'Other'",
    value:
      "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
  }),
  'url?': 'string.url',
})

export type ConsolePort = typeof ConsolePortSchema.infer

export const NestedModuleTypeSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    'manufacturer?': NestedManufacturerSchema,
    model: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedModuleType = typeof NestedModuleTypeSchema.infer

export const ConsolePortTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': NestedDeviceTypeSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'module_type?': NestedModuleTypeSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'type?': type({
    label:
      "'DE-9' | 'DB-25' | 'RJ-11' | 'RJ-12' | 'RJ-45' | 'Mini-DIN 8' | 'USB Type A' | 'USB Type B' | 'USB Type C' | 'USB Mini A' | 'USB Mini B' | 'USB Micro A' | 'USB Micro B' | 'USB Micro AB' | 'Other'",
    value:
      "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
  }),
  'url?': 'string.url',
})

export type ConsolePortTemplate = typeof ConsolePortTemplateSchema.infer

export const ConsoleServerPortSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'module?': ComponentNestedModuleSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'speed?': type(
    type({
      label:
        "'1200 bps' | '2400 bps' | '4800 bps' | '9600 bps' | '19.2 kbps' | '38.4 kbps' | '57.6 kbps' | '115.2 kbps'",
      value: '1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200',
    }),
  ).or('null'),
  'tags?': type(NestedTagSchema).array(),
  'type?': type({
    label:
      "'DE-9' | 'DB-25' | 'RJ-11' | 'RJ-12' | 'RJ-45' | 'Mini-DIN 8' | 'USB Type A' | 'USB Type B' | 'USB Type C' | 'USB Mini A' | 'USB Mini B' | 'USB Micro A' | 'USB Micro B' | 'USB Micro AB' | 'Other'",
    value:
      "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
  }),
  'url?': 'string.url',
})

export type ConsoleServerPort = typeof ConsoleServerPortSchema.infer

export const ConsoleServerPortTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': NestedDeviceTypeSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'module_type?': NestedModuleTypeSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'type?': type({
    label:
      "'DE-9' | 'DB-25' | 'RJ-11' | 'RJ-12' | 'RJ-45' | 'Mini-DIN 8' | 'USB Type A' | 'USB Type B' | 'USB Type C' | 'USB Mini A' | 'USB Mini B' | 'USB Micro A' | 'USB Micro B' | 'USB Micro AB' | 'Other'",
    value:
      "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
  }),
  'url?': 'string.url',
})

export type ConsoleServerPortTemplate = typeof ConsoleServerPortTemplateSchema.infer

export const NestedContactGroupSchema = type(
  type({
    '_depth?': 'number.integer',
    'contact_count?': 'number.integer',
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedContactGroup = typeof NestedContactGroupSchema.infer

export const ContactSchema = type({
  'address?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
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
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'group?': NestedContactGroupSchema,
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'link?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'tags?': type(NestedTagSchema).array(),
  'title?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'url?': 'string.url',
})

export type Contact = typeof ContactSchema.infer

export const NestedContactSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
})

export type NestedContact = typeof NestedContactSchema.infer

export const NestedContactRoleSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedContactRole = typeof NestedContactRoleSchema.infer

export const ContactAssignmentSchema = type({
  contact: NestedContactSchema,
  content_type: 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'object?': type({}),
  object_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  'priority?': type({
    label: "'Primary' | 'Secondary' | 'Tertiary' | 'Inactive'",
    value: "'primary' | 'secondary' | 'tertiary' | 'inactive'",
  }),
  'role?': NestedContactRoleSchema,
  'url?': 'string.url',
})

export type ContactAssignment = typeof ContactAssignmentSchema.infer

export const ContactGroupSchema = type({
  '_depth?': 'number.integer',
  'contact_count?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': NestedContactGroupSchema,
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type ContactGroup = typeof ContactGroupSchema.infer

export const ContactRoleSchema = type({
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
  'id?': 'number.integer',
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
})

export type ContactRole = typeof ContactRoleSchema.infer

export const ContentTypeSchema = type({
  app_label: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'display?': 'string',
  'id?': 'number.integer',
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
})

export type ContentType = typeof ContentTypeSchema.infer

export const CustomFieldSchema = type({
  'choices?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    ).array(),
  )
    .or('null')
    .describe('Comma-separated list of available choices (for selection fields)'),
  content_types: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'data_type?': 'string',
  'default?': type(type({}))
    .or('null')
    .describe(
      'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
    ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'filter_logic?': type({
    label: "'Disabled' | 'Loose' | 'Exact'",
    value: "'disabled' | 'loose' | 'exact'",
  }),
  'group_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Custom fields within the same group will be displayed together'),
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      "Name of the field as displayed to users (if not provided, the field's name will be used)",
    ),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .and(/^[a-z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Internal field name'),
  'object_type?': 'string',
  'required?': type('boolean').describe(
    'If true, this field is required when creating new objects or editing an existing object.',
  ),
  'search_weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
    'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
  ),
  type: type({
    label:
      "'Text' | 'Text (long)' | 'Integer' | 'Decimal' | 'Boolean (true/false)' | 'Date' | 'URL' | 'JSON' | 'Selection' | 'Multiple selection' | 'Object' | 'Multiple objects'",
    value:
      "'text' | 'longtext' | 'integer' | 'decimal' | 'boolean' | 'date' | 'url' | 'json' | 'select' | 'multiselect' | 'object' | 'multiobject'",
  }),
  'ui_visibility?': type({
    label: "'Read/Write' | 'Read-only' | 'Hidden'",
    value: "'read-write' | 'read-only' | 'hidden'",
  }),
  'url?': 'string.url',
  'validation_maximum?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Maximum allowed value (for numeric fields)'),
  'validation_minimum?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Minimum allowed value (for numeric fields)'),
  'validation_regex?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
    ),
  'weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
    'Fields with higher weights appear lower in a form.',
  ),
})

export type CustomField = typeof CustomFieldSchema.infer

export const CustomLinkSchema = type({
  'button_class?': type(
    "'outline-dark' | 'blue' | 'indigo' | 'purple' | 'pink' | 'red' | 'orange' | 'yellow' | 'green' | 'teal' | 'cyan' | 'gray' | 'black' | 'white' | 'ghost-dark'",
  ).describe('The class of the first link in a group will be used for the dropdown button'),
  content_types: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display?': 'string',
  'enabled?': 'boolean',
  'group_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Links with the same group will appear as a dropdown menu'),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  link_text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Jinja2 template code for link text'),
  link_url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Jinja2 template code for link URL'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'new_window?': type('boolean').describe('Force link to open in a new window'),
  'url?': 'string.url',
  'weight?': 'number.integer >= 0 & number.integer <= 32767',
})

export type CustomLink = typeof CustomLinkSchema.infer

export const NestedIPAddressSchema = type({
  address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'display?': 'string',
  'family?': 'number.integer',
  'id?': 'number.integer',
  'url?': 'string.url',
})

export type NestedIPAddress = typeof NestedIPAddressSchema.infer

export const NestedRackSchema = type(
  type({
    'device_count?': 'number.integer',
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedRack = typeof NestedRackSchema.infer

export const NestedVirtualChassisSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    master: NestedDeviceSchema,
    'member_count?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedVirtualChassis = typeof NestedVirtualChassisSchema.infer

export const DeviceSchema = type({
  'airflow?': type({
    label:
      "'Front to rear' | 'Rear to front' | 'Left to right' | 'Right to left' | 'Side to rear' | 'Passive' | 'Mixed'",
    value:
      "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
  }),
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this device'),
  'cluster?': NestedClusterSchema,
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
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  'display?': 'string',
  'face?': type({ label: "'Front' | 'Rear'", value: "'front' | 'rear'" }),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'local_context_data?': type(type({})).or('null'),
  'location?': NestedLocationSchema,
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  ).or('null'),
  'parent_device?': NestedDeviceSchema,
  'platform?': NestedPlatformSchema,
  'position?': 'number >= 0.5 | null',
  'primary_ip?': NestedIPAddressSchema,
  'primary_ip4?': NestedIPAddressSchema,
  'primary_ip6?': NestedIPAddressSchema,
  'rack?': NestedRackSchema,
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  site: NestedSiteSchema,
  'status?': type({
    label:
      "'Offline' | 'Active' | 'Planned' | 'Staged' | 'Failed' | 'Inventory' | 'Decommissioning'",
    value:
      "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'inventory' | 'decommissioning'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
  'vc_position?': 'number.integer >= 0 & number.integer <= 255 | null',
  'vc_priority?': 'number.integer >= 0 & number.integer <= 255 | null',
  'virtual_chassis?': NestedVirtualChassisSchema,
})

export type Device = typeof DeviceSchema.infer

export const DeviceBaySchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'installed_device?': NestedDeviceSchema,
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type DeviceBay = typeof DeviceBaySchema.infer

export const DeviceBayTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device_type: NestedDeviceTypeSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'url?': 'string.url',
})

export type DeviceBayTemplate = typeof DeviceBayTemplateSchema.infer

export const DeviceNAPALMSchema = type({ method: type({}) })

export type DeviceNAPALM = typeof DeviceNAPALMSchema.infer

export const DeviceRoleSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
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
  'id?': 'number.integer',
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
  'virtualmachine_count?': 'number.integer',
  'vm_role?': type('boolean').describe('Virtual machines may be assigned to this role'),
})

export type DeviceRole = typeof DeviceRoleSchema.infer

export const DeviceTypeSchema = type({
  'airflow?': type({
    label:
      "'Front to rear' | 'Rear to front' | 'Left to right' | 'Right to left' | 'Side to rear' | 'Passive' | 'Mixed'",
    value:
      "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
  }),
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
  'front_image?': 'string.url',
  'id?': 'number.integer',
  'is_full_depth?': type('boolean').describe('Device consumes both front and rear rack faces'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  manufacturer: NestedManufacturerSchema,
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'part_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Discrete part number (optional)'),
  'rear_image?': 'string.url',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'subdevice_role?': type({ label: "'Parent' | 'Child'", value: "'parent' | 'child'" }),
  'tags?': type(NestedTagSchema).array(),
  'u_height?': 'number >= 0',
  'url?': 'string.url',
  'weight?': 'number | null',
  'weight_unit?': type({
    label: "'Kilograms' | 'Grams' | 'Pounds' | 'Ounces'",
    value: "'kg' | 'g' | 'lb' | 'oz'",
  }),
})

export type DeviceType = typeof DeviceTypeSchema.infer

export const DeviceWithConfigContextSchema = type({
  'airflow?': type({
    label:
      "'Front to rear' | 'Rear to front' | 'Left to right' | 'Right to left' | 'Side to rear' | 'Passive' | 'Mixed'",
    value:
      "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
  }),
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this device'),
  'cluster?': NestedClusterSchema,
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
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  'display?': 'string',
  'face?': type({ label: "'Front' | 'Rear'", value: "'front' | 'rear'" }),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'local_context_data?': type(type({})).or('null'),
  'location?': NestedLocationSchema,
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  ).or('null'),
  'parent_device?': NestedDeviceSchema,
  'platform?': NestedPlatformSchema,
  'position?': 'number >= 0.5 | null',
  'primary_ip?': NestedIPAddressSchema,
  'primary_ip4?': NestedIPAddressSchema,
  'primary_ip6?': NestedIPAddressSchema,
  'rack?': NestedRackSchema,
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  site: NestedSiteSchema,
  'status?': type({
    label:
      "'Offline' | 'Active' | 'Planned' | 'Staged' | 'Failed' | 'Inventory' | 'Decommissioning'",
    value:
      "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'inventory' | 'decommissioning'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
  'vc_position?': 'number.integer >= 0 & number.integer <= 255 | null',
  'vc_priority?': 'number.integer >= 0 & number.integer <= 255 | null',
  'virtual_chassis?': NestedVirtualChassisSchema,
})

export type DeviceWithConfigContext = typeof DeviceWithConfigContextSchema.infer

export const ExportTemplateSchema = type({
  'as_attachment?': type('boolean').describe('Download file as attachment'),
  content_types: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'file_extension?': type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('Extension to append to the rendered filename'),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'mime_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Defaults to <code>text/plain</code>'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  template_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    ),
  'url?': 'string.url',
})

export type ExportTemplate = typeof ExportTemplateSchema.infer

export const FHRPGroupSchema = type({
  'auth_key?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'auth_type?': "'plaintext' | 'md5'",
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
  group_id: 'number.integer >= 0 & number.integer <= 32767',
  'id?': 'number.integer',
  'ip_addresses?': type(NestedIPAddressSchema).array(),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  protocol: "'vrrp2' | 'vrrp3' | 'carp' | 'clusterxl' | 'hsrp' | 'glbp' | 'other'",
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type FHRPGroup = typeof FHRPGroupSchema.infer

export const NestedFHRPGroupSchema = type({
  'display?': 'string',
  group_id: 'number.integer >= 0 & number.integer <= 32767',
  'id?': 'number.integer',
  protocol: "'vrrp2' | 'vrrp3' | 'carp' | 'clusterxl' | 'hsrp' | 'glbp' | 'other'",
  'url?': 'string.url',
})

export type NestedFHRPGroup = typeof NestedFHRPGroupSchema.infer

export const FHRPGroupAssignmentSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display?': 'string',
  group: NestedFHRPGroupSchema,
  'id?': 'number.integer',
  'interface?': type({}),
  interface_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  interface_type: 'string',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  priority: 'number.integer >= 0 & number.integer <= 255',
  'url?': 'string.url',
})

export type FHRPGroupAssignment = typeof FHRPGroupAssignmentSchema.infer

export const FrontPortRearPortSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
})

export type FrontPortRearPort = typeof FrontPortRearPortSchema.infer

export const FrontPortSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'module?': ComponentNestedModuleSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  rear_port: FrontPortRearPortSchema,
  'rear_port_position?': 'number.integer >= 1 & number.integer <= 1024',
  'tags?': type(NestedTagSchema).array(),
  type: type({
    label: type.enumerated(
      '8P8C',
      '8P6C',
      '8P4C',
      '8P2C',
      '6P6C',
      '6P4C',
      '6P2C',
      '4P4C',
      '4P2C',
      'GG45',
      'TERA 4P',
      'TERA 2P',
      'TERA 1P',
      '110 Punch',
      'BNC',
      'F Connector',
      'N Connector',
      'MRJ21',
      'FC',
      'LC',
      'LC/PC',
      'LC/UPC',
      'LC/APC',
      'LSH',
      'LSH/PC',
      'LSH/UPC',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/PC',
      'SC/UPC',
      'SC/APC',
      'ST',
      'CS',
      'SN',
      'SMA 905',
      'SMA 906',
      'URM-P2',
      'URM-P4',
      'URM-P8',
      'Splice',
      'Other',
    ),
    value: type.enumerated(
      '8p8c',
      '8p6c',
      '8p4c',
      '8p2c',
      '6p6c',
      '6p4c',
      '6p2c',
      '4p4c',
      '4p2c',
      'gg45',
      'tera-4p',
      'tera-2p',
      'tera-1p',
      '110-punch',
      'bnc',
      'f',
      'n',
      'mrj21',
      'fc',
      'lc',
      'lc-pc',
      'lc-upc',
      'lc-apc',
      'lsh',
      'lsh-pc',
      'lsh-upc',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-pc',
      'sc-upc',
      'sc-apc',
      'st',
      'cs',
      'sn',
      'sma-905',
      'sma-906',
      'urm-p2',
      'urm-p4',
      'urm-p8',
      'splice',
      'other',
    ),
  }),
  'url?': 'string.url',
})

export type FrontPort = typeof FrontPortSchema.infer

export const NestedRearPortTemplateSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'url?': 'string.url',
})

export type NestedRearPortTemplate = typeof NestedRearPortTemplateSchema.infer

export const FrontPortTemplateSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': NestedDeviceTypeSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'module_type?': NestedModuleTypeSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  rear_port: NestedRearPortTemplateSchema,
  'rear_port_position?': 'number.integer >= 1 & number.integer <= 1024',
  type: type({
    label: type.enumerated(
      '8P8C',
      '8P6C',
      '8P4C',
      '8P2C',
      '6P6C',
      '6P4C',
      '6P2C',
      '4P4C',
      '4P2C',
      'GG45',
      'TERA 4P',
      'TERA 2P',
      'TERA 1P',
      '110 Punch',
      'BNC',
      'F Connector',
      'N Connector',
      'MRJ21',
      'FC',
      'LC',
      'LC/PC',
      'LC/UPC',
      'LC/APC',
      'LSH',
      'LSH/PC',
      'LSH/UPC',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/PC',
      'SC/UPC',
      'SC/APC',
      'ST',
      'CS',
      'SN',
      'SMA 905',
      'SMA 906',
      'URM-P2',
      'URM-P4',
      'URM-P8',
      'Splice',
      'Other',
    ),
    value: type.enumerated(
      '8p8c',
      '8p6c',
      '8p4c',
      '8p2c',
      '6p6c',
      '6p4c',
      '6p2c',
      '4p4c',
      '4p2c',
      'gg45',
      'tera-4p',
      'tera-2p',
      'tera-1p',
      '110-punch',
      'bnc',
      'f',
      'n',
      'mrj21',
      'fc',
      'lc',
      'lc-pc',
      'lc-upc',
      'lc-apc',
      'lsh',
      'lsh-pc',
      'lsh-upc',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-pc',
      'sc-upc',
      'sc-apc',
      'st',
      'cs',
      'sn',
      'sma-905',
      'sma-906',
      'urm-p2',
      'urm-p4',
      'urm-p8',
      'splice',
      'other',
    ),
  }),
  'url?': 'string.url',
})

export type FrontPortTemplate = typeof FrontPortTemplateSchema.infer

export const GroupSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'url?': 'string.url',
  'user_count?': 'number.integer',
})

export type Group = typeof GroupSchema.infer

export const IPAddressSchema = type({
  address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'assigned_object?': type({}),
  'assigned_object_id?': 'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
  'assigned_object_type?': 'string | null',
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
  'dns_name?': type('string')
    .and(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Hostname or FQDN (not case-sensitive)'),
  'family?': type({ label: "'IPv4' | 'IPv6'", value: '4 | 6' }),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'nat_inside?': NestedIPAddressSchema,
  'nat_outside?': type(NestedIPAddressSchema).array(),
  'role?': type({
    label: "'Loopback' | 'Secondary' | 'Anycast' | 'VIP' | 'VRRP' | 'HSRP' | 'GLBP' | 'CARP'",
    value: "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
  }),
  'status?': type({
    label: "'Active' | 'Reserved' | 'Deprecated' | 'DHCP' | 'SLAAC'",
    value: "'active' | 'reserved' | 'deprecated' | 'dhcp' | 'slaac'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
  'vrf?': NestedVRFSchema,
})

export type IPAddress = typeof IPAddressSchema.infer

export const IPNetworkSchema = type({})

export type IPNetwork = typeof IPNetworkSchema.infer

export const NestedRoleSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'prefix_count?': 'number.integer',
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
    'vlan_count?': 'number.integer',
  }),
).or('null')

export type NestedRole = typeof NestedRoleSchema.infer

export const IPRangeSchema = type({
  'children?': 'number.integer',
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
  end_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'family?': type({ label: "'IPv4' | 'IPv6'", value: '4 | 6' }),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'role?': NestedRoleSchema,
  'size?': 'number.integer',
  start_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'status?': type({
    label: "'Active' | 'Reserved' | 'Deprecated'",
    value: "'active' | 'reserved' | 'deprecated'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
  'vrf?': NestedVRFSchema,
})

export type IPRange = typeof IPRangeSchema.infer

export const ImageAttachmentSchema = type({
  content_type: 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display?': 'string',
  'id?': 'number.integer',
  'image?': 'string.url',
  image_height: 'number.integer >= 0 & number.integer <= 32767',
  image_width: 'number.integer >= 0 & number.integer <= 32767',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  object_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  'parent?': type({}),
  'url?': 'string.url',
})

export type ImageAttachment = typeof ImageAttachmentSchema.infer

export const NestedInterfaceSchema = type(
  type({
    '_occupied?': 'boolean',
    'cable?': 'number.integer | null',
    'device?': NestedDeviceSchema,
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedInterface = typeof NestedInterfaceSchema.infer

export const NestedL2VPNSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  'identifier?':
    'number.integer >= -9223372036854776000 & number.integer <= 9223372036854776000 | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  type: "'vpws' | 'vpls' | 'vxlan' | 'vxlan-evpn' | 'mpls-evpn' | 'pbb-evpn' | 'epl' | 'evpl' | 'ep-lan' | 'evp-lan' | 'ep-tree' | 'evp-tree'",
  'url?': 'string.url',
})

export type NestedL2VPN = typeof NestedL2VPNSchema.infer

export const NestedL2VPNTerminationSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  l2vpn: NestedL2VPNSchema,
  'url?': 'string.url',
})

export type NestedL2VPNTermination = typeof NestedL2VPNTerminationSchema.infer

export const NestedVLANSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    'url?': 'string.url',
    vid: 'number.integer >= 1 & number.integer <= 4094',
  }),
).or('null')

export type NestedVLAN = typeof NestedVLANSchema.infer

export const NestedVirtualDeviceContextSchema = type({
  device: NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'identifier?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'Numeric identifier unique to the parent device',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
})

export type NestedVirtualDeviceContext = typeof NestedVirtualDeviceContextSchema.infer

export const NestedWirelessLANSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  ssid: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  'url?': 'string.url',
})

export type NestedWirelessLAN = typeof NestedWirelessLANSchema.infer

export const NestedWirelessLinkSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  'ssid?': type('string').narrow(
    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
  ),
  'url?': 'string.url',
})

export type NestedWirelessLink = typeof NestedWirelessLinkSchema.infer

export const InterfaceSchema = type({
  '_occupied?': 'boolean',
  'bridge?': NestedInterfaceSchema,
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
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
  device: NestedDeviceSchema,
  'display?': 'string',
  'duplex?': type({ label: "'Half' | 'Full' | 'Auto'", value: "'half' | 'full' | 'auto'" }),
  'enabled?': 'boolean',
  'id?': 'number.integer',
  'l2vpn_termination?': NestedL2VPNTerminationSchema,
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'lag?': NestedInterfaceSchema,
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'link_peers?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the link termination model.\n'),
  'link_peers_type?': 'string',
  'mac_address?': 'string | null',
  'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
  'mgmt_only?': type('boolean').describe('This interface is used only for out-of-band management'),
  'mode?': type({
    label: "'Access' | 'Tagged' | 'Tagged (All)'",
    value: "'access' | 'tagged' | 'tagged-all'",
  }),
  'module?': ComponentNestedModuleSchema,
  'mtu?': 'number.integer >= 1 & number.integer <= 65536 | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'parent?': NestedInterfaceSchema,
  'poe_mode?': type({ label: "'PD' | 'PSE'", value: "'pd' | 'pse'" }),
  'poe_type?': type({
    label:
      "'802.3af (Type 1)' | '802.3at (Type 2)' | '802.3az (Type 2)' | '802.3bt (Type 3)' | '802.3bt (Type 4)' | 'Passive 24V (2-pair)' | 'Passive 24V (4-pair)' | 'Passive 48V (2-pair)' | 'Passive 48V (4-pair)'",
    value:
      "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
  }),
  'rf_channel?': type({
    label: type.enumerated(
      '1 (2412 MHz)',
      '2 (2417 MHz)',
      '3 (2422 MHz)',
      '4 (2427 MHz)',
      '5 (2432 MHz)',
      '6 (2437 MHz)',
      '7 (2442 MHz)',
      '8 (2447 MHz)',
      '9 (2452 MHz)',
      '10 (2457 MHz)',
      '11 (2462 MHz)',
      '12 (2467 MHz)',
      '13 (2472 MHz)',
      '32 (5160/20 MHz)',
      '34 (5170/40 MHz)',
      '36 (5180/20 MHz)',
      '38 (5190/40 MHz)',
      '40 (5200/20 MHz)',
      '42 (5210/80 MHz)',
      '44 (5220/20 MHz)',
      '46 (5230/40 MHz)',
      '48 (5240/20 MHz)',
      '50 (5250/160 MHz)',
      '52 (5260/20 MHz)',
      '54 (5270/40 MHz)',
      '56 (5280/20 MHz)',
      '58 (5290/80 MHz)',
      '60 (5300/20 MHz)',
      '62 (5310/40 MHz)',
      '64 (5320/20 MHz)',
      '100 (5500/20 MHz)',
      '102 (5510/40 MHz)',
      '104 (5520/20 MHz)',
      '106 (5530/80 MHz)',
      '108 (5540/20 MHz)',
      '110 (5550/40 MHz)',
      '112 (5560/20 MHz)',
      '114 (5570/160 MHz)',
      '116 (5580/20 MHz)',
      '118 (5590/40 MHz)',
      '120 (5600/20 MHz)',
      '122 (5610/80 MHz)',
      '124 (5620/20 MHz)',
      '126 (5630/40 MHz)',
      '128 (5640/20 MHz)',
      '132 (5660/20 MHz)',
      '134 (5670/40 MHz)',
      '136 (5680/20 MHz)',
      '138 (5690/80 MHz)',
      '140 (5700/20 MHz)',
      '142 (5710/40 MHz)',
      '144 (5720/20 MHz)',
      '149 (5745/20 MHz)',
      '151 (5755/40 MHz)',
      '153 (5765/20 MHz)',
      '155 (5775/80 MHz)',
      '157 (5785/20 MHz)',
      '159 (5795/40 MHz)',
      '161 (5805/20 MHz)',
      '163 (5815/160 MHz)',
      '165 (5825/20 MHz)',
      '167 (5835/40 MHz)',
      '169 (5845/20 MHz)',
      '171 (5855/80 MHz)',
      '173 (5865/20 MHz)',
      '175 (5875/40 MHz)',
      '177 (5885/20 MHz)',
      '1 (5955/20 MHz)',
      '3 (5965/40 MHz)',
      '5 (5975/20 MHz)',
      '7 (5985/80 MHz)',
      '9 (5995/20 MHz)',
      '11 (6005/40 MHz)',
      '13 (6015/20 MHz)',
      '15 (6025/160 MHz)',
      '17 (6035/20 MHz)',
      '19 (6045/40 MHz)',
      '21 (6055/20 MHz)',
      '23 (6065/80 MHz)',
      '25 (6075/20 MHz)',
      '27 (6085/40 MHz)',
      '29 (6095/20 MHz)',
      '31 (6105/320 MHz)',
      '33 (6115/20 MHz)',
      '35 (6125/40 MHz)',
      '37 (6135/20 MHz)',
      '39 (6145/80 MHz)',
      '41 (6155/20 MHz)',
      '43 (6165/40 MHz)',
      '45 (6175/20 MHz)',
      '47 (6185/160 MHz)',
      '49 (6195/20 MHz)',
      '51 (6205/40 MHz)',
      '53 (6215/20 MHz)',
      '55 (6225/80 MHz)',
      '57 (6235/20 MHz)',
      '59 (6245/40 MHz)',
      '61 (6255/20 MHz)',
      '65 (6275/20 MHz)',
      '67 (6285/40 MHz)',
      '69 (6295/20 MHz)',
      '71 (6305/80 MHz)',
      '73 (6315/20 MHz)',
      '75 (6325/40 MHz)',
      '77 (6335/20 MHz)',
      '79 (6345/160 MHz)',
      '81 (6355/20 MHz)',
      '83 (6365/40 MHz)',
      '85 (6375/20 MHz)',
      '87 (6385/80 MHz)',
      '89 (6395/20 MHz)',
      '91 (6405/40 MHz)',
      '93 (6415/20 MHz)',
      '95 (6425/320 MHz)',
      '97 (6435/20 MHz)',
      '99 (6445/40 MHz)',
      '101 (6455/20 MHz)',
      '103 (6465/80 MHz)',
      '105 (6475/20 MHz)',
      '107 (6485/40 MHz)',
      '109 (6495/20 MHz)',
      '111 (6505/160 MHz)',
      '113 (6515/20 MHz)',
      '115 (6525/40 MHz)',
      '117 (6535/20 MHz)',
      '119 (6545/80 MHz)',
      '121 (6555/20 MHz)',
      '123 (6565/40 MHz)',
      '125 (6575/20 MHz)',
      '129 (6595/20 MHz)',
      '131 (6605/40 MHz)',
      '133 (6615/20 MHz)',
      '135 (6625/80 MHz)',
      '137 (6635/20 MHz)',
      '139 (6645/40 MHz)',
      '141 (6655/20 MHz)',
      '143 (6665/160 MHz)',
      '145 (6675/20 MHz)',
      '147 (6685/40 MHz)',
      '149 (6695/20 MHz)',
      '151 (6705/80 MHz)',
      '153 (6715/20 MHz)',
      '155 (6725/40 MHz)',
      '157 (6735/20 MHz)',
      '159 (6745/320 MHz)',
      '161 (6755/20 MHz)',
      '163 (6765/40 MHz)',
      '165 (6775/20 MHz)',
      '167 (6785/80 MHz)',
      '169 (6795/20 MHz)',
      '171 (6805/40 MHz)',
      '173 (6815/20 MHz)',
      '175 (6825/160 MHz)',
      '177 (6835/20 MHz)',
      '179 (6845/40 MHz)',
      '181 (6855/20 MHz)',
      '183 (6865/80 MHz)',
      '185 (6875/20 MHz)',
      '187 (6885/40 MHz)',
      '189 (6895/20 MHz)',
      '193 (6915/20 MHz)',
      '195 (6925/40 MHz)',
      '197 (6935/20 MHz)',
      '199 (6945/80 MHz)',
      '201 (6955/20 MHz)',
      '203 (6965/40 MHz)',
      '205 (6975/20 MHz)',
      '207 (6985/160 MHz)',
      '209 (6995/20 MHz)',
      '211 (7005/40 MHz)',
      '213 (7015/20 MHz)',
      '215 (7025/80 MHz)',
      '217 (7035/20 MHz)',
      '219 (7045/40 MHz)',
      '221 (7055/20 MHz)',
      '225 (7075/20 MHz)',
      '227 (7085/40 MHz)',
      '229 (7095/20 MHz)',
      '233 (7115/20 MHz)',
      '1 (58.32/2.16 GHz)',
      '2 (60.48/2.16 GHz)',
      '3 (62.64/2.16 GHz)',
      '4 (64.80/2.16 GHz)',
      '5 (66.96/2.16 GHz)',
      '6 (69.12/2.16 GHz)',
      '9 (59.40/4.32 GHz)',
      '10 (61.56/4.32 GHz)',
      '11 (63.72/4.32 GHz)',
      '12 (65.88/4.32 GHz)',
      '13 (68.04/4.32 GHz)',
      '17 (60.48/6.48 GHz)',
      '18 (62.64/6.48 GHz)',
      '19 (64.80/6.48 GHz)',
      '20 (66.96/6.48 GHz)',
      '25 (61.56/8.64 GHz)',
      '26 (63.72/8.64 GHz)',
      '27 (65.88/8.64 GHz)',
    ),
    value: type.enumerated(
      '2.4g-1-2412-22',
      '2.4g-2-2417-22',
      '2.4g-3-2422-22',
      '2.4g-4-2427-22',
      '2.4g-5-2432-22',
      '2.4g-6-2437-22',
      '2.4g-7-2442-22',
      '2.4g-8-2447-22',
      '2.4g-9-2452-22',
      '2.4g-10-2457-22',
      '2.4g-11-2462-22',
      '2.4g-12-2467-22',
      '2.4g-13-2472-22',
      '5g-32-5160-20',
      '5g-34-5170-40',
      '5g-36-5180-20',
      '5g-38-5190-40',
      '5g-40-5200-20',
      '5g-42-5210-80',
      '5g-44-5220-20',
      '5g-46-5230-40',
      '5g-48-5240-20',
      '5g-50-5250-160',
      '5g-52-5260-20',
      '5g-54-5270-40',
      '5g-56-5280-20',
      '5g-58-5290-80',
      '5g-60-5300-20',
      '5g-62-5310-40',
      '5g-64-5320-20',
      '5g-100-5500-20',
      '5g-102-5510-40',
      '5g-104-5520-20',
      '5g-106-5530-80',
      '5g-108-5540-20',
      '5g-110-5550-40',
      '5g-112-5560-20',
      '5g-114-5570-160',
      '5g-116-5580-20',
      '5g-118-5590-40',
      '5g-120-5600-20',
      '5g-122-5610-80',
      '5g-124-5620-20',
      '5g-126-5630-40',
      '5g-128-5640-20',
      '5g-132-5660-20',
      '5g-134-5670-40',
      '5g-136-5680-20',
      '5g-138-5690-80',
      '5g-140-5700-20',
      '5g-142-5710-40',
      '5g-144-5720-20',
      '5g-149-5745-20',
      '5g-151-5755-40',
      '5g-153-5765-20',
      '5g-155-5775-80',
      '5g-157-5785-20',
      '5g-159-5795-40',
      '5g-161-5805-20',
      '5g-163-5815-160',
      '5g-165-5825-20',
      '5g-167-5835-40',
      '5g-169-5845-20',
      '5g-171-5855-80',
      '5g-173-5865-20',
      '5g-175-5875-40',
      '5g-177-5885-20',
      '6g-1-5955-20',
      '6g-3-5965-40',
      '6g-5-5975-20',
      '6g-7-5985-80',
      '6g-9-5995-20',
      '6g-11-6005-40',
      '6g-13-6015-20',
      '6g-15-6025-160',
      '6g-17-6035-20',
      '6g-19-6045-40',
      '6g-21-6055-20',
      '6g-23-6065-80',
      '6g-25-6075-20',
      '6g-27-6085-40',
      '6g-29-6095-20',
      '6g-31-6105-320',
      '6g-33-6115-20',
      '6g-35-6125-40',
      '6g-37-6135-20',
      '6g-39-6145-80',
      '6g-41-6155-20',
      '6g-43-6165-40',
      '6g-45-6175-20',
      '6g-47-6185-160',
      '6g-49-6195-20',
      '6g-51-6205-40',
      '6g-53-6215-20',
      '6g-55-6225-80',
      '6g-57-6235-20',
      '6g-59-6245-40',
      '6g-61-6255-20',
      '6g-65-6275-20',
      '6g-67-6285-40',
      '6g-69-6295-20',
      '6g-71-6305-80',
      '6g-73-6315-20',
      '6g-75-6325-40',
      '6g-77-6335-20',
      '6g-79-6345-160',
      '6g-81-6355-20',
      '6g-83-6365-40',
      '6g-85-6375-20',
      '6g-87-6385-80',
      '6g-89-6395-20',
      '6g-91-6405-40',
      '6g-93-6415-20',
      '6g-95-6425-320',
      '6g-97-6435-20',
      '6g-99-6445-40',
      '6g-101-6455-20',
      '6g-103-6465-80',
      '6g-105-6475-20',
      '6g-107-6485-40',
      '6g-109-6495-20',
      '6g-111-6505-160',
      '6g-113-6515-20',
      '6g-115-6525-40',
      '6g-117-6535-20',
      '6g-119-6545-80',
      '6g-121-6555-20',
      '6g-123-6565-40',
      '6g-125-6575-20',
      '6g-129-6595-20',
      '6g-131-6605-40',
      '6g-133-6615-20',
      '6g-135-6625-80',
      '6g-137-6635-20',
      '6g-139-6645-40',
      '6g-141-6655-20',
      '6g-143-6665-160',
      '6g-145-6675-20',
      '6g-147-6685-40',
      '6g-149-6695-20',
      '6g-151-6705-80',
      '6g-153-6715-20',
      '6g-155-6725-40',
      '6g-157-6735-20',
      '6g-159-6745-320',
      '6g-161-6755-20',
      '6g-163-6765-40',
      '6g-165-6775-20',
      '6g-167-6785-80',
      '6g-169-6795-20',
      '6g-171-6805-40',
      '6g-173-6815-20',
      '6g-175-6825-160',
      '6g-177-6835-20',
      '6g-179-6845-40',
      '6g-181-6855-20',
      '6g-183-6865-80',
      '6g-185-6875-20',
      '6g-187-6885-40',
      '6g-189-6895-20',
      '6g-193-6915-20',
      '6g-195-6925-40',
      '6g-197-6935-20',
      '6g-199-6945-80',
      '6g-201-6955-20',
      '6g-203-6965-40',
      '6g-205-6975-20',
      '6g-207-6985-160',
      '6g-209-6995-20',
      '6g-211-7005-40',
      '6g-213-7015-20',
      '6g-215-7025-80',
      '6g-217-7035-20',
      '6g-219-7045-40',
      '6g-221-7055-20',
      '6g-225-7075-20',
      '6g-227-7085-40',
      '6g-229-7095-20',
      '6g-233-7115-20',
      '60g-1-58320-2160',
      '60g-2-60480-2160',
      '60g-3-62640-2160',
      '60g-4-64800-2160',
      '60g-5-66960-2160',
      '60g-6-69120-2160',
      '60g-9-59400-4320',
      '60g-10-61560-4320',
      '60g-11-63720-4320',
      '60g-12-65880-4320',
      '60g-13-68040-4320',
      '60g-17-60480-6480',
      '60g-18-62640-6480',
      '60g-19-64800-6480',
      '60g-20-66960-6480',
      '60g-25-61560-6480',
      '60g-26-63720-6480',
      '60g-27-65880-6480',
    ),
  }),
  'rf_channel_frequency?': 'number | null',
  'rf_channel_width?': 'number | null',
  'rf_role?': type({ label: "'Access point' | 'Station'", value: "'ap' | 'station'" }),
  'speed?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'tagged_vlans?': type(NestedVLANSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tags?': type(NestedTagSchema).array(),
  'tx_power?': 'number.integer >= 0 & number.integer <= 127 | null',
  type: type({
    label: type.enumerated(
      'Virtual',
      'Bridge',
      'Link Aggregation Group (LAG)',
      '100BASE-FX (10/100ME FIBER)',
      '100BASE-LFX (10/100ME FIBER)',
      '100BASE-TX (10/100ME)',
      '100BASE-T1 (10/100ME Single Pair)',
      '1000BASE-T (1GE)',
      '2.5GBASE-T (2.5GE)',
      '5GBASE-T (5GE)',
      '10GBASE-T (10GE)',
      '10GBASE-CX4 (10GE)',
      'GBIC (1GE)',
      'SFP (1GE)',
      'SFP+ (10GE)',
      'XFP (10GE)',
      'XENPAK (10GE)',
      'X2 (10GE)',
      'SFP28 (25GE)',
      'SFP56 (50GE)',
      'QSFP+ (40GE)',
      'QSFP28 (50GE)',
      'CFP (100GE)',
      'CFP2 (100GE)',
      'CFP2 (200GE)',
      'CFP4 (100GE)',
      'Cisco CPAK (100GE)',
      'QSFP28 (100GE)',
      'QSFP56 (200GE)',
      'QSFP-DD (400GE)',
      'OSFP (400GE)',
      'QSFP-DD (800GE)',
      'OSFP (800GE)',
      '1000BASE-KX (1GE)',
      '10GBASE-KR (10GE)',
      '10GBASE-KX4 (10GE)',
      '25GBASE-KR (25GE)',
      '40GBASE-KR4 (40GE)',
      '50GBASE-KR (50GE)',
      '100GBASE-KP4 (100GE)',
      '100GBASE-KR2 (100GE)',
      '100GBASE-KR4 (100GE)',
      'IEEE 802.11a',
      'IEEE 802.11b/g',
      'IEEE 802.11n',
      'IEEE 802.11ac',
      'IEEE 802.11ad',
      'IEEE 802.11ax',
      'IEEE 802.11ay',
      'IEEE 802.15.1 (Bluetooth)',
      'Other (Wireless)',
      'GSM',
      'CDMA',
      'LTE',
      'OC-3/STM-1',
      'OC-12/STM-4',
      'OC-48/STM-16',
      'OC-192/STM-64',
      'OC-768/STM-256',
      'OC-1920/STM-640',
      'OC-3840/STM-1234',
      'SFP (1GFC)',
      'SFP (2GFC)',
      'SFP (4GFC)',
      'SFP+ (8GFC)',
      'SFP+ (16GFC)',
      'SFP28 (32GFC)',
      'QSFP+ (64GFC)',
      'QSFP28 (128GFC)',
      'SDR (2 Gbps)',
      'DDR (4 Gbps)',
      'QDR (8 Gbps)',
      'FDR10 (10 Gbps)',
      'FDR (13.5 Gbps)',
      'EDR (25 Gbps)',
      'HDR (50 Gbps)',
      'NDR (100 Gbps)',
      'XDR (250 Gbps)',
      'T1 (1.544 Mbps)',
      'E1 (2.048 Mbps)',
      'T3 (45 Mbps)',
      'E3 (34 Mbps)',
      'xDSL',
      'DOCSIS',
      'GPON (2.5 Gbps / 1.25 Gps)',
      'XG-PON (10 Gbps / 2.5 Gbps)',
      'XGS-PON (10 Gbps)',
      'NG-PON2 (TWDM-PON) (4x10 Gbps)',
      'EPON (1 Gbps)',
      '10G-EPON (10 Gbps)',
      'Cisco StackWise',
      'Cisco StackWise Plus',
      'Cisco FlexStack',
      'Cisco FlexStack Plus',
      'Cisco StackWise-80',
      'Cisco StackWise-160',
      'Cisco StackWise-320',
      'Cisco StackWise-480',
      'Cisco StackWise-1T',
      'Juniper VCP',
      'Extreme SummitStack',
      'Extreme SummitStack-128',
      'Extreme SummitStack-256',
      'Extreme SummitStack-512',
      'Other',
    ),
    value: type.enumerated(
      'virtual',
      'bridge',
      'lag',
      '100base-fx',
      '100base-lfx',
      '100base-tx',
      '100base-t1',
      '1000base-t',
      '2.5gbase-t',
      '5gbase-t',
      '10gbase-t',
      '10gbase-cx4',
      '1000base-x-gbic',
      '1000base-x-sfp',
      '10gbase-x-sfpp',
      '10gbase-x-xfp',
      '10gbase-x-xenpak',
      '10gbase-x-x2',
      '25gbase-x-sfp28',
      '50gbase-x-sfp56',
      '40gbase-x-qsfpp',
      '50gbase-x-sfp28',
      '100gbase-x-cfp',
      '100gbase-x-cfp2',
      '200gbase-x-cfp2',
      '100gbase-x-cfp4',
      '100gbase-x-cpak',
      '100gbase-x-qsfp28',
      '200gbase-x-qsfp56',
      '400gbase-x-qsfpdd',
      '400gbase-x-osfp',
      '800gbase-x-qsfpdd',
      '800gbase-x-osfp',
      '1000base-kx',
      '10gbase-kr',
      '10gbase-kx4',
      '25gbase-kr',
      '40gbase-kr4',
      '50gbase-kr',
      '100gbase-kp4',
      '100gbase-kr2',
      '100gbase-kr4',
      'ieee802.11a',
      'ieee802.11g',
      'ieee802.11n',
      'ieee802.11ac',
      'ieee802.11ad',
      'ieee802.11ax',
      'ieee802.11ay',
      'ieee802.15.1',
      'other-wireless',
      'gsm',
      'cdma',
      'lte',
      'sonet-oc3',
      'sonet-oc12',
      'sonet-oc48',
      'sonet-oc192',
      'sonet-oc768',
      'sonet-oc1920',
      'sonet-oc3840',
      '1gfc-sfp',
      '2gfc-sfp',
      '4gfc-sfp',
      '8gfc-sfpp',
      '16gfc-sfpp',
      '32gfc-sfp28',
      '64gfc-qsfpp',
      '128gfc-qsfp28',
      'infiniband-sdr',
      'infiniband-ddr',
      'infiniband-qdr',
      'infiniband-fdr10',
      'infiniband-fdr',
      'infiniband-edr',
      'infiniband-hdr',
      'infiniband-ndr',
      'infiniband-xdr',
      't1',
      'e1',
      't3',
      'e3',
      'xdsl',
      'docsis',
      'gpon',
      'xg-pon',
      'xgs-pon',
      'ng-pon2',
      'epon',
      '10g-epon',
      'cisco-stackwise',
      'cisco-stackwise-plus',
      'cisco-flexstack',
      'cisco-flexstack-plus',
      'cisco-stackwise-80',
      'cisco-stackwise-160',
      'cisco-stackwise-320',
      'cisco-stackwise-480',
      'cisco-stackwise-1t',
      'juniper-vcp',
      'extreme-summitstack',
      'extreme-summitstack-128',
      'extreme-summitstack-256',
      'extreme-summitstack-512',
      'other',
    ),
  }),
  'untagged_vlan?': NestedVLANSchema,
  'url?': 'string.url',
  'vdcs?': type(NestedVirtualDeviceContextSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'vrf?': NestedVRFSchema,
  'wireless_lans?': type(NestedWirelessLANSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'wireless_link?': NestedWirelessLinkSchema,
  'wwn?': type('string | null').describe('64-bit World Wide Name'),
})

export type Interface = typeof InterfaceSchema.infer

export const InterfaceTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': NestedDeviceTypeSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'mgmt_only?': 'boolean',
  'module_type?': NestedModuleTypeSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'poe_mode?': type({ label: "'PD' | 'PSE'", value: "'pd' | 'pse'" }),
  'poe_type?': type({
    label:
      "'802.3af (Type 1)' | '802.3at (Type 2)' | '802.3az (Type 2)' | '802.3bt (Type 3)' | '802.3bt (Type 4)' | 'Passive 24V (2-pair)' | 'Passive 24V (4-pair)' | 'Passive 48V (2-pair)' | 'Passive 48V (4-pair)'",
    value:
      "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
  }),
  type: type({
    label: type.enumerated(
      'Virtual',
      'Bridge',
      'Link Aggregation Group (LAG)',
      '100BASE-FX (10/100ME FIBER)',
      '100BASE-LFX (10/100ME FIBER)',
      '100BASE-TX (10/100ME)',
      '100BASE-T1 (10/100ME Single Pair)',
      '1000BASE-T (1GE)',
      '2.5GBASE-T (2.5GE)',
      '5GBASE-T (5GE)',
      '10GBASE-T (10GE)',
      '10GBASE-CX4 (10GE)',
      'GBIC (1GE)',
      'SFP (1GE)',
      'SFP+ (10GE)',
      'XFP (10GE)',
      'XENPAK (10GE)',
      'X2 (10GE)',
      'SFP28 (25GE)',
      'SFP56 (50GE)',
      'QSFP+ (40GE)',
      'QSFP28 (50GE)',
      'CFP (100GE)',
      'CFP2 (100GE)',
      'CFP2 (200GE)',
      'CFP4 (100GE)',
      'Cisco CPAK (100GE)',
      'QSFP28 (100GE)',
      'QSFP56 (200GE)',
      'QSFP-DD (400GE)',
      'OSFP (400GE)',
      'QSFP-DD (800GE)',
      'OSFP (800GE)',
      '1000BASE-KX (1GE)',
      '10GBASE-KR (10GE)',
      '10GBASE-KX4 (10GE)',
      '25GBASE-KR (25GE)',
      '40GBASE-KR4 (40GE)',
      '50GBASE-KR (50GE)',
      '100GBASE-KP4 (100GE)',
      '100GBASE-KR2 (100GE)',
      '100GBASE-KR4 (100GE)',
      'IEEE 802.11a',
      'IEEE 802.11b/g',
      'IEEE 802.11n',
      'IEEE 802.11ac',
      'IEEE 802.11ad',
      'IEEE 802.11ax',
      'IEEE 802.11ay',
      'IEEE 802.15.1 (Bluetooth)',
      'Other (Wireless)',
      'GSM',
      'CDMA',
      'LTE',
      'OC-3/STM-1',
      'OC-12/STM-4',
      'OC-48/STM-16',
      'OC-192/STM-64',
      'OC-768/STM-256',
      'OC-1920/STM-640',
      'OC-3840/STM-1234',
      'SFP (1GFC)',
      'SFP (2GFC)',
      'SFP (4GFC)',
      'SFP+ (8GFC)',
      'SFP+ (16GFC)',
      'SFP28 (32GFC)',
      'QSFP+ (64GFC)',
      'QSFP28 (128GFC)',
      'SDR (2 Gbps)',
      'DDR (4 Gbps)',
      'QDR (8 Gbps)',
      'FDR10 (10 Gbps)',
      'FDR (13.5 Gbps)',
      'EDR (25 Gbps)',
      'HDR (50 Gbps)',
      'NDR (100 Gbps)',
      'XDR (250 Gbps)',
      'T1 (1.544 Mbps)',
      'E1 (2.048 Mbps)',
      'T3 (45 Mbps)',
      'E3 (34 Mbps)',
      'xDSL',
      'DOCSIS',
      'GPON (2.5 Gbps / 1.25 Gps)',
      'XG-PON (10 Gbps / 2.5 Gbps)',
      'XGS-PON (10 Gbps)',
      'NG-PON2 (TWDM-PON) (4x10 Gbps)',
      'EPON (1 Gbps)',
      '10G-EPON (10 Gbps)',
      'Cisco StackWise',
      'Cisco StackWise Plus',
      'Cisco FlexStack',
      'Cisco FlexStack Plus',
      'Cisco StackWise-80',
      'Cisco StackWise-160',
      'Cisco StackWise-320',
      'Cisco StackWise-480',
      'Cisco StackWise-1T',
      'Juniper VCP',
      'Extreme SummitStack',
      'Extreme SummitStack-128',
      'Extreme SummitStack-256',
      'Extreme SummitStack-512',
      'Other',
    ),
    value: type.enumerated(
      'virtual',
      'bridge',
      'lag',
      '100base-fx',
      '100base-lfx',
      '100base-tx',
      '100base-t1',
      '1000base-t',
      '2.5gbase-t',
      '5gbase-t',
      '10gbase-t',
      '10gbase-cx4',
      '1000base-x-gbic',
      '1000base-x-sfp',
      '10gbase-x-sfpp',
      '10gbase-x-xfp',
      '10gbase-x-xenpak',
      '10gbase-x-x2',
      '25gbase-x-sfp28',
      '50gbase-x-sfp56',
      '40gbase-x-qsfpp',
      '50gbase-x-sfp28',
      '100gbase-x-cfp',
      '100gbase-x-cfp2',
      '200gbase-x-cfp2',
      '100gbase-x-cfp4',
      '100gbase-x-cpak',
      '100gbase-x-qsfp28',
      '200gbase-x-qsfp56',
      '400gbase-x-qsfpdd',
      '400gbase-x-osfp',
      '800gbase-x-qsfpdd',
      '800gbase-x-osfp',
      '1000base-kx',
      '10gbase-kr',
      '10gbase-kx4',
      '25gbase-kr',
      '40gbase-kr4',
      '50gbase-kr',
      '100gbase-kp4',
      '100gbase-kr2',
      '100gbase-kr4',
      'ieee802.11a',
      'ieee802.11g',
      'ieee802.11n',
      'ieee802.11ac',
      'ieee802.11ad',
      'ieee802.11ax',
      'ieee802.11ay',
      'ieee802.15.1',
      'other-wireless',
      'gsm',
      'cdma',
      'lte',
      'sonet-oc3',
      'sonet-oc12',
      'sonet-oc48',
      'sonet-oc192',
      'sonet-oc768',
      'sonet-oc1920',
      'sonet-oc3840',
      '1gfc-sfp',
      '2gfc-sfp',
      '4gfc-sfp',
      '8gfc-sfpp',
      '16gfc-sfpp',
      '32gfc-sfp28',
      '64gfc-qsfpp',
      '128gfc-qsfp28',
      'infiniband-sdr',
      'infiniband-ddr',
      'infiniband-qdr',
      'infiniband-fdr10',
      'infiniband-fdr',
      'infiniband-edr',
      'infiniband-hdr',
      'infiniband-ndr',
      'infiniband-xdr',
      't1',
      'e1',
      't3',
      'e3',
      'xdsl',
      'docsis',
      'gpon',
      'xg-pon',
      'xgs-pon',
      'ng-pon2',
      'epon',
      '10g-epon',
      'cisco-stackwise',
      'cisco-stackwise-plus',
      'cisco-flexstack',
      'cisco-flexstack-plus',
      'cisco-stackwise-80',
      'cisco-stackwise-160',
      'cisco-stackwise-320',
      'cisco-stackwise-480',
      'cisco-stackwise-1t',
      'juniper-vcp',
      'extreme-summitstack',
      'extreme-summitstack-128',
      'extreme-summitstack-256',
      'extreme-summitstack-512',
      'other',
    ),
  }),
  'url?': 'string.url',
})

export type InterfaceTemplate = typeof InterfaceTemplateSchema.infer

export const NestedInventoryItemRoleSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    'inventoryitem_count?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedInventoryItemRole = typeof NestedInventoryItemRoleSchema.infer

export const InventoryItemSchema = type({
  '_depth?': 'number.integer',
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this item'),
  'component?': type({}),
  'component_id?': 'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
  'component_type?': 'string | null',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'discovered?': type('boolean').describe('This item was automatically discovered'),
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'manufacturer?': NestedManufacturerSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'parent?': 'number.integer | null',
  'part_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Manufacturer-assigned part identifier'),
  'role?': NestedInventoryItemRoleSchema,
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type InventoryItem = typeof InventoryItemSchema.infer

export const InventoryItemRoleSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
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
  'id?': 'number.integer',
  'inventoryitem_count?': 'number.integer',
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
})

export type InventoryItemRole = typeof InventoryItemRoleSchema.infer

export const InventoryItemTemplateSchema = type({
  '_depth?': 'number.integer',
  'component?': type({}),
  'component_id?': 'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
  'component_type?': 'string | null',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device_type: NestedDeviceTypeSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'manufacturer?': NestedManufacturerSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'parent?': 'number.integer | null',
  'part_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Manufacturer-assigned part identifier'),
  'role?': NestedInventoryItemRoleSchema,
  'url?': 'string.url',
})

export type InventoryItemTemplate = typeof InventoryItemTemplateSchema.infer

export const NestedUserSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  'url?': 'string.url',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
})

export type NestedUser = typeof NestedUserSchema.infer

export const JobResultSchema = type({
  'completed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'data?': type(type({})).or('null'),
  'display?': 'string',
  'id?': 'number.integer',
  'interval?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    'Recurrence interval (in minutes)',
  ),
  job_id: 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'obj_type?': 'string',
  'scheduled?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'started?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'status?': type({
    label: "'Pending' | 'Scheduled' | 'Running' | 'Completed' | 'Errored' | 'Failed'",
    value: "'pending' | 'scheduled' | 'running' | 'completed' | 'errored' | 'failed'",
  }),
  'url?': 'string.url',
  'user?': NestedUserSchema,
})

export type JobResult = typeof JobResultSchema.infer

export const JournalEntrySchema = type({
  'assigned_object?': type({}),
  assigned_object_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  assigned_object_type: 'string',
  comments: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_by?': 'number.integer | null',
  'custom_fields?': type({}),
  'display?': 'string',
  'id?': 'number.integer',
  'kind?': type({
    label: "'Info' | 'Success' | 'Warning' | 'Danger'",
    value: "'info' | 'success' | 'warning' | 'danger'",
  }),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type JournalEntry = typeof JournalEntrySchema.infer

export const NestedRouteTargetSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
    .describe('Route target value (formatted in accordance with RFC 4360)'),
  'url?': 'string.url',
})

export type NestedRouteTarget = typeof NestedRouteTargetSchema.infer

export const L2VPNSchema = type({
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
  'export_targets?': type(NestedRouteTargetSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'id?': 'number.integer',
  'identifier?':
    'number.integer >= -9223372036854776000 & number.integer <= 9223372036854776000 | null',
  'import_targets?': type(NestedRouteTargetSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  'tenant?': NestedTenantSchema,
  'type?': type({
    label:
      "'VPWS' | 'VPLS' | 'VXLAN' | 'VXLAN-EVPN' | 'MPLS EVPN' | 'PBB EVPN' | 'EPL' | 'EVPL' | 'Ethernet Private LAN' | 'Ethernet Virtual Private LAN' | 'Ethernet Private Tree' | 'Ethernet Virtual Private Tree'",
    value:
      "'vpws' | 'vpls' | 'vxlan' | 'vxlan-evpn' | 'mpls-evpn' | 'pbb-evpn' | 'epl' | 'evpl' | 'ep-lan' | 'evp-lan' | 'ep-tree' | 'evp-tree'",
  }),
  'url?': 'string.url',
})

export type L2VPN = typeof L2VPNSchema.infer

export const L2VPNTerminationSchema = type({
  'assigned_object?': type({}),
  assigned_object_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  assigned_object_type: 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'display?': 'string',
  'id?': 'number.integer',
  l2vpn: NestedL2VPNSchema,
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type L2VPNTermination = typeof L2VPNTerminationSchema.infer

export const LocationSchema = type({
  '_depth?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': NestedLocationSchema,
  'rack_count?': 'number.integer',
  site: NestedSiteSchema,
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'status?': type({
    label: "'Planned' | 'Staging' | 'Active' | 'Decommissioning' | 'Retired'",
    value: "'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
})

export type Location = typeof LocationSchema.infer

export const ManufacturerSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'devicetype_count?': 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'inventoryitem_count?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'platform_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type Manufacturer = typeof ManufacturerSchema.infer

export const NestedModuleSchema = type({
  'device?': NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'module_bay?': ModuleNestedModuleBaySchema,
  'module_type?': NestedModuleTypeSchema,
  'url?': 'string.url',
})

export type NestedModule = typeof NestedModuleSchema.infer

export const NestedModuleBaySchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  'module?': NestedModuleSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
})

export type NestedModuleBay = typeof NestedModuleBaySchema.infer

export const ModuleSchema = type({
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this device'),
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
  device: NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  module_bay: NestedModuleBaySchema,
  module_type: NestedModuleTypeSchema,
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'status?': type({
    label: "'Offline' | 'Active' | 'Planned' | 'Staged' | 'Failed' | 'Decommissioning'",
    value: "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type Module = typeof ModuleSchema.infer

export const ModuleBayNestedModuleSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    'serial?': type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
    'url?': 'string.url',
  }),
).or('null')

export type ModuleBayNestedModule = typeof ModuleBayNestedModuleSchema.infer

export const ModuleBaySchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'installed_module?': ModuleBayNestedModuleSchema,
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'position?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Identifier to reference when renaming installed components'),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type ModuleBay = typeof ModuleBaySchema.infer

export const ModuleBayTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device_type: NestedDeviceTypeSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'position?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Identifier to reference when renaming installed components'),
  'url?': 'string.url',
})

export type ModuleBayTemplate = typeof ModuleBayTemplateSchema.infer

export const ModuleTypeSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  manufacturer: NestedManufacturerSchema,
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'part_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Discrete part number (optional)'),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'weight?': 'number | null',
  'weight_unit?': type({
    label: "'Kilograms' | 'Grams' | 'Pounds' | 'Ounces'",
    value: "'kg' | 'g' | 'lb' | 'oz'",
  }),
})

export type ModuleType = typeof ModuleTypeSchema.infer

export const NestedASNSchema = type({
  asn: type('number.integer >= 1 & number.integer <= 4294967295').describe(
    '32-bit autonomous system number',
  ),
  'display?': 'string',
  'id?': 'number.integer',
  'url?': 'string.url',
})

export type NestedASN = typeof NestedASNSchema.infer

export const NestedGroupSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'url?': 'string.url',
})

export type NestedGroup = typeof NestedGroupSchema.infer

export const NestedPowerPanelSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'powerfeed_count?': 'number.integer',
  'url?': 'string.url',
})

export type NestedPowerPanel = typeof NestedPowerPanelSchema.infer

export const NestedPowerPortSchema = type(
  type({
    '_occupied?': 'boolean',
    'cable?': 'number.integer | null',
    'device?': NestedDeviceSchema,
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedPowerPort = typeof NestedPowerPortSchema.infer

export const NestedPowerPortTemplateSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
      .describe(
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
      ),
    'url?': 'string.url',
  }),
).or('null')

export type NestedPowerPortTemplate = typeof NestedPowerPortTemplateSchema.infer

export const NestedRackRoleSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'rack_count?': 'number.integer',
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedRackRole = typeof NestedRackRoleSchema.infer

export const NestedVirtualMachineSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    'url?': 'string.url',
  }),
).or('null')

export type NestedVirtualMachine = typeof NestedVirtualMachineSchema.infer

export const NestedVMInterfaceSchema = type(
  type({
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    'url?': 'string.url',
    'virtual_machine?': NestedVirtualMachineSchema,
  }),
).or('null')

export type NestedVMInterface = typeof NestedVMInterfaceSchema.infer

export const NestedWirelessLANGroupSchema = type(
  type({
    '_depth?': 'number.integer',
    'display?': 'string',
    'id?': 'number.integer',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    slug: type('string')
      .and(/^[-a-zA-Z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'url?': 'string.url',
    'wirelesslan_count?': 'number.integer',
  }),
).or('null')

export type NestedWirelessLANGroup = typeof NestedWirelessLANGroupSchema.infer

export const ObjectChangeSchema = type({
  'action?': type({
    label: "'Created' | 'Updated' | 'Deleted'",
    value: "'create' | 'update' | 'delete'",
  }),
  'changed_object?': type({}).describe(
    '\nSerialize a nested representation of the changed object.\n',
  ),
  changed_object_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  'changed_object_type?': 'string',
  'display?': 'string',
  'id?': 'number.integer',
  'postchange_data?': type(type({})).or('null'),
  'prechange_data?': type(type({})).or('null'),
  'request_id?': 'string.uuid',
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'user?': NestedUserSchema,
  'user_name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ObjectChange = typeof ObjectChangeSchema.infer

export const ObjectPermissionSchema = type({
  actions: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  )
    .array()
    .describe('The list of actions granted by this permission'),
  'constraints?': type(type({}))
    .or('null')
    .describe('Queryset filter matching the applicable objects of the selected type(s)'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'enabled?': 'boolean',
  'groups?': type(NestedGroupSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  object_types: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'url?': 'string.url',
  'users?': type(NestedUserSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type ObjectPermission = typeof ObjectPermissionSchema.infer

export const PlatformSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'manufacturer?': NestedManufacturerSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'napalm_args?': type(type({}))
    .or('null')
    .describe('Additional arguments to pass when initiating the NAPALM driver (JSON format)'),
  'napalm_driver?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the NAPALM driver to use when interacting with devices'),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
})

export type Platform = typeof PlatformSchema.infer

export const PowerFeedSchema = type({
  '_occupied?': 'boolean',
  'amperage?': 'number.integer >= 1 & number.integer <= 32767',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'comments?': 'string',
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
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
  'id?': 'number.integer',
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
  'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum permissible draw (percentage)',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'phase?': type({
    label: "'Single phase' | 'Three-phase'",
    value: "'single-phase' | 'three-phase'",
  }),
  power_panel: NestedPowerPanelSchema,
  'rack?': NestedRackSchema,
  'status?': type({
    label: "'Offline' | 'Active' | 'Planned' | 'Failed'",
    value: "'offline' | 'active' | 'planned' | 'failed'",
  }),
  'supply?': type({ label: "'AC' | 'DC'", value: "'ac' | 'dc'" }),
  'tags?': type(NestedTagSchema).array(),
  'type?': type({ label: "'Primary' | 'Redundant'", value: "'primary' | 'redundant'" }),
  'url?': 'string.url',
  'voltage?': 'number.integer >= -32768 & number.integer <= 32767',
})

export type PowerFeed = typeof PowerFeedSchema.infer

export const PowerOutletSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'display?': 'string',
  'feed_leg?': type({ label: "'A' | 'B' | 'C'", value: "'A' | 'B' | 'C'" }),
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'module?': ComponentNestedModuleSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'power_port?': NestedPowerPortSchema,
  'tags?': type(NestedTagSchema).array(),
  'type?': type({
    label: type.enumerated(
      'C5',
      'C7',
      'C13',
      'C15',
      'C19',
      'C21',
      'P+N+E 4H',
      'P+N+E 6H',
      'P+N+E 9H',
      '2P+E 4H',
      '2P+E 6H',
      '2P+E 9H',
      '3P+E 4H',
      '3P+E 6H',
      '3P+E 9H',
      '3P+N+E 4H',
      '3P+N+E 6H',
      '3P+N+E 9H',
      'NEMA 1-15R',
      'NEMA 5-15R',
      'NEMA 5-20R',
      'NEMA 5-30R',
      'NEMA 5-50R',
      'NEMA 6-15R',
      'NEMA 6-20R',
      'NEMA 6-30R',
      'NEMA 6-50R',
      'NEMA 10-30R',
      'NEMA 10-50R',
      'NEMA 14-20R',
      'NEMA 14-30R',
      'NEMA 14-50R',
      'NEMA 14-60R',
      'NEMA 15-15R',
      'NEMA 15-20R',
      'NEMA 15-30R',
      'NEMA 15-50R',
      'NEMA 15-60R',
      'NEMA L1-15R',
      'NEMA L5-15R',
      'NEMA L5-20R',
      'NEMA L5-30R',
      'NEMA L5-50R',
      'NEMA L6-15R',
      'NEMA L6-20R',
      'NEMA L6-30R',
      'NEMA L6-50R',
      'NEMA L10-30R',
      'NEMA L14-20R',
      'NEMA L14-30R',
      'NEMA L14-50R',
      'NEMA L14-60R',
      'NEMA L15-20R',
      'NEMA L15-30R',
      'NEMA L15-50R',
      'NEMA L15-60R',
      'NEMA L21-20R',
      'NEMA L21-30R',
      'NEMA L22-30R',
      'CS6360C',
      'CS6364C',
      'CS8164C',
      'CS8264C',
      'CS8364C',
      'CS8464C',
      'ITA Type E (CEE 7/5)',
      'ITA Type F (CEE 7/3)',
      'ITA Type G (BS 1363)',
      'ITA Type H',
      'ITA Type I',
      'ITA Type J',
      'ITA Type K',
      'ITA Type L (CEI 23-50)',
      'ITA Type M (BS 546)',
      'ITA Type N',
      'ITA Type O',
      'ITA Multistandard',
      'USB Type A',
      'USB Micro B',
      'USB Type C',
      'DC Terminal',
      'HDOT Cx',
      'Saf-D-Grid',
      'Neutrik powerCON (20A)',
      'Neutrik powerCON (32A)',
      'Neutrik powerCON TRUE1',
      'Neutrik powerCON TRUE1 TOP',
      'Ubiquiti SmartPower',
      'Hardwired',
      'Other',
    ),
    value: type.enumerated(
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
      'iec-60320-c21',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15r',
      'nema-5-15r',
      'nema-5-20r',
      'nema-5-30r',
      'nema-5-50r',
      'nema-6-15r',
      'nema-6-20r',
      'nema-6-30r',
      'nema-6-50r',
      'nema-10-30r',
      'nema-10-50r',
      'nema-14-20r',
      'nema-14-30r',
      'nema-14-50r',
      'nema-14-60r',
      'nema-15-15r',
      'nema-15-20r',
      'nema-15-30r',
      'nema-15-50r',
      'nema-15-60r',
      'nema-l1-15r',
      'nema-l5-15r',
      'nema-l5-20r',
      'nema-l5-30r',
      'nema-l5-50r',
      'nema-l6-15r',
      'nema-l6-20r',
      'nema-l6-30r',
      'nema-l6-50r',
      'nema-l10-30r',
      'nema-l14-20r',
      'nema-l14-30r',
      'nema-l14-50r',
      'nema-l14-60r',
      'nema-l15-20r',
      'nema-l15-30r',
      'nema-l15-50r',
      'nema-l15-60r',
      'nema-l21-20r',
      'nema-l21-30r',
      'nema-l22-30r',
      'CS6360C',
      'CS6364C',
      'CS8164C',
      'CS8264C',
      'CS8364C',
      'CS8464C',
      'ita-e',
      'ita-f',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
      'ita-multistandard',
      'usb-a',
      'usb-micro-b',
      'usb-c',
      'dc-terminal',
      'hdot-cx',
      'saf-d-grid',
      'neutrik-powercon-20a',
      'neutrik-powercon-32a',
      'neutrik-powercon-true1',
      'neutrik-powercon-true1-top',
      'ubiquiti-smartpower',
      'hardwired',
      'other',
    ),
  }),
  'url?': 'string.url',
})

export type PowerOutlet = typeof PowerOutletSchema.infer

export const PowerOutletTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': NestedDeviceTypeSchema,
  'display?': 'string',
  'feed_leg?': type({ label: "'A' | 'B' | 'C'", value: "'A' | 'B' | 'C'" }),
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'module_type?': NestedModuleTypeSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'power_port?': NestedPowerPortTemplateSchema,
  'type?': type({
    label: type.enumerated(
      'C5',
      'C7',
      'C13',
      'C15',
      'C19',
      'C21',
      'P+N+E 4H',
      'P+N+E 6H',
      'P+N+E 9H',
      '2P+E 4H',
      '2P+E 6H',
      '2P+E 9H',
      '3P+E 4H',
      '3P+E 6H',
      '3P+E 9H',
      '3P+N+E 4H',
      '3P+N+E 6H',
      '3P+N+E 9H',
      'NEMA 1-15R',
      'NEMA 5-15R',
      'NEMA 5-20R',
      'NEMA 5-30R',
      'NEMA 5-50R',
      'NEMA 6-15R',
      'NEMA 6-20R',
      'NEMA 6-30R',
      'NEMA 6-50R',
      'NEMA 10-30R',
      'NEMA 10-50R',
      'NEMA 14-20R',
      'NEMA 14-30R',
      'NEMA 14-50R',
      'NEMA 14-60R',
      'NEMA 15-15R',
      'NEMA 15-20R',
      'NEMA 15-30R',
      'NEMA 15-50R',
      'NEMA 15-60R',
      'NEMA L1-15R',
      'NEMA L5-15R',
      'NEMA L5-20R',
      'NEMA L5-30R',
      'NEMA L5-50R',
      'NEMA L6-15R',
      'NEMA L6-20R',
      'NEMA L6-30R',
      'NEMA L6-50R',
      'NEMA L10-30R',
      'NEMA L14-20R',
      'NEMA L14-30R',
      'NEMA L14-50R',
      'NEMA L14-60R',
      'NEMA L15-20R',
      'NEMA L15-30R',
      'NEMA L15-50R',
      'NEMA L15-60R',
      'NEMA L21-20R',
      'NEMA L21-30R',
      'NEMA L22-30R',
      'CS6360C',
      'CS6364C',
      'CS8164C',
      'CS8264C',
      'CS8364C',
      'CS8464C',
      'ITA Type E (CEE 7/5)',
      'ITA Type F (CEE 7/3)',
      'ITA Type G (BS 1363)',
      'ITA Type H',
      'ITA Type I',
      'ITA Type J',
      'ITA Type K',
      'ITA Type L (CEI 23-50)',
      'ITA Type M (BS 546)',
      'ITA Type N',
      'ITA Type O',
      'ITA Multistandard',
      'USB Type A',
      'USB Micro B',
      'USB Type C',
      'DC Terminal',
      'HDOT Cx',
      'Saf-D-Grid',
      'Neutrik powerCON (20A)',
      'Neutrik powerCON (32A)',
      'Neutrik powerCON TRUE1',
      'Neutrik powerCON TRUE1 TOP',
      'Ubiquiti SmartPower',
      'Hardwired',
      'Other',
    ),
    value: type.enumerated(
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
      'iec-60320-c21',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15r',
      'nema-5-15r',
      'nema-5-20r',
      'nema-5-30r',
      'nema-5-50r',
      'nema-6-15r',
      'nema-6-20r',
      'nema-6-30r',
      'nema-6-50r',
      'nema-10-30r',
      'nema-10-50r',
      'nema-14-20r',
      'nema-14-30r',
      'nema-14-50r',
      'nema-14-60r',
      'nema-15-15r',
      'nema-15-20r',
      'nema-15-30r',
      'nema-15-50r',
      'nema-15-60r',
      'nema-l1-15r',
      'nema-l5-15r',
      'nema-l5-20r',
      'nema-l5-30r',
      'nema-l5-50r',
      'nema-l6-15r',
      'nema-l6-20r',
      'nema-l6-30r',
      'nema-l6-50r',
      'nema-l10-30r',
      'nema-l14-20r',
      'nema-l14-30r',
      'nema-l14-50r',
      'nema-l14-60r',
      'nema-l15-20r',
      'nema-l15-30r',
      'nema-l15-50r',
      'nema-l15-60r',
      'nema-l21-20r',
      'nema-l21-30r',
      'nema-l22-30r',
      'CS6360C',
      'CS6364C',
      'CS8164C',
      'CS8264C',
      'CS8364C',
      'CS8464C',
      'ita-e',
      'ita-f',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
      'ita-multistandard',
      'usb-a',
      'usb-micro-b',
      'usb-c',
      'dc-terminal',
      'hdot-cx',
      'saf-d-grid',
      'neutrik-powercon-20a',
      'neutrik-powercon-32a',
      'neutrik-powercon-true1',
      'neutrik-powercon-true1-top',
      'ubiquiti-smartpower',
      'hardwired',
      'other',
    ),
  }),
  'url?': 'string.url',
})

export type PowerOutletTemplate = typeof PowerOutletTemplateSchema.infer

export const PowerPanelSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'location?': NestedLocationSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'powerfeed_count?': 'number.integer',
  site: NestedSiteSchema,
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type PowerPanel = typeof PowerPanelSchema.infer

export const PowerPortSchema = type({
  '_occupied?': 'boolean',
  'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Allocated power draw (watts)',
  ),
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Maximum power draw (watts)',
  ),
  'module?': ComponentNestedModuleSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'tags?': type(NestedTagSchema).array(),
  'type?': type({
    label: type.enumerated(
      'C6',
      'C8',
      'C14',
      'C16',
      'C20',
      'C22',
      'P+N+E 4H',
      'P+N+E 6H',
      'P+N+E 9H',
      '2P+E 4H',
      '2P+E 6H',
      '2P+E 9H',
      '3P+E 4H',
      '3P+E 6H',
      '3P+E 9H',
      '3P+N+E 4H',
      '3P+N+E 6H',
      '3P+N+E 9H',
      'NEMA 1-15P',
      'NEMA 5-15P',
      'NEMA 5-20P',
      'NEMA 5-30P',
      'NEMA 5-50P',
      'NEMA 6-15P',
      'NEMA 6-20P',
      'NEMA 6-30P',
      'NEMA 6-50P',
      'NEMA 10-30P',
      'NEMA 10-50P',
      'NEMA 14-20P',
      'NEMA 14-30P',
      'NEMA 14-50P',
      'NEMA 14-60P',
      'NEMA 15-15P',
      'NEMA 15-20P',
      'NEMA 15-30P',
      'NEMA 15-50P',
      'NEMA 15-60P',
      'NEMA L1-15P',
      'NEMA L5-15P',
      'NEMA L5-20P',
      'NEMA L5-30P',
      'NEMA L5-50P',
      'NEMA L6-15P',
      'NEMA L6-20P',
      'NEMA L6-30P',
      'NEMA L6-50P',
      'NEMA L10-30P',
      'NEMA L14-20P',
      'NEMA L14-30P',
      'NEMA L14-50P',
      'NEMA L14-60P',
      'NEMA L15-20P',
      'NEMA L15-30P',
      'NEMA L15-50P',
      'NEMA L15-60P',
      'NEMA L21-20P',
      'NEMA L21-30P',
      'NEMA L22-30P',
      'CS6361C',
      'CS6365C',
      'CS8165C',
      'CS8265C',
      'CS8365C',
      'CS8465C',
      'ITA Type C (CEE 7/16)',
      'ITA Type E (CEE 7/6)',
      'ITA Type F (CEE 7/4)',
      'ITA Type E/F (CEE 7/7)',
      'ITA Type G (BS 1363)',
      'ITA Type H',
      'ITA Type I',
      'ITA Type J',
      'ITA Type K',
      'ITA Type L (CEI 23-50)',
      'ITA Type M (BS 546)',
      'ITA Type N',
      'ITA Type O',
      'USB Type A',
      'USB Type B',
      'USB Type C',
      'USB Mini A',
      'USB Mini B',
      'USB Micro A',
      'USB Micro B',
      'USB Micro AB',
      'USB 3.0 Type B',
      'USB 3.0 Micro B',
      'DC Terminal',
      'Saf-D-Grid',
      'Neutrik powerCON (20A)',
      'Neutrik powerCON (32A)',
      'Neutrik powerCON TRUE1',
      'Neutrik powerCON TRUE1 TOP',
      'Ubiquiti SmartPower',
      'Hardwired',
      'Other',
    ),
    value: type.enumerated(
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
      'iec-60320-c22',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15p',
      'nema-5-15p',
      'nema-5-20p',
      'nema-5-30p',
      'nema-5-50p',
      'nema-6-15p',
      'nema-6-20p',
      'nema-6-30p',
      'nema-6-50p',
      'nema-10-30p',
      'nema-10-50p',
      'nema-14-20p',
      'nema-14-30p',
      'nema-14-50p',
      'nema-14-60p',
      'nema-15-15p',
      'nema-15-20p',
      'nema-15-30p',
      'nema-15-50p',
      'nema-15-60p',
      'nema-l1-15p',
      'nema-l5-15p',
      'nema-l5-20p',
      'nema-l5-30p',
      'nema-l5-50p',
      'nema-l6-15p',
      'nema-l6-20p',
      'nema-l6-30p',
      'nema-l6-50p',
      'nema-l10-30p',
      'nema-l14-20p',
      'nema-l14-30p',
      'nema-l14-50p',
      'nema-l14-60p',
      'nema-l15-20p',
      'nema-l15-30p',
      'nema-l15-50p',
      'nema-l15-60p',
      'nema-l21-20p',
      'nema-l21-30p',
      'nema-l22-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
      'ita-c',
      'ita-e',
      'ita-f',
      'ita-ef',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'usb-3-b',
      'usb-3-micro-b',
      'dc-terminal',
      'saf-d-grid',
      'neutrik-powercon-20',
      'neutrik-powercon-32',
      'neutrik-powercon-true1',
      'neutrik-powercon-true1-top',
      'ubiquiti-smartpower',
      'hardwired',
      'other',
    ),
  }),
  'url?': 'string.url',
})

export type PowerPort = typeof PowerPortSchema.infer

export const PowerPortTemplateSchema = type({
  'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Allocated power draw (watts)',
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': NestedDeviceTypeSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Maximum power draw (watts)',
  ),
  'module_type?': NestedModuleTypeSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'type?': type({
    label: type.enumerated(
      'C6',
      'C8',
      'C14',
      'C16',
      'C20',
      'C22',
      'P+N+E 4H',
      'P+N+E 6H',
      'P+N+E 9H',
      '2P+E 4H',
      '2P+E 6H',
      '2P+E 9H',
      '3P+E 4H',
      '3P+E 6H',
      '3P+E 9H',
      '3P+N+E 4H',
      '3P+N+E 6H',
      '3P+N+E 9H',
      'NEMA 1-15P',
      'NEMA 5-15P',
      'NEMA 5-20P',
      'NEMA 5-30P',
      'NEMA 5-50P',
      'NEMA 6-15P',
      'NEMA 6-20P',
      'NEMA 6-30P',
      'NEMA 6-50P',
      'NEMA 10-30P',
      'NEMA 10-50P',
      'NEMA 14-20P',
      'NEMA 14-30P',
      'NEMA 14-50P',
      'NEMA 14-60P',
      'NEMA 15-15P',
      'NEMA 15-20P',
      'NEMA 15-30P',
      'NEMA 15-50P',
      'NEMA 15-60P',
      'NEMA L1-15P',
      'NEMA L5-15P',
      'NEMA L5-20P',
      'NEMA L5-30P',
      'NEMA L5-50P',
      'NEMA L6-15P',
      'NEMA L6-20P',
      'NEMA L6-30P',
      'NEMA L6-50P',
      'NEMA L10-30P',
      'NEMA L14-20P',
      'NEMA L14-30P',
      'NEMA L14-50P',
      'NEMA L14-60P',
      'NEMA L15-20P',
      'NEMA L15-30P',
      'NEMA L15-50P',
      'NEMA L15-60P',
      'NEMA L21-20P',
      'NEMA L21-30P',
      'NEMA L22-30P',
      'CS6361C',
      'CS6365C',
      'CS8165C',
      'CS8265C',
      'CS8365C',
      'CS8465C',
      'ITA Type C (CEE 7/16)',
      'ITA Type E (CEE 7/6)',
      'ITA Type F (CEE 7/4)',
      'ITA Type E/F (CEE 7/7)',
      'ITA Type G (BS 1363)',
      'ITA Type H',
      'ITA Type I',
      'ITA Type J',
      'ITA Type K',
      'ITA Type L (CEI 23-50)',
      'ITA Type M (BS 546)',
      'ITA Type N',
      'ITA Type O',
      'USB Type A',
      'USB Type B',
      'USB Type C',
      'USB Mini A',
      'USB Mini B',
      'USB Micro A',
      'USB Micro B',
      'USB Micro AB',
      'USB 3.0 Type B',
      'USB 3.0 Micro B',
      'DC Terminal',
      'Saf-D-Grid',
      'Neutrik powerCON (20A)',
      'Neutrik powerCON (32A)',
      'Neutrik powerCON TRUE1',
      'Neutrik powerCON TRUE1 TOP',
      'Ubiquiti SmartPower',
      'Hardwired',
      'Other',
    ),
    value: type.enumerated(
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
      'iec-60320-c22',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15p',
      'nema-5-15p',
      'nema-5-20p',
      'nema-5-30p',
      'nema-5-50p',
      'nema-6-15p',
      'nema-6-20p',
      'nema-6-30p',
      'nema-6-50p',
      'nema-10-30p',
      'nema-10-50p',
      'nema-14-20p',
      'nema-14-30p',
      'nema-14-50p',
      'nema-14-60p',
      'nema-15-15p',
      'nema-15-20p',
      'nema-15-30p',
      'nema-15-50p',
      'nema-15-60p',
      'nema-l1-15p',
      'nema-l5-15p',
      'nema-l5-20p',
      'nema-l5-30p',
      'nema-l5-50p',
      'nema-l6-15p',
      'nema-l6-20p',
      'nema-l6-30p',
      'nema-l6-50p',
      'nema-l10-30p',
      'nema-l14-20p',
      'nema-l14-30p',
      'nema-l14-50p',
      'nema-l14-60p',
      'nema-l15-20p',
      'nema-l15-30p',
      'nema-l15-50p',
      'nema-l15-60p',
      'nema-l21-20p',
      'nema-l21-30p',
      'nema-l22-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
      'ita-c',
      'ita-e',
      'ita-f',
      'ita-ef',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'usb-3-b',
      'usb-3-micro-b',
      'dc-terminal',
      'saf-d-grid',
      'neutrik-powercon-20',
      'neutrik-powercon-32',
      'neutrik-powercon-true1',
      'neutrik-powercon-true1-top',
      'ubiquiti-smartpower',
      'hardwired',
      'other',
    ),
  }),
  'url?': 'string.url',
})

export type PowerPortTemplate = typeof PowerPortTemplateSchema.infer

export const PrefixSchema = type({
  '_depth?': 'number.integer',
  'children?': 'number.integer',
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
  'family?': type({ label: "'IPv4' | 'IPv6'", value: '4 | 6' }),
  'id?': 'number.integer',
  'is_pool?': type('boolean').describe('All IP addresses within this prefix are considered usable'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'mark_utilized?': type('boolean').describe('Treat as 100% utilized'),
  prefix: type('string').describe('IPv4 or IPv6 network with mask'),
  'role?': NestedRoleSchema,
  'site?': NestedSiteSchema,
  'status?': type({
    label: "'Container' | 'Active' | 'Reserved' | 'Deprecated'",
    value: "'container' | 'active' | 'reserved' | 'deprecated'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
  'vlan?': NestedVLANSchema,
  'vrf?': NestedVRFSchema,
})

export type Prefix = typeof PrefixSchema.infer

export const PrefixLengthSchema = type({ prefix_length: 'number.integer' })

export type PrefixLength = typeof PrefixLengthSchema.infer

export const ProviderSchema = type({
  'account?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'asns?': type(NestedASNSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  'id?': 'number.integer',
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
})

export type Provider = typeof ProviderSchema.infer

export const ProviderNetworkSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  provider: NestedProviderSchema,
  'service_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type ProviderNetwork = typeof ProviderNetworkSchema.infer

export const RIRSchema = type({
  'aggregate_count?': 'number.integer',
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
  'id?': 'number.integer',
  'is_private?': type('boolean').describe('IP space managed by this RIR is considered private'),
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
})

export type RIR = typeof RIRSchema.infer

export const RackSchema = type({
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this rack'),
  'comments?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_count?': 'number.integer',
  'display?': 'string',
  'facility_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'location?': NestedLocationSchema,
  'max_weight?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'Maximum load capacity for the rack',
  ),
  'mounting_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'outer_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'Outer dimension of rack (depth)',
  ),
  'outer_unit?': type({ label: "'Millimeters' | 'Inches'", value: "'mm' | 'in'" }),
  'outer_width?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'Outer dimension of rack (width)',
  ),
  'powerfeed_count?': 'number.integer',
  'role?': NestedRackRoleSchema,
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  site: NestedSiteSchema,
  'status?': type({
    label: "'Reserved' | 'Available' | 'Planned' | 'Active' | 'Deprecated'",
    value: "'reserved' | 'available' | 'planned' | 'active' | 'deprecated'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'type?': type({
    label:
      "'2-post frame' | '4-post frame' | '4-post cabinet' | 'Wall-mounted frame' | 'Wall-mounted frame (vertical)' | 'Wall-mounted cabinet' | 'Wall-mounted cabinet (vertical)'",
    value:
      "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-frame-vertical' | 'wall-cabinet' | 'wall-cabinet-vertical'",
  }),
  'u_height?': type('number.integer >= 1 & number.integer <= 100').describe('Height in rack units'),
  'url?': 'string.url',
  'weight?': 'number | null',
  'weight_unit?': type({
    label: "'Kilograms' | 'Grams' | 'Pounds' | 'Ounces'",
    value: "'kg' | 'g' | 'lb' | 'oz'",
  }),
  'width?': type({
    label: "'10 inches' | '19 inches' | '21 inches' | '23 inches'",
    value: '10 | 19 | 21 | 23',
  }),
})

export type Rack = typeof RackSchema.infer

export const RackReservationSchema = type({
  'comments?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  'display?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  rack: NestedRackSchema,
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  units: type('number.integer >= 0 & number.integer <= 32767').array(),
  'url?': 'string.url',
  user: NestedUserSchema,
})

export type RackReservation = typeof RackReservationSchema.infer

export const RackRoleSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'rack_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type RackRole = typeof RackRoleSchema.infer

export const RackUnitSchema = type({
  'device?': NestedDeviceSchema,
  'display?': 'string',
  'face?': type({ label: "'Front' | 'Rear'", value: "'front' | 'rear'" }),
  'id?': 'number',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'occupied?': 'boolean',
})

export type RackUnit = typeof RackUnitSchema.infer

export const RearPortSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'module?': ComponentNestedModuleSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'positions?': 'number.integer >= 1 & number.integer <= 1024',
  'tags?': type(NestedTagSchema).array(),
  type: type({
    label: type.enumerated(
      '8P8C',
      '8P6C',
      '8P4C',
      '8P2C',
      '6P6C',
      '6P4C',
      '6P2C',
      '4P4C',
      '4P2C',
      'GG45',
      'TERA 4P',
      'TERA 2P',
      'TERA 1P',
      '110 Punch',
      'BNC',
      'F Connector',
      'N Connector',
      'MRJ21',
      'FC',
      'LC',
      'LC/PC',
      'LC/UPC',
      'LC/APC',
      'LSH',
      'LSH/PC',
      'LSH/UPC',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/PC',
      'SC/UPC',
      'SC/APC',
      'ST',
      'CS',
      'SN',
      'SMA 905',
      'SMA 906',
      'URM-P2',
      'URM-P4',
      'URM-P8',
      'Splice',
      'Other',
    ),
    value: type.enumerated(
      '8p8c',
      '8p6c',
      '8p4c',
      '8p2c',
      '6p6c',
      '6p4c',
      '6p2c',
      '4p4c',
      '4p2c',
      'gg45',
      'tera-4p',
      'tera-2p',
      'tera-1p',
      '110-punch',
      'bnc',
      'f',
      'n',
      'mrj21',
      'fc',
      'lc',
      'lc-pc',
      'lc-upc',
      'lc-apc',
      'lsh',
      'lsh-pc',
      'lsh-upc',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-pc',
      'sc-upc',
      'sc-apc',
      'st',
      'cs',
      'sn',
      'sma-905',
      'sma-906',
      'urm-p2',
      'urm-p4',
      'urm-p8',
      'splice',
      'other',
    ),
  }),
  'url?': 'string.url',
})

export type RearPort = typeof RearPortSchema.infer

export const RearPortTemplateSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': NestedDeviceTypeSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'module_type?': NestedModuleTypeSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'positions?': 'number.integer >= 1 & number.integer <= 1024',
  type: type({
    label: type.enumerated(
      '8P8C',
      '8P6C',
      '8P4C',
      '8P2C',
      '6P6C',
      '6P4C',
      '6P2C',
      '4P4C',
      '4P2C',
      'GG45',
      'TERA 4P',
      'TERA 2P',
      'TERA 1P',
      '110 Punch',
      'BNC',
      'F Connector',
      'N Connector',
      'MRJ21',
      'FC',
      'LC',
      'LC/PC',
      'LC/UPC',
      'LC/APC',
      'LSH',
      'LSH/PC',
      'LSH/UPC',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/PC',
      'SC/UPC',
      'SC/APC',
      'ST',
      'CS',
      'SN',
      'SMA 905',
      'SMA 906',
      'URM-P2',
      'URM-P4',
      'URM-P8',
      'Splice',
      'Other',
    ),
    value: type.enumerated(
      '8p8c',
      '8p6c',
      '8p4c',
      '8p2c',
      '6p6c',
      '6p4c',
      '6p2c',
      '4p4c',
      '4p2c',
      'gg45',
      'tera-4p',
      'tera-2p',
      'tera-1p',
      '110-punch',
      'bnc',
      'f',
      'n',
      'mrj21',
      'fc',
      'lc',
      'lc-pc',
      'lc-upc',
      'lc-apc',
      'lsh',
      'lsh-pc',
      'lsh-upc',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-pc',
      'sc-upc',
      'sc-apc',
      'st',
      'cs',
      'sn',
      'sma-905',
      'sma-906',
      'urm-p2',
      'urm-p4',
      'urm-p8',
      'splice',
      'other',
    ),
  }),
  'url?': 'string.url',
})

export type RearPortTemplate = typeof RearPortTemplateSchema.infer

export const RegionSchema = type({
  '_depth?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': NestedRegionSchema,
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type Region = typeof RegionSchema.infer

export const RoleSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'prefix_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'vlan_count?': 'number.integer',
  'weight?': 'number.integer >= 0 & number.integer <= 32767',
})

export type Role = typeof RoleSchema.infer

export const RouteTargetSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
    .describe('Route target value (formatted in accordance with RFC 4360)'),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
})

export type RouteTarget = typeof RouteTargetSchema.infer

export const SavedFilterSchema = type({
  content_types: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'enabled?': 'boolean',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  parameters: type({}),
  'shared?': 'boolean',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
  'user?': 'number.integer | null',
  'weight?': 'number.integer >= 0 & number.integer <= 32767',
})

export type SavedFilter = typeof SavedFilterSchema.infer

export const ServiceSchema = type({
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
  'device?': NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'ipaddresses?': type(NestedIPAddressSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  ports: type('number.integer >= 1 & number.integer <= 65535').array(),
  'protocol?': type({ label: "'TCP' | 'UDP' | 'SCTP'", value: "'tcp' | 'udp' | 'sctp'" }),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'virtual_machine?': NestedVirtualMachineSchema,
})

export type Service = typeof ServiceSchema.infer

export const ServiceTemplateSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  ports: type('number.integer >= 1 & number.integer <= 65535').array(),
  'protocol?': type({ label: "'TCP' | 'UDP' | 'SCTP'", value: "'tcp' | 'udp' | 'sctp'" }),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type ServiceTemplate = typeof ServiceTemplateSchema.infer

export const SiteSchema = type({
  'asns?': type(NestedASNSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  'device_count?': 'number.integer',
  'display?': 'string',
  'facility?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Local facility ID or description'),
  'group?': NestedSiteGroupSchema,
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'latitude?': type('number | null').describe('GPS coordinate (latitude)'),
  'longitude?': type('number | null').describe('GPS coordinate (longitude)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'physical_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'prefix_count?': 'number.integer',
  'rack_count?': 'number.integer',
  'region?': NestedRegionSchema,
  'shipping_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'status?': type({
    label: "'Planned' | 'Staging' | 'Active' | 'Decommissioning' | 'Retired'",
    value: "'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'time_zone?': 'string | null',
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
  'vlan_count?': 'number.integer',
})

export type Site = typeof SiteSchema.infer

export const SiteGroupSchema = type({
  '_depth?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': NestedSiteGroupSchema,
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type SiteGroup = typeof SiteGroupSchema.infer

export const TagSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tagged_items?': 'number.integer',
  'url?': 'string.url',
})

export type Tag = typeof TagSchema.infer

export const TenantSchema = type({
  'circuit_count?': 'number.integer',
  'cluster_count?': 'number.integer',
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
  'group?': NestedTenantGroupSchema,
  'id?': 'number.integer',
  'ipaddress_count?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'prefix_count?': 'number.integer',
  'rack_count?': 'number.integer',
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
  'vlan_count?': 'number.integer',
  'vrf_count?': 'number.integer',
})

export type Tenant = typeof TenantSchema.infer

export const TenantGroupSchema = type({
  '_depth?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': NestedTenantGroupSchema,
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'tenant_count?': 'number.integer',
  'url?': 'string.url',
})

export type TenantGroup = typeof TenantGroupSchema.infer

export const TokenSchema = type({
  'allowed_ips?': type(IPNetworkSchema).array(),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer',
  'key?': type('string').narrow(
    (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
  ),
  'last_used?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'url?': 'string.url',
  user: NestedUserSchema,
  'write_enabled?': type('boolean').describe(
    'Permit create/update/delete operations using this key',
  ),
})

export type Token = typeof TokenSchema.infer

export const UserSchema = type({
  'date_joined?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'display?': 'string',
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'groups?': type(NestedGroupSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'id?': 'number.integer',
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'is_staff?': type('boolean').describe(
    'Designates whether the user can log into this admin site.',
  ),
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'url?': 'string.url',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
})

export type User = typeof UserSchema.infer

export const VLANSchema = type({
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
  'group?': NestedVLANGroupSchema,
  'id?': 'number.integer',
  'l2vpn_termination?': NestedL2VPNTerminationSchema,
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'prefix_count?': 'number.integer',
  'role?': NestedRoleSchema,
  'site?': NestedSiteSchema,
  'status?': type({
    label: "'Active' | 'Reserved' | 'Deprecated'",
    value: "'active' | 'reserved' | 'deprecated'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
  vid: 'number.integer >= 1 & number.integer <= 4094',
})

export type VLAN = typeof VLANSchema.infer

export const VLANGroupSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'max_vid?': type('number.integer >= 1 & number.integer <= 4094').describe(
    'Highest permissible ID of a child VLAN',
  ),
  'min_vid?': type('number.integer >= 1 & number.integer <= 4094').describe(
    'Lowest permissible ID of a child VLAN',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'scope?': type({}),
  'scope_id?': 'number.integer | null',
  'scope_type?': 'string | null',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'vlan_count?': 'number.integer',
})

export type VLANGroup = typeof VLANGroupSchema.infer

export const VMInterfaceSchema = type({
  'bridge?': NestedVMInterfaceSchema,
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
  'id?': 'number.integer',
  'l2vpn_termination?': NestedL2VPNTerminationSchema,
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'mac_address?': 'string | null',
  'mode?': type({
    label: "'Access' | 'Tagged' | 'Tagged (All)'",
    value: "'access' | 'tagged' | 'tagged-all'",
  }),
  'mtu?': 'number.integer >= 1 & number.integer <= 65536 | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'parent?': NestedVMInterfaceSchema,
  'tagged_vlans?': type(NestedVLANSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tags?': type(NestedTagSchema).array(),
  'untagged_vlan?': NestedVLANSchema,
  'url?': 'string.url',
  virtual_machine: NestedVirtualMachineSchema,
  'vrf?': NestedVRFSchema,
})

export type VMInterface = typeof VMInterfaceSchema.infer

export const VRFSchema = type({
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
  'enforce_unique?': type('boolean').describe(
    'Prevent duplicate prefixes/IP addresses within this VRF',
  ),
  'export_targets?': type(NestedRouteTargetSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'id?': 'number.integer',
  'import_targets?': type(NestedRouteTargetSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'ipaddress_count?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'prefix_count?': 'number.integer',
  'rd?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
    ),
  )
    .or('null')
    .describe('Unique route distinguisher (as defined in RFC 4364)'),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
})

export type VRF = typeof VRFSchema.infer

export const VirtualChassisSchema = type({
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
  'domain?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'master?': NestedDeviceSchema,
  'member_count?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type VirtualChassis = typeof VirtualChassisSchema.infer

export const VirtualDeviceContextSchema = type({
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
  device: NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'identifier?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'Numeric identifier unique to the parent device',
  ),
  'interface_count?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'primary_ip?': NestedIPAddressSchema,
  'primary_ip4?': NestedIPAddressSchema,
  'primary_ip6?': NestedIPAddressSchema,
  status: "'active' | 'planned' | 'offline'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
})

export type VirtualDeviceContext = typeof VirtualDeviceContextSchema.infer

export const VirtualMachineWithConfigContextSchema = type({
  'cluster?': NestedClusterSchema,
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
  'device?': NestedDeviceSchema,
  'disk?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'display?': 'string',
  'id?': 'number.integer',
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
  'platform?': NestedPlatformSchema,
  'primary_ip?': NestedIPAddressSchema,
  'primary_ip4?': NestedIPAddressSchema,
  'primary_ip6?': NestedIPAddressSchema,
  'role?': NestedDeviceRoleSchema,
  'site?': NestedSiteSchema,
  'status?': type({
    label: "'Offline' | 'Active' | 'Planned' | 'Staged' | 'Failed' | 'Decommissioning'",
    value: "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
  'vcpus?': 'number >= 0.01 | null',
})

export type VirtualMachineWithConfigContext = typeof VirtualMachineWithConfigContextSchema.infer

export const WebhookSchema = type({
  'additional_headers?': type('string').describe(
    'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
  ),
  'body_template?': type('string').describe(
    'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
  ),
  'ca_file_path?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  )
    .or('null')
    .describe(
      'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
    ),
  'conditions?': type(type({}))
    .or('null')
    .describe('A set of conditions which determine whether the webhook will be generated.'),
  content_types: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display?': 'string',
  'enabled?': 'boolean',
  'http_content_type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
    ),
  'http_method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  payload_url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
    ),
  'secret?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
    ),
  'ssl_verification?': type('boolean').describe(
    'Enable SSL certificate verification. Disable with caution!',
  ),
  'type_create?': type('boolean').describe('Call this webhook when a matching object is created.'),
  'type_delete?': type('boolean').describe('Call this webhook when a matching object is deleted.'),
  'type_update?': type('boolean').describe('Call this webhook when a matching object is updated.'),
  'url?': 'string.url',
})

export type Webhook = typeof WebhookSchema.infer

export const WirelessLANSchema = type({
  'auth_cipher?': type({ label: "'Auto' | 'TKIP' | 'AES'", value: "'auto' | 'tkip' | 'aes'" }),
  'auth_psk?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'auth_type?': type({
    label: "'Open' | 'WEP' | 'WPA Personal (PSK)' | 'WPA Enterprise'",
    value: "'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'",
  }),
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
  'group?': NestedWirelessLANGroupSchema,
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  ssid: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  'status?': type({
    label: "'Active' | 'Reserved' | 'Disabled' | 'Deprecated'",
    value: "'active' | 'reserved' | 'disabled' | 'deprecated'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
  'vlan?': NestedVLANSchema,
})

export type WirelessLAN = typeof WirelessLANSchema.infer

export const WirelessLANGroupSchema = type({
  '_depth?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': NestedWirelessLANGroupSchema,
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'wirelesslan_count?': 'number.integer',
})

export type WirelessLANGroup = typeof WirelessLANGroupSchema.infer

export const WirelessLinkSchema = type({
  'auth_cipher?': type({ label: "'Auto' | 'TKIP' | 'AES'", value: "'auto' | 'tkip' | 'aes'" }),
  'auth_psk?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'auth_type?': type({
    label: "'Open' | 'WEP' | 'WPA Personal (PSK)' | 'WPA Enterprise'",
    value: "'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'",
  }),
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
  'id?': 'number.integer',
  interface_a: NestedInterfaceSchema,
  interface_b: NestedInterfaceSchema,
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ssid?': type('string').narrow(
    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
  ),
  'status?': type({
    label: "'Connected' | 'Planned' | 'Decommissioning'",
    value: "'connected' | 'planned' | 'decommissioning'",
  }),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': NestedTenantSchema,
  'url?': 'string.url',
})

export type WirelessLink = typeof WirelessLinkSchema.infer

export const WritableASNSchema = type({
  asn: type('number.integer >= 1 & number.integer <= 4294967295').describe(
    '32-bit autonomous system number',
  ),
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'provider_count?': 'number.integer',
  rir: 'number.integer',
  'site_count?': 'number.integer',
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
})

export type WritableASN = typeof WritableASNSchema.infer

export const WritableAggregateSchema = type({
  'comments?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'date_added?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'family?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  prefix: 'string',
  rir: 'number.integer',
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
})

export type WritableAggregate = typeof WritableAggregateSchema.infer

export const WritableAvailableIPSchema = type({
  'address?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'family?': 'number.integer',
})

export type WritableAvailableIP = typeof WritableAvailableIPSchema.infer

export const WritableCableSchema = type({
  'a_terminations?': type(GenericObjectSchema).array(),
  'b_terminations?': type(GenericObjectSchema).array(),
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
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
  'id?': 'number.integer',
  'label?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'length?': 'number | null',
  'length_unit?': "'km' | 'm' | 'cm' | 'mi' | 'ft' | 'in'",
  'status?': "'connected' | 'planned' | 'decommissioning'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'type?': type.enumerated(
    'cat3',
    'cat5',
    'cat5e',
    'cat6',
    'cat6a',
    'cat7',
    'cat7a',
    'cat8',
    'dac-active',
    'dac-passive',
    'mrj21-trunk',
    'coaxial',
    'mmf',
    'mmf-om1',
    'mmf-om2',
    'mmf-om3',
    'mmf-om4',
    'mmf-om5',
    'smf',
    'smf-os1',
    'smf-os2',
    'aoc',
    'power',
  ),
  'url?': 'string.url',
})

export type WritableCable = typeof WritableCableSchema.infer

export const WritableCircuitSchema = type({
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
  'id?': 'number.integer',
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
})

export type WritableCircuit = typeof WritableCircuitSchema.infer

export const WritableCircuitTerminationSchema = type({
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
  'id?': 'number.integer',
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
  'upstream_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'Upstream speed, if different from port speed',
  ),
  'url?': 'string.url',
  'xconnect_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
})

export type WritableCircuitTermination = typeof WritableCircuitTerminationSchema.infer

export const WritableClusterSchema = type({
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
  'id?': 'number.integer',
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
})

export type WritableCluster = typeof WritableClusterSchema.infer

export const WritableConfigContextSchema = type({
  'cluster_groups?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'cluster_types?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'clusters?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  data: type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_types?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'display?': 'string',
  'id?': 'number.integer',
  'is_active?': 'boolean',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'locations?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'platforms?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'regions?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'roles?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'site_groups?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'sites?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'tags?': type(type('string').and(/^[-\w]+$/))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tenant_groups?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'tenants?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'url?': 'string.url',
  'weight?': 'number.integer >= 0 & number.integer <= 32767',
})

export type WritableConfigContext = typeof WritableConfigContextSchema.infer

export const WritableConsolePortSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'module?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'speed?': type('1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | null').describe(
    'Port speed in bits per second',
  ),
  'tags?': type(NestedTagSchema).array(),
  'type?': type(
    "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
  ).describe('Physical port type'),
  'url?': 'string.url',
})

export type WritableConsolePort = typeof WritableConsolePortSchema.infer

export const WritableConsolePortTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': 'number.integer | null',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'module_type?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'type?':
    "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
  'url?': 'string.url',
})

export type WritableConsolePortTemplate = typeof WritableConsolePortTemplateSchema.infer

export const WritableConsoleServerPortSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'module?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'speed?': type('1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | null').describe(
    'Port speed in bits per second',
  ),
  'tags?': type(NestedTagSchema).array(),
  'type?': type(
    "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
  ).describe('Physical port type'),
  'url?': 'string.url',
})

export type WritableConsoleServerPort = typeof WritableConsoleServerPortSchema.infer

export const WritableConsoleServerPortTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': 'number.integer | null',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'module_type?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'type?':
    "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
  'url?': 'string.url',
})

export type WritableConsoleServerPortTemplate = typeof WritableConsoleServerPortTemplateSchema.infer

export const WritableContactSchema = type({
  'address?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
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
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'group?': 'number.integer | null',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'link?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'tags?': type(NestedTagSchema).array(),
  'title?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'url?': 'string.url',
})

export type WritableContact = typeof WritableContactSchema.infer

export const WritableContactAssignmentSchema = type({
  contact: 'number.integer',
  content_type: 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'object?': type({}),
  object_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  'priority?': "'primary' | 'secondary' | 'tertiary' | 'inactive'",
  role: 'number.integer',
  'url?': 'string.url',
})

export type WritableContactAssignment = typeof WritableContactAssignmentSchema.infer

export const WritableContactGroupSchema = type({
  '_depth?': 'number.integer',
  'contact_count?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': 'number.integer | null',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableContactGroup = typeof WritableContactGroupSchema.infer

export const WritableCreateAvailableVLANSchema = type({
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'role?': 'number.integer | null',
  'site?': 'number.integer | null',
  'status?': "'active' | 'reserved' | 'deprecated'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
})

export type WritableCreateAvailableVLAN = typeof WritableCreateAvailableVLANSchema.infer

export const WritableCustomFieldSchema = type({
  'choices?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    ).array(),
  )
    .or('null')
    .describe('Comma-separated list of available choices (for selection fields)'),
  content_types: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'data_type?': 'string',
  'default?': type(type({}))
    .or('null')
    .describe(
      'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
    ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'filter_logic?': type("'disabled' | 'loose' | 'exact'").describe(
    'Loose matches any instance of a given string; exact matches the entire field.',
  ),
  'group_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Custom fields within the same group will be displayed together'),
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      "Name of the field as displayed to users (if not provided, the field's name will be used)",
    ),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .and(/^[a-z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Internal field name'),
  'object_type?': 'string',
  'required?': type('boolean').describe(
    'If true, this field is required when creating new objects or editing an existing object.',
  ),
  'search_weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
    'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
  ),
  'type?': type(
    "'text' | 'longtext' | 'integer' | 'decimal' | 'boolean' | 'date' | 'url' | 'json' | 'select' | 'multiselect' | 'object' | 'multiobject'",
  ).describe('The type of data this custom field holds'),
  'ui_visibility?': type("'read-write' | 'read-only' | 'hidden'").describe(
    'Specifies the visibility of custom field in the UI',
  ),
  'url?': 'string.url',
  'validation_maximum?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Maximum allowed value (for numeric fields)'),
  'validation_minimum?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Minimum allowed value (for numeric fields)'),
  'validation_regex?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
    ),
  'weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
    'Fields with higher weights appear lower in a form.',
  ),
})

export type WritableCustomField = typeof WritableCustomFieldSchema.infer

export const WritableDeviceBaySchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'installed_device?': 'number.integer | null',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableDeviceBay = typeof WritableDeviceBaySchema.infer

export const WritableDeviceBayTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device_type: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'url?': 'string.url',
})

export type WritableDeviceBayTemplate = typeof WritableDeviceBayTemplateSchema.infer

export const WritableDeviceTypeSchema = type({
  'airflow?':
    "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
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
  'front_image?': 'string.url',
  'id?': 'number.integer',
  'is_full_depth?': type('boolean').describe('Device consumes both front and rear rack faces'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  manufacturer: 'number.integer',
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'part_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Discrete part number (optional)'),
  'rear_image?': 'string.url',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'subdevice_role?': type("'parent' | 'child'").describe(
    'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
  ),
  'tags?': type(NestedTagSchema).array(),
  'u_height?': 'number >= 0',
  'url?': 'string.url',
  'weight?': 'number | null',
  'weight_unit?': "'kg' | 'g' | 'lb' | 'oz'",
})

export type WritableDeviceType = typeof WritableDeviceTypeSchema.infer

export const WritableDeviceWithConfigContextSchema = type({
  'airflow?':
    "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this device'),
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
  device_role: 'number.integer',
  device_type: 'number.integer',
  'display?': 'string',
  'face?': "'front' | 'rear'",
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'local_context_data?': type(type({})).or('null'),
  'location?': 'number.integer | null',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  ).or('null'),
  'parent_device?': NestedDeviceSchema,
  'platform?': 'number.integer | null',
  'position?': 'number >= 0.5 | null',
  'primary_ip?': 'string',
  'primary_ip4?': 'number.integer | null',
  'primary_ip6?': 'number.integer | null',
  'rack?': 'number.integer | null',
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  site: 'number.integer',
  'status?':
    "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'inventory' | 'decommissioning'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
  'vc_position?': 'number.integer >= 0 & number.integer <= 255 | null',
  'vc_priority?': 'number.integer >= 0 & number.integer <= 255 | null',
  'virtual_chassis?': 'number.integer | null',
})

export type WritableDeviceWithConfigContext = typeof WritableDeviceWithConfigContextSchema.infer

export const WritableFHRPGroupAssignmentSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display?': 'string',
  group: 'number.integer',
  'id?': 'number.integer',
  'interface?': type({}),
  interface_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  interface_type: 'string',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  priority: 'number.integer >= 0 & number.integer <= 255',
  'url?': 'string.url',
})

export type WritableFHRPGroupAssignment = typeof WritableFHRPGroupAssignmentSchema.infer

export const WritableFrontPortSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'module?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  rear_port: 'number.integer',
  'rear_port_position?': 'number.integer >= 1 & number.integer <= 1024',
  'tags?': type(NestedTagSchema).array(),
  type: type.enumerated(
    '8p8c',
    '8p6c',
    '8p4c',
    '8p2c',
    '6p6c',
    '6p4c',
    '6p2c',
    '4p4c',
    '4p2c',
    'gg45',
    'tera-4p',
    'tera-2p',
    'tera-1p',
    '110-punch',
    'bnc',
    'f',
    'n',
    'mrj21',
    'fc',
    'lc',
    'lc-pc',
    'lc-upc',
    'lc-apc',
    'lsh',
    'lsh-pc',
    'lsh-upc',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-pc',
    'sc-upc',
    'sc-apc',
    'st',
    'cs',
    'sn',
    'sma-905',
    'sma-906',
    'urm-p2',
    'urm-p4',
    'urm-p8',
    'splice',
    'other',
  ),
  'url?': 'string.url',
})

export type WritableFrontPort = typeof WritableFrontPortSchema.infer

export const WritableFrontPortTemplateSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': 'number.integer | null',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'module_type?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  rear_port: 'number.integer',
  'rear_port_position?': 'number.integer >= 1 & number.integer <= 1024',
  type: type.enumerated(
    '8p8c',
    '8p6c',
    '8p4c',
    '8p2c',
    '6p6c',
    '6p4c',
    '6p2c',
    '4p4c',
    '4p2c',
    'gg45',
    'tera-4p',
    'tera-2p',
    'tera-1p',
    '110-punch',
    'bnc',
    'f',
    'n',
    'mrj21',
    'fc',
    'lc',
    'lc-pc',
    'lc-upc',
    'lc-apc',
    'lsh',
    'lsh-pc',
    'lsh-upc',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-pc',
    'sc-upc',
    'sc-apc',
    'st',
    'cs',
    'sn',
    'sma-905',
    'sma-906',
    'urm-p2',
    'urm-p4',
    'urm-p8',
    'splice',
    'other',
  ),
  'url?': 'string.url',
})

export type WritableFrontPortTemplate = typeof WritableFrontPortTemplateSchema.infer

export const WritableIPAddressSchema = type({
  address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'assigned_object?': type({}),
  'assigned_object_id?': 'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
  'assigned_object_type?': 'string | null',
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
  'dns_name?': type('string')
    .and(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Hostname or FQDN (not case-sensitive)'),
  'family?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'nat_inside?': type('number.integer | null').describe(
    'The IP for which this address is the "outside" IP',
  ),
  'nat_outside?': type(NestedIPAddressSchema).array(),
  'role?': type(
    "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
  ).describe('The functional role of this IP'),
  'status?': type("'active' | 'reserved' | 'deprecated' | 'dhcp' | 'slaac'").describe(
    'The operational status of this IP',
  ),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
  'vrf?': 'number.integer | null',
})

export type WritableIPAddress = typeof WritableIPAddressSchema.infer

export const WritableIPRangeSchema = type({
  'children?': 'number.integer',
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
  end_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'family?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'role?': type('number.integer | null').describe('The primary function of this range'),
  'size?': 'number.integer',
  start_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'status?': type("'active' | 'reserved' | 'deprecated'").describe(
    'Operational status of this range',
  ),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
  'vrf?': 'number.integer | null',
})

export type WritableIPRange = typeof WritableIPRangeSchema.infer

export const WritableInterfaceSchema = type({
  '_occupied?': 'boolean',
  'bridge?': 'number.integer | null',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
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
  device: 'number.integer',
  'display?': 'string',
  'duplex?': "'half' | 'full' | 'auto' | null",
  'enabled?': 'boolean',
  'id?': 'number.integer',
  'l2vpn_termination?': 'string',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'lag?': 'number.integer | null',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'link_peers?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the link termination model.\n'),
  'link_peers_type?': 'string',
  'mac_address?': 'string | null',
  'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
  'mgmt_only?': type('boolean').describe('This interface is used only for out-of-band management'),
  'mode?': "'access' | 'tagged' | 'tagged-all'",
  'module?': 'number.integer | null',
  'mtu?': 'number.integer >= 1 & number.integer <= 65536 | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'parent?': 'number.integer | null',
  'poe_mode?': "'pd' | 'pse'",
  'poe_type?':
    "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
  'rf_channel?': type.enumerated(
    '2.4g-1-2412-22',
    '2.4g-2-2417-22',
    '2.4g-3-2422-22',
    '2.4g-4-2427-22',
    '2.4g-5-2432-22',
    '2.4g-6-2437-22',
    '2.4g-7-2442-22',
    '2.4g-8-2447-22',
    '2.4g-9-2452-22',
    '2.4g-10-2457-22',
    '2.4g-11-2462-22',
    '2.4g-12-2467-22',
    '2.4g-13-2472-22',
    '5g-32-5160-20',
    '5g-34-5170-40',
    '5g-36-5180-20',
    '5g-38-5190-40',
    '5g-40-5200-20',
    '5g-42-5210-80',
    '5g-44-5220-20',
    '5g-46-5230-40',
    '5g-48-5240-20',
    '5g-50-5250-160',
    '5g-52-5260-20',
    '5g-54-5270-40',
    '5g-56-5280-20',
    '5g-58-5290-80',
    '5g-60-5300-20',
    '5g-62-5310-40',
    '5g-64-5320-20',
    '5g-100-5500-20',
    '5g-102-5510-40',
    '5g-104-5520-20',
    '5g-106-5530-80',
    '5g-108-5540-20',
    '5g-110-5550-40',
    '5g-112-5560-20',
    '5g-114-5570-160',
    '5g-116-5580-20',
    '5g-118-5590-40',
    '5g-120-5600-20',
    '5g-122-5610-80',
    '5g-124-5620-20',
    '5g-126-5630-40',
    '5g-128-5640-20',
    '5g-132-5660-20',
    '5g-134-5670-40',
    '5g-136-5680-20',
    '5g-138-5690-80',
    '5g-140-5700-20',
    '5g-142-5710-40',
    '5g-144-5720-20',
    '5g-149-5745-20',
    '5g-151-5755-40',
    '5g-153-5765-20',
    '5g-155-5775-80',
    '5g-157-5785-20',
    '5g-159-5795-40',
    '5g-161-5805-20',
    '5g-163-5815-160',
    '5g-165-5825-20',
    '5g-167-5835-40',
    '5g-169-5845-20',
    '5g-171-5855-80',
    '5g-173-5865-20',
    '5g-175-5875-40',
    '5g-177-5885-20',
    '6g-1-5955-20',
    '6g-3-5965-40',
    '6g-5-5975-20',
    '6g-7-5985-80',
    '6g-9-5995-20',
    '6g-11-6005-40',
    '6g-13-6015-20',
    '6g-15-6025-160',
    '6g-17-6035-20',
    '6g-19-6045-40',
    '6g-21-6055-20',
    '6g-23-6065-80',
    '6g-25-6075-20',
    '6g-27-6085-40',
    '6g-29-6095-20',
    '6g-31-6105-320',
    '6g-33-6115-20',
    '6g-35-6125-40',
    '6g-37-6135-20',
    '6g-39-6145-80',
    '6g-41-6155-20',
    '6g-43-6165-40',
    '6g-45-6175-20',
    '6g-47-6185-160',
    '6g-49-6195-20',
    '6g-51-6205-40',
    '6g-53-6215-20',
    '6g-55-6225-80',
    '6g-57-6235-20',
    '6g-59-6245-40',
    '6g-61-6255-20',
    '6g-65-6275-20',
    '6g-67-6285-40',
    '6g-69-6295-20',
    '6g-71-6305-80',
    '6g-73-6315-20',
    '6g-75-6325-40',
    '6g-77-6335-20',
    '6g-79-6345-160',
    '6g-81-6355-20',
    '6g-83-6365-40',
    '6g-85-6375-20',
    '6g-87-6385-80',
    '6g-89-6395-20',
    '6g-91-6405-40',
    '6g-93-6415-20',
    '6g-95-6425-320',
    '6g-97-6435-20',
    '6g-99-6445-40',
    '6g-101-6455-20',
    '6g-103-6465-80',
    '6g-105-6475-20',
    '6g-107-6485-40',
    '6g-109-6495-20',
    '6g-111-6505-160',
    '6g-113-6515-20',
    '6g-115-6525-40',
    '6g-117-6535-20',
    '6g-119-6545-80',
    '6g-121-6555-20',
    '6g-123-6565-40',
    '6g-125-6575-20',
    '6g-129-6595-20',
    '6g-131-6605-40',
    '6g-133-6615-20',
    '6g-135-6625-80',
    '6g-137-6635-20',
    '6g-139-6645-40',
    '6g-141-6655-20',
    '6g-143-6665-160',
    '6g-145-6675-20',
    '6g-147-6685-40',
    '6g-149-6695-20',
    '6g-151-6705-80',
    '6g-153-6715-20',
    '6g-155-6725-40',
    '6g-157-6735-20',
    '6g-159-6745-320',
    '6g-161-6755-20',
    '6g-163-6765-40',
    '6g-165-6775-20',
    '6g-167-6785-80',
    '6g-169-6795-20',
    '6g-171-6805-40',
    '6g-173-6815-20',
    '6g-175-6825-160',
    '6g-177-6835-20',
    '6g-179-6845-40',
    '6g-181-6855-20',
    '6g-183-6865-80',
    '6g-185-6875-20',
    '6g-187-6885-40',
    '6g-189-6895-20',
    '6g-193-6915-20',
    '6g-195-6925-40',
    '6g-197-6935-20',
    '6g-199-6945-80',
    '6g-201-6955-20',
    '6g-203-6965-40',
    '6g-205-6975-20',
    '6g-207-6985-160',
    '6g-209-6995-20',
    '6g-211-7005-40',
    '6g-213-7015-20',
    '6g-215-7025-80',
    '6g-217-7035-20',
    '6g-219-7045-40',
    '6g-221-7055-20',
    '6g-225-7075-20',
    '6g-227-7085-40',
    '6g-229-7095-20',
    '6g-233-7115-20',
    '60g-1-58320-2160',
    '60g-2-60480-2160',
    '60g-3-62640-2160',
    '60g-4-64800-2160',
    '60g-5-66960-2160',
    '60g-6-69120-2160',
    '60g-9-59400-4320',
    '60g-10-61560-4320',
    '60g-11-63720-4320',
    '60g-12-65880-4320',
    '60g-13-68040-4320',
    '60g-17-60480-6480',
    '60g-18-62640-6480',
    '60g-19-64800-6480',
    '60g-20-66960-6480',
    '60g-25-61560-6480',
    '60g-26-63720-6480',
    '60g-27-65880-6480',
  ),
  'rf_channel_frequency?': 'number | null',
  'rf_channel_width?': 'number | null',
  'rf_role?': "'ap' | 'station'",
  'speed?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'tagged_vlans?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'tags?': type(NestedTagSchema).array(),
  'tx_power?': 'number.integer >= 0 & number.integer <= 127 | null',
  type: type.enumerated(
    'virtual',
    'bridge',
    'lag',
    '100base-fx',
    '100base-lfx',
    '100base-tx',
    '100base-t1',
    '1000base-t',
    '2.5gbase-t',
    '5gbase-t',
    '10gbase-t',
    '10gbase-cx4',
    '1000base-x-gbic',
    '1000base-x-sfp',
    '10gbase-x-sfpp',
    '10gbase-x-xfp',
    '10gbase-x-xenpak',
    '10gbase-x-x2',
    '25gbase-x-sfp28',
    '50gbase-x-sfp56',
    '40gbase-x-qsfpp',
    '50gbase-x-sfp28',
    '100gbase-x-cfp',
    '100gbase-x-cfp2',
    '200gbase-x-cfp2',
    '100gbase-x-cfp4',
    '100gbase-x-cpak',
    '100gbase-x-qsfp28',
    '200gbase-x-qsfp56',
    '400gbase-x-qsfpdd',
    '400gbase-x-osfp',
    '800gbase-x-qsfpdd',
    '800gbase-x-osfp',
    '1000base-kx',
    '10gbase-kr',
    '10gbase-kx4',
    '25gbase-kr',
    '40gbase-kr4',
    '50gbase-kr',
    '100gbase-kp4',
    '100gbase-kr2',
    '100gbase-kr4',
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
    'ieee802.11ay',
    'ieee802.15.1',
    'other-wireless',
    'gsm',
    'cdma',
    'lte',
    'sonet-oc3',
    'sonet-oc12',
    'sonet-oc48',
    'sonet-oc192',
    'sonet-oc768',
    'sonet-oc1920',
    'sonet-oc3840',
    '1gfc-sfp',
    '2gfc-sfp',
    '4gfc-sfp',
    '8gfc-sfpp',
    '16gfc-sfpp',
    '32gfc-sfp28',
    '64gfc-qsfpp',
    '128gfc-qsfp28',
    'infiniband-sdr',
    'infiniband-ddr',
    'infiniband-qdr',
    'infiniband-fdr10',
    'infiniband-fdr',
    'infiniband-edr',
    'infiniband-hdr',
    'infiniband-ndr',
    'infiniband-xdr',
    't1',
    'e1',
    't3',
    'e3',
    'xdsl',
    'docsis',
    'gpon',
    'xg-pon',
    'xgs-pon',
    'ng-pon2',
    'epon',
    '10g-epon',
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'cisco-stackwise-80',
    'cisco-stackwise-160',
    'cisco-stackwise-320',
    'cisco-stackwise-480',
    'cisco-stackwise-1t',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ),
  'untagged_vlan?': 'number.integer | null',
  'url?': 'string.url',
  vdcs: type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'vrf?': 'number.integer | null',
  'wireless_lans?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'wireless_link?': 'number.integer | null',
  'wwn?': type('string | null').describe('64-bit World Wide Name'),
})

export type WritableInterface = typeof WritableInterfaceSchema.infer

export const WritableInterfaceTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': 'number.integer | null',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'mgmt_only?': 'boolean',
  'module_type?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'poe_mode?': "'pd' | 'pse'",
  'poe_type?':
    "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
  type: type.enumerated(
    'virtual',
    'bridge',
    'lag',
    '100base-fx',
    '100base-lfx',
    '100base-tx',
    '100base-t1',
    '1000base-t',
    '2.5gbase-t',
    '5gbase-t',
    '10gbase-t',
    '10gbase-cx4',
    '1000base-x-gbic',
    '1000base-x-sfp',
    '10gbase-x-sfpp',
    '10gbase-x-xfp',
    '10gbase-x-xenpak',
    '10gbase-x-x2',
    '25gbase-x-sfp28',
    '50gbase-x-sfp56',
    '40gbase-x-qsfpp',
    '50gbase-x-sfp28',
    '100gbase-x-cfp',
    '100gbase-x-cfp2',
    '200gbase-x-cfp2',
    '100gbase-x-cfp4',
    '100gbase-x-cpak',
    '100gbase-x-qsfp28',
    '200gbase-x-qsfp56',
    '400gbase-x-qsfpdd',
    '400gbase-x-osfp',
    '800gbase-x-qsfpdd',
    '800gbase-x-osfp',
    '1000base-kx',
    '10gbase-kr',
    '10gbase-kx4',
    '25gbase-kr',
    '40gbase-kr4',
    '50gbase-kr',
    '100gbase-kp4',
    '100gbase-kr2',
    '100gbase-kr4',
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
    'ieee802.11ay',
    'ieee802.15.1',
    'other-wireless',
    'gsm',
    'cdma',
    'lte',
    'sonet-oc3',
    'sonet-oc12',
    'sonet-oc48',
    'sonet-oc192',
    'sonet-oc768',
    'sonet-oc1920',
    'sonet-oc3840',
    '1gfc-sfp',
    '2gfc-sfp',
    '4gfc-sfp',
    '8gfc-sfpp',
    '16gfc-sfpp',
    '32gfc-sfp28',
    '64gfc-qsfpp',
    '128gfc-qsfp28',
    'infiniband-sdr',
    'infiniband-ddr',
    'infiniband-qdr',
    'infiniband-fdr10',
    'infiniband-fdr',
    'infiniband-edr',
    'infiniband-hdr',
    'infiniband-ndr',
    'infiniband-xdr',
    't1',
    'e1',
    't3',
    'e3',
    'xdsl',
    'docsis',
    'gpon',
    'xg-pon',
    'xgs-pon',
    'ng-pon2',
    'epon',
    '10g-epon',
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'cisco-stackwise-80',
    'cisco-stackwise-160',
    'cisco-stackwise-320',
    'cisco-stackwise-480',
    'cisco-stackwise-1t',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ),
  'url?': 'string.url',
})

export type WritableInterfaceTemplate = typeof WritableInterfaceTemplateSchema.infer

export const WritableInventoryItemSchema = type({
  '_depth?': 'number.integer',
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this item'),
  'component?': type({}),
  'component_id?': 'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
  'component_type?': 'string | null',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'discovered?': type('boolean').describe('This item was automatically discovered'),
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'manufacturer?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'parent?': 'number.integer | null',
  'part_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Manufacturer-assigned part identifier'),
  'role?': 'number.integer | null',
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableInventoryItem = typeof WritableInventoryItemSchema.infer

export const WritableInventoryItemTemplateSchema = type({
  '_depth?': 'number.integer',
  'component?': type({}),
  'component_id?': 'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
  'component_type?': 'string | null',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device_type: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'manufacturer?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'parent?': 'number.integer | null',
  'part_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Manufacturer-assigned part identifier'),
  'role?': 'number.integer | null',
  'url?': 'string.url',
})

export type WritableInventoryItemTemplate = typeof WritableInventoryItemTemplateSchema.infer

export const WritableJournalEntrySchema = type({
  'assigned_object?': type({}),
  assigned_object_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  assigned_object_type: 'string',
  comments: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_by?': 'number.integer | null',
  'custom_fields?': type({}),
  'display?': 'string',
  'id?': 'number.integer',
  'kind?': "'info' | 'success' | 'warning' | 'danger'",
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableJournalEntry = typeof WritableJournalEntrySchema.infer

export const WritableL2VPNSchema = type({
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
  'export_targets?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'id?': 'number.integer',
  'identifier?':
    'number.integer >= -9223372036854776000 & number.integer <= 9223372036854776000 | null',
  'import_targets?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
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
  'tenant?': 'number.integer | null',
  type: "'vpws' | 'vpls' | 'vxlan' | 'vxlan-evpn' | 'mpls-evpn' | 'pbb-evpn' | 'epl' | 'evpl' | 'ep-lan' | 'evp-lan' | 'ep-tree' | 'evp-tree'",
  'url?': 'string.url',
})

export type WritableL2VPN = typeof WritableL2VPNSchema.infer

export const WritableL2VPNTerminationSchema = type({
  'assigned_object?': type({}),
  assigned_object_id: 'number.integer >= 0 & number.integer <= 9223372036854776000',
  assigned_object_type: 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'display?': 'string',
  'id?': 'number.integer',
  l2vpn: 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableL2VPNTermination = typeof WritableL2VPNTerminationSchema.infer

export const WritableLocationSchema = type({
  '_depth?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': 'number.integer | null',
  'rack_count?': 'number.integer',
  site: 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'status?': "'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
})

export type WritableLocation = typeof WritableLocationSchema.infer

export const WritableModuleSchema = type({
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this device'),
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
  device: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  module_bay: 'number.integer',
  module_type: 'number.integer',
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'status?': "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableModule = typeof WritableModuleSchema.infer

export const WritableModuleBaySchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  installed_module: 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'position?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Identifier to reference when renaming installed components'),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableModuleBay = typeof WritableModuleBaySchema.infer

export const WritableModuleBayTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device_type: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'position?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Identifier to reference when renaming installed components'),
  'url?': 'string.url',
})

export type WritableModuleBayTemplate = typeof WritableModuleBayTemplateSchema.infer

export const WritableModuleTypeSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  manufacturer: 'number.integer',
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'part_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Discrete part number (optional)'),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'weight?': 'number | null',
  'weight_unit?': "'kg' | 'g' | 'lb' | 'oz'",
})

export type WritableModuleType = typeof WritableModuleTypeSchema.infer

export const WritableObjectPermissionSchema = type({
  actions: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  )
    .array()
    .describe('The list of actions granted by this permission'),
  'constraints?': type(type({}))
    .or('null')
    .describe('Queryset filter matching the applicable objects of the selected type(s)'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'enabled?': 'boolean',
  'groups?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  object_types: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'url?': 'string.url',
  'users?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
})

export type WritableObjectPermission = typeof WritableObjectPermissionSchema.infer

export const WritablePlatformSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'manufacturer?': type('number.integer | null').describe(
    'Optionally limit this platform to devices of a certain manufacturer',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'napalm_args?': type(type({}))
    .or('null')
    .describe('Additional arguments to pass when initiating the NAPALM driver (JSON format)'),
  'napalm_driver?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the NAPALM driver to use when interacting with devices'),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
})

export type WritablePlatform = typeof WritablePlatformSchema.infer

export const WritablePowerFeedSchema = type({
  '_occupied?': 'boolean',
  'amperage?': 'number.integer >= 1 & number.integer <= 32767',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'comments?': 'string',
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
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
  'id?': 'number.integer',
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
  'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum permissible draw (percentage)',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'phase?': "'single-phase' | 'three-phase'",
  power_panel: 'number.integer',
  'rack?': 'number.integer | null',
  'status?': "'offline' | 'active' | 'planned' | 'failed'",
  'supply?': "'ac' | 'dc'",
  'tags?': type(NestedTagSchema).array(),
  'type?': "'primary' | 'redundant'",
  'url?': 'string.url',
  'voltage?': 'number.integer >= -32768 & number.integer <= 32767',
})

export type WritablePowerFeed = typeof WritablePowerFeedSchema.infer

export const WritablePowerOutletSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'display?': 'string',
  'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'module?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'power_port?': 'number.integer | null',
  'tags?': type(NestedTagSchema).array(),
  'type?': type
    .enumerated(
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
      'iec-60320-c21',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15r',
      'nema-5-15r',
      'nema-5-20r',
      'nema-5-30r',
      'nema-5-50r',
      'nema-6-15r',
      'nema-6-20r',
      'nema-6-30r',
      'nema-6-50r',
      'nema-10-30r',
      'nema-10-50r',
      'nema-14-20r',
      'nema-14-30r',
      'nema-14-50r',
      'nema-14-60r',
      'nema-15-15r',
      'nema-15-20r',
      'nema-15-30r',
      'nema-15-50r',
      'nema-15-60r',
      'nema-l1-15r',
      'nema-l5-15r',
      'nema-l5-20r',
      'nema-l5-30r',
      'nema-l5-50r',
      'nema-l6-15r',
      'nema-l6-20r',
      'nema-l6-30r',
      'nema-l6-50r',
      'nema-l10-30r',
      'nema-l14-20r',
      'nema-l14-30r',
      'nema-l14-50r',
      'nema-l14-60r',
      'nema-l15-20r',
      'nema-l15-30r',
      'nema-l15-50r',
      'nema-l15-60r',
      'nema-l21-20r',
      'nema-l21-30r',
      'nema-l22-30r',
      'CS6360C',
      'CS6364C',
      'CS8164C',
      'CS8264C',
      'CS8364C',
      'CS8464C',
      'ita-e',
      'ita-f',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
      'ita-multistandard',
      'usb-a',
      'usb-micro-b',
      'usb-c',
      'dc-terminal',
      'hdot-cx',
      'saf-d-grid',
      'neutrik-powercon-20a',
      'neutrik-powercon-32a',
      'neutrik-powercon-true1',
      'neutrik-powercon-true1-top',
      'ubiquiti-smartpower',
      'hardwired',
      'other',
    )
    .describe('Physical port type'),
  'url?': 'string.url',
})

export type WritablePowerOutlet = typeof WritablePowerOutletSchema.infer

export const WritablePowerOutletTemplateSchema = type({
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': 'number.integer | null',
  'display?': 'string',
  'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'module_type?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'power_port?': 'number.integer | null',
  'type?': type.enumerated(
    'iec-60320-c5',
    'iec-60320-c7',
    'iec-60320-c13',
    'iec-60320-c15',
    'iec-60320-c19',
    'iec-60320-c21',
    'iec-60309-p-n-e-4h',
    'iec-60309-p-n-e-6h',
    'iec-60309-p-n-e-9h',
    'iec-60309-2p-e-4h',
    'iec-60309-2p-e-6h',
    'iec-60309-2p-e-9h',
    'iec-60309-3p-e-4h',
    'iec-60309-3p-e-6h',
    'iec-60309-3p-e-9h',
    'iec-60309-3p-n-e-4h',
    'iec-60309-3p-n-e-6h',
    'iec-60309-3p-n-e-9h',
    'nema-1-15r',
    'nema-5-15r',
    'nema-5-20r',
    'nema-5-30r',
    'nema-5-50r',
    'nema-6-15r',
    'nema-6-20r',
    'nema-6-30r',
    'nema-6-50r',
    'nema-10-30r',
    'nema-10-50r',
    'nema-14-20r',
    'nema-14-30r',
    'nema-14-50r',
    'nema-14-60r',
    'nema-15-15r',
    'nema-15-20r',
    'nema-15-30r',
    'nema-15-50r',
    'nema-15-60r',
    'nema-l1-15r',
    'nema-l5-15r',
    'nema-l5-20r',
    'nema-l5-30r',
    'nema-l5-50r',
    'nema-l6-15r',
    'nema-l6-20r',
    'nema-l6-30r',
    'nema-l6-50r',
    'nema-l10-30r',
    'nema-l14-20r',
    'nema-l14-30r',
    'nema-l14-50r',
    'nema-l14-60r',
    'nema-l15-20r',
    'nema-l15-30r',
    'nema-l15-50r',
    'nema-l15-60r',
    'nema-l21-20r',
    'nema-l21-30r',
    'nema-l22-30r',
    'CS6360C',
    'CS6364C',
    'CS8164C',
    'CS8264C',
    'CS8364C',
    'CS8464C',
    'ita-e',
    'ita-f',
    'ita-g',
    'ita-h',
    'ita-i',
    'ita-j',
    'ita-k',
    'ita-l',
    'ita-m',
    'ita-n',
    'ita-o',
    'ita-multistandard',
    'usb-a',
    'usb-micro-b',
    'usb-c',
    'dc-terminal',
    'hdot-cx',
    'saf-d-grid',
    'neutrik-powercon-20a',
    'neutrik-powercon-32a',
    'neutrik-powercon-true1',
    'neutrik-powercon-true1-top',
    'ubiquiti-smartpower',
    'hardwired',
    'other',
  ),
  'url?': 'string.url',
})

export type WritablePowerOutletTemplate = typeof WritablePowerOutletTemplateSchema.infer

export const WritablePowerPanelSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'location?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'powerfeed_count?': 'number.integer',
  site: 'number.integer',
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritablePowerPanel = typeof WritablePowerPanelSchema.infer

export const WritablePowerPortSchema = type({
  '_occupied?': 'boolean',
  'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Allocated power draw (watts)',
  ),
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connected_endpoints?': type('string | null')
    .array()
    .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
  'connected_endpoints_reachable?': 'boolean',
  'connected_endpoints_type?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Maximum power draw (watts)',
  ),
  'module?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'tags?': type(NestedTagSchema).array(),
  'type?': type
    .enumerated(
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
      'iec-60320-c22',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15p',
      'nema-5-15p',
      'nema-5-20p',
      'nema-5-30p',
      'nema-5-50p',
      'nema-6-15p',
      'nema-6-20p',
      'nema-6-30p',
      'nema-6-50p',
      'nema-10-30p',
      'nema-10-50p',
      'nema-14-20p',
      'nema-14-30p',
      'nema-14-50p',
      'nema-14-60p',
      'nema-15-15p',
      'nema-15-20p',
      'nema-15-30p',
      'nema-15-50p',
      'nema-15-60p',
      'nema-l1-15p',
      'nema-l5-15p',
      'nema-l5-20p',
      'nema-l5-30p',
      'nema-l5-50p',
      'nema-l6-15p',
      'nema-l6-20p',
      'nema-l6-30p',
      'nema-l6-50p',
      'nema-l10-30p',
      'nema-l14-20p',
      'nema-l14-30p',
      'nema-l14-50p',
      'nema-l14-60p',
      'nema-l15-20p',
      'nema-l15-30p',
      'nema-l15-50p',
      'nema-l15-60p',
      'nema-l21-20p',
      'nema-l21-30p',
      'nema-l22-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
      'ita-c',
      'ita-e',
      'ita-f',
      'ita-ef',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'usb-3-b',
      'usb-3-micro-b',
      'dc-terminal',
      'saf-d-grid',
      'neutrik-powercon-20',
      'neutrik-powercon-32',
      'neutrik-powercon-true1',
      'neutrik-powercon-true1-top',
      'ubiquiti-smartpower',
      'hardwired',
      'other',
    )
    .describe('Physical port type'),
  'url?': 'string.url',
})

export type WritablePowerPort = typeof WritablePowerPortSchema.infer

export const WritablePowerPortTemplateSchema = type({
  'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Allocated power draw (watts)',
  ),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': 'number.integer | null',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Maximum power draw (watts)',
  ),
  'module_type?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'type?': type.enumerated(
    'iec-60320-c6',
    'iec-60320-c8',
    'iec-60320-c14',
    'iec-60320-c16',
    'iec-60320-c20',
    'iec-60320-c22',
    'iec-60309-p-n-e-4h',
    'iec-60309-p-n-e-6h',
    'iec-60309-p-n-e-9h',
    'iec-60309-2p-e-4h',
    'iec-60309-2p-e-6h',
    'iec-60309-2p-e-9h',
    'iec-60309-3p-e-4h',
    'iec-60309-3p-e-6h',
    'iec-60309-3p-e-9h',
    'iec-60309-3p-n-e-4h',
    'iec-60309-3p-n-e-6h',
    'iec-60309-3p-n-e-9h',
    'nema-1-15p',
    'nema-5-15p',
    'nema-5-20p',
    'nema-5-30p',
    'nema-5-50p',
    'nema-6-15p',
    'nema-6-20p',
    'nema-6-30p',
    'nema-6-50p',
    'nema-10-30p',
    'nema-10-50p',
    'nema-14-20p',
    'nema-14-30p',
    'nema-14-50p',
    'nema-14-60p',
    'nema-15-15p',
    'nema-15-20p',
    'nema-15-30p',
    'nema-15-50p',
    'nema-15-60p',
    'nema-l1-15p',
    'nema-l5-15p',
    'nema-l5-20p',
    'nema-l5-30p',
    'nema-l5-50p',
    'nema-l6-15p',
    'nema-l6-20p',
    'nema-l6-30p',
    'nema-l6-50p',
    'nema-l10-30p',
    'nema-l14-20p',
    'nema-l14-30p',
    'nema-l14-50p',
    'nema-l14-60p',
    'nema-l15-20p',
    'nema-l15-30p',
    'nema-l15-50p',
    'nema-l15-60p',
    'nema-l21-20p',
    'nema-l21-30p',
    'nema-l22-30p',
    'cs6361c',
    'cs6365c',
    'cs8165c',
    'cs8265c',
    'cs8365c',
    'cs8465c',
    'ita-c',
    'ita-e',
    'ita-f',
    'ita-ef',
    'ita-g',
    'ita-h',
    'ita-i',
    'ita-j',
    'ita-k',
    'ita-l',
    'ita-m',
    'ita-n',
    'ita-o',
    'usb-a',
    'usb-b',
    'usb-c',
    'usb-mini-a',
    'usb-mini-b',
    'usb-micro-a',
    'usb-micro-b',
    'usb-micro-ab',
    'usb-3-b',
    'usb-3-micro-b',
    'dc-terminal',
    'saf-d-grid',
    'neutrik-powercon-20',
    'neutrik-powercon-32',
    'neutrik-powercon-true1',
    'neutrik-powercon-true1-top',
    'ubiquiti-smartpower',
    'hardwired',
    'other',
  ),
  'url?': 'string.url',
})

export type WritablePowerPortTemplate = typeof WritablePowerPortTemplateSchema.infer

export const WritablePrefixSchema = type({
  '_depth?': 'number.integer',
  'children?': 'number.integer',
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
  'family?': 'string',
  'id?': 'number.integer',
  'is_pool?': type('boolean').describe('All IP addresses within this prefix are considered usable'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'mark_utilized?': type('boolean').describe('Treat as 100% utilized'),
  prefix: type('string').describe('IPv4 or IPv6 network with mask'),
  'role?': type('number.integer | null').describe('The primary function of this prefix'),
  'site?': 'number.integer | null',
  'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
    'Operational status of this prefix',
  ),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
  'vlan?': 'number.integer | null',
  'vrf?': 'number.integer | null',
})

export type WritablePrefix = typeof WritablePrefixSchema.infer

export const WritableProviderSchema = type({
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
  'id?': 'number.integer',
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
})

export type WritableProvider = typeof WritableProviderSchema.infer

export const WritableProviderNetworkSchema = type({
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
  'id?': 'number.integer',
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
})

export type WritableProviderNetwork = typeof WritableProviderNetworkSchema.infer

export const WritableRackSchema = type({
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this rack'),
  'comments?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_count?': 'number.integer',
  'display?': 'string',
  'facility_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'location?': 'number.integer | null',
  'max_weight?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'Maximum load capacity for the rack',
  ),
  'mounting_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'outer_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'Outer dimension of rack (depth)',
  ),
  'outer_unit?': "'mm' | 'in'",
  'outer_width?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'Outer dimension of rack (width)',
  ),
  'powerfeed_count?': 'number.integer',
  'role?': type('number.integer | null').describe('Functional role'),
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  site: 'number.integer',
  'status?': "'reserved' | 'available' | 'planned' | 'active' | 'deprecated'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'type?':
    "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-frame-vertical' | 'wall-cabinet' | 'wall-cabinet-vertical'",
  'u_height?': type('number.integer >= 1 & number.integer <= 100').describe('Height in rack units'),
  'url?': 'string.url',
  'weight?': 'number | null',
  'weight_unit?': "'kg' | 'g' | 'lb' | 'oz'",
  'width?': type('10 | 19 | 21 | 23').describe('Rail-to-rail width'),
})

export type WritableRack = typeof WritableRackSchema.infer

export const WritableRackReservationSchema = type({
  'comments?': 'string',
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  'display?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  rack: 'number.integer',
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  units: type('number.integer >= 0 & number.integer <= 32767').array(),
  'url?': 'string.url',
  user: 'number.integer',
})

export type WritableRackReservation = typeof WritableRackReservationSchema.infer

export const WritableRearPortSchema = type({
  '_occupied?': 'boolean',
  'cable?': NestedCableSchema,
  'cable_end?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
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
  'module?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'positions?': 'number.integer >= 1 & number.integer <= 1024',
  'tags?': type(NestedTagSchema).array(),
  type: type.enumerated(
    '8p8c',
    '8p6c',
    '8p4c',
    '8p2c',
    '6p6c',
    '6p4c',
    '6p2c',
    '4p4c',
    '4p2c',
    'gg45',
    'tera-4p',
    'tera-2p',
    'tera-1p',
    '110-punch',
    'bnc',
    'f',
    'n',
    'mrj21',
    'fc',
    'lc',
    'lc-pc',
    'lc-upc',
    'lc-apc',
    'lsh',
    'lsh-pc',
    'lsh-upc',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-pc',
    'sc-upc',
    'sc-apc',
    'st',
    'cs',
    'sn',
    'sma-905',
    'sma-906',
    'urm-p2',
    'urm-p4',
    'urm-p8',
    'splice',
    'other',
  ),
  'url?': 'string.url',
})

export type WritableRearPort = typeof WritableRearPortSchema.infer

export const WritableRearPortTemplateSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_type?': 'number.integer | null',
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Physical label'),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'module_type?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  'positions?': 'number.integer >= 1 & number.integer <= 1024',
  type: type.enumerated(
    '8p8c',
    '8p6c',
    '8p4c',
    '8p2c',
    '6p6c',
    '6p4c',
    '6p2c',
    '4p4c',
    '4p2c',
    'gg45',
    'tera-4p',
    'tera-2p',
    'tera-1p',
    '110-punch',
    'bnc',
    'f',
    'n',
    'mrj21',
    'fc',
    'lc',
    'lc-pc',
    'lc-upc',
    'lc-apc',
    'lsh',
    'lsh-pc',
    'lsh-upc',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-pc',
    'sc-upc',
    'sc-apc',
    'st',
    'cs',
    'sn',
    'sma-905',
    'sma-906',
    'urm-p2',
    'urm-p4',
    'urm-p8',
    'splice',
    'other',
  ),
  'url?': 'string.url',
})

export type WritableRearPortTemplate = typeof WritableRearPortTemplateSchema.infer

export const WritableRegionSchema = type({
  '_depth?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': 'number.integer | null',
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableRegion = typeof WritableRegionSchema.infer

export const WritableRouteTargetSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
    .describe('Route target value (formatted in accordance with RFC 4360)'),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
})

export type WritableRouteTarget = typeof WritableRouteTargetSchema.infer

export const WritableServiceSchema = type({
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
  'device?': 'number.integer | null',
  'display?': 'string',
  'id?': 'number.integer',
  'ipaddresses?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  ports: type('number.integer >= 1 & number.integer <= 65535').array(),
  protocol: "'tcp' | 'udp' | 'sctp'",
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'virtual_machine?': 'number.integer | null',
})

export type WritableService = typeof WritableServiceSchema.infer

export const WritableServiceTemplateSchema = type({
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  ports: type('number.integer >= 1 & number.integer <= 65535').array(),
  protocol: "'tcp' | 'udp' | 'sctp'",
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableServiceTemplate = typeof WritableServiceTemplateSchema.infer

export const WritableSiteSchema = type({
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
  'device_count?': 'number.integer',
  'display?': 'string',
  'facility?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Local facility ID or description'),
  'group?': 'number.integer | null',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'latitude?': type('number | null').describe('GPS coordinate (latitude)'),
  'longitude?': type('number | null').describe('GPS coordinate (longitude)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'physical_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'prefix_count?': 'number.integer',
  'rack_count?': 'number.integer',
  'region?': 'number.integer | null',
  'shipping_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'status?': "'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'time_zone?': 'string | null',
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
  'vlan_count?': 'number.integer',
})

export type WritableSite = typeof WritableSiteSchema.infer

export const WritableSiteGroupSchema = type({
  '_depth?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': 'number.integer | null',
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableSiteGroup = typeof WritableSiteGroupSchema.infer

export const WritableTenantSchema = type({
  'circuit_count?': 'number.integer',
  'cluster_count?': 'number.integer',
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
  'id?': 'number.integer',
  'ipaddress_count?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'prefix_count?': 'number.integer',
  'rack_count?': 'number.integer',
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
  'vlan_count?': 'number.integer',
  'vrf_count?': 'number.integer',
})

export type WritableTenant = typeof WritableTenantSchema.infer

export const WritableTenantGroupSchema = type({
  '_depth?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': 'number.integer | null',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'tenant_count?': 'number.integer',
  'url?': 'string.url',
})

export type WritableTenantGroup = typeof WritableTenantGroupSchema.infer

export const WritableTokenSchema = type({
  'allowed_ips?': type(IPNetworkSchema).array(),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display?': 'string',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer',
  'key?': type('string').narrow(
    (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
  ),
  'last_used?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'url?': 'string.url',
  user: 'number.integer',
  'write_enabled?': type('boolean').describe(
    'Permit create/update/delete operations using this key',
  ),
})

export type WritableToken = typeof WritableTokenSchema.infer

export const WritableUserSchema = type({
  'date_joined?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'display?': 'string',
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'groups?': type(
    type('number.integer').describe(
      'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
    ),
  'id?': 'number.integer',
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'is_staff?': type('boolean').describe(
    'Designates whether the user can log into this admin site.',
  ),
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'url?': 'string.url',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
})

export type WritableUser = typeof WritableUserSchema.infer

export const WritableVLANSchema = type({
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
  'group?': 'number.integer | null',
  'id?': 'number.integer',
  'l2vpn_termination?': 'string',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'prefix_count?': 'number.integer',
  'role?': 'number.integer | null',
  'site?': 'number.integer | null',
  'status?': "'active' | 'reserved' | 'deprecated'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
  vid: 'number.integer >= 1 & number.integer <= 4094',
})

export type WritableVLAN = typeof WritableVLANSchema.infer

export const WritableVMInterfaceSchema = type({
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
  'id?': 'number.integer',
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
})

export type WritableVMInterface = typeof WritableVMInterfaceSchema.infer

export const WritableVRFSchema = type({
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
  'enforce_unique?': type('boolean').describe(
    'Prevent duplicate prefixes/IP addresses within this VRF',
  ),
  'export_targets?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'id?': 'number.integer',
  'import_targets?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'ipaddress_count?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'prefix_count?': 'number.integer',
  'rd?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
    ),
  )
    .or('null')
    .describe('Unique route distinguisher (as defined in RFC 4364)'),
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
})

export type WritableVRF = typeof WritableVRFSchema.infer

export const WritableVirtualChassisSchema = type({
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
  'domain?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'master?': 'number.integer | null',
  'member_count?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
})

export type WritableVirtualChassis = typeof WritableVirtualChassisSchema.infer

export const WritableVirtualDeviceContextSchema = type({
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
  'device?': 'number.integer | null',
  'display?': 'string',
  'id?': 'number.integer',
  'identifier?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'Numeric identifier unique to the parent device',
  ),
  'interface_count?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'primary_ip?': 'string',
  'primary_ip4?': 'number.integer | null',
  'primary_ip6?': 'number.integer | null',
  status: "'active' | 'planned' | 'offline'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
})

export type WritableVirtualDeviceContext = typeof WritableVirtualDeviceContextSchema.infer

export const WritableVirtualMachineWithConfigContextSchema = type({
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
  'id?': 'number.integer',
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
})

export type WritableVirtualMachineWithConfigContext =
  typeof WritableVirtualMachineWithConfigContextSchema.infer

export const WritableWirelessLANSchema = type({
  'auth_cipher?': "'auto' | 'tkip' | 'aes'",
  'auth_psk?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'auth_type?': "'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'",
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
  'group?': 'number.integer | null',
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  ssid: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  'status?': "'active' | 'reserved' | 'disabled' | 'deprecated'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
  'vlan?': 'number.integer | null',
})

export type WritableWirelessLAN = typeof WritableWirelessLANSchema.infer

export const WritableWirelessLANGroupSchema = type({
  '_depth?': 'number.integer',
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
  'id?': 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'parent?': 'number.integer | null',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tags?': type(NestedTagSchema).array(),
  'url?': 'string.url',
  'wirelesslan_count?': 'number.integer',
})

export type WritableWirelessLANGroup = typeof WritableWirelessLANGroupSchema.infer

export const WritableWirelessLinkSchema = type({
  'auth_cipher?': "'auto' | 'tkip' | 'aes'",
  'auth_psk?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'auth_type?': "'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'",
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
  'id?': 'number.integer',
  interface_a: 'number.integer',
  interface_b: 'number.integer',
  'last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ssid?': type('string').narrow(
    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
  ),
  'status?': "'connected' | 'planned' | 'decommissioning'",
  'tags?': type(NestedTagSchema).array(),
  'tenant?': 'number.integer | null',
  'url?': 'string.url',
})

export type WritableWirelessLink = typeof WritableWirelessLinkSchema.infer

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const CableTerminationRequestBody = {
  content: { 'application/json': { schema: CableTerminationSchema } },
  required: true,
}
export const CircuitTypeRequestBody = {
  content: { 'application/json': { schema: CircuitTypeSchema } },
  required: true,
}
export const ClusterGroupRequestBody = {
  content: { 'application/json': { schema: ClusterGroupSchema } },
  required: true,
}
export const ClusterTypeRequestBody = {
  content: { 'application/json': { schema: ClusterTypeSchema } },
  required: true,
}
export const ContactRoleRequestBody = {
  content: { 'application/json': { schema: ContactRoleSchema } },
  required: true,
}
export const CustomLinkRequestBody = {
  content: { 'application/json': { schema: CustomLinkSchema } },
  required: true,
}
export const DeviceRoleRequestBody = {
  content: { 'application/json': { schema: DeviceRoleSchema } },
  required: true,
}
export const ExportTemplateRequestBody = {
  content: { 'application/json': { schema: ExportTemplateSchema } },
  required: true,
}
export const FHRPGroupRequestBody = {
  content: { 'application/json': { schema: FHRPGroupSchema } },
  required: true,
}
export const GroupRequestBody = {
  content: { 'application/json': { schema: GroupSchema } },
  required: true,
}
export const ImageAttachmentRequestBody = {
  content: { 'application/json': { schema: ImageAttachmentSchema } },
  required: true,
}
export const InventoryItemRoleRequestBody = {
  content: { 'application/json': { schema: InventoryItemRoleSchema } },
  required: true,
}
export const ManufacturerRequestBody = {
  content: { 'application/json': { schema: ManufacturerSchema } },
  required: true,
}
export const RIRRequestBody = {
  content: { 'application/json': { schema: RIRSchema } },
  required: true,
}
export const RackRoleRequestBody = {
  content: { 'application/json': { schema: RackRoleSchema } },
  required: true,
}
export const RoleRequestBody = {
  content: { 'application/json': { schema: RoleSchema } },
  required: true,
}
export const SavedFilterRequestBody = {
  content: { 'application/json': { schema: SavedFilterSchema } },
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: TagSchema } },
  required: true,
}
export const VLANGroupRequestBody = {
  content: { 'application/json': { schema: VLANGroupSchema } },
  required: true,
}
export const WebhookRequestBody = {
  content: { 'application/json': { schema: WebhookSchema } },
  required: true,
}
export const WritableASNRequestBody = {
  content: { 'application/json': { schema: WritableASNSchema } },
  required: true,
}
export const WritableAggregateRequestBody = {
  content: { 'application/json': { schema: WritableAggregateSchema } },
  required: true,
}
export const WritableAvailableIPRequestBody = {
  content: { 'application/json': { schema: WritableAvailableIPSchema } },
  required: true,
}
export const WritableCableRequestBody = {
  content: { 'application/json': { schema: WritableCableSchema } },
  required: true,
}
export const WritableCircuitRequestBody = {
  content: { 'application/json': { schema: WritableCircuitSchema } },
  required: true,
}
export const WritableCircuitTerminationRequestBody = {
  content: { 'application/json': { schema: WritableCircuitTerminationSchema } },
  required: true,
}
export const WritableClusterRequestBody = {
  content: { 'application/json': { schema: WritableClusterSchema } },
  required: true,
}
export const WritableConfigContextRequestBody = {
  content: { 'application/json': { schema: WritableConfigContextSchema } },
  required: true,
}
export const WritableConsolePortRequestBody = {
  content: { 'application/json': { schema: WritableConsolePortSchema } },
  required: true,
}
export const WritableConsolePortTemplateRequestBody = {
  content: { 'application/json': { schema: WritableConsolePortTemplateSchema } },
  required: true,
}
export const WritableConsoleServerPortRequestBody = {
  content: { 'application/json': { schema: WritableConsoleServerPortSchema } },
  required: true,
}
export const WritableConsoleServerPortTemplateRequestBody = {
  content: { 'application/json': { schema: WritableConsoleServerPortTemplateSchema } },
  required: true,
}
export const WritableContactRequestBody = {
  content: { 'application/json': { schema: WritableContactSchema } },
  required: true,
}
export const WritableContactAssignmentRequestBody = {
  content: { 'application/json': { schema: WritableContactAssignmentSchema } },
  required: true,
}
export const WritableContactGroupRequestBody = {
  content: { 'application/json': { schema: WritableContactGroupSchema } },
  required: true,
}
export const WritableCustomFieldRequestBody = {
  content: { 'application/json': { schema: WritableCustomFieldSchema } },
  required: true,
}
export const WritableDeviceBayRequestBody = {
  content: { 'application/json': { schema: WritableDeviceBaySchema } },
  required: true,
}
export const WritableDeviceBayTemplateRequestBody = {
  content: { 'application/json': { schema: WritableDeviceBayTemplateSchema } },
  required: true,
}
export const WritableDeviceTypeRequestBody = {
  content: { 'application/json': { schema: WritableDeviceTypeSchema } },
  required: true,
}
export const WritableDeviceWithConfigContextRequestBody = {
  content: { 'application/json': { schema: WritableDeviceWithConfigContextSchema } },
  required: true,
}
export const WritableFHRPGroupAssignmentRequestBody = {
  content: { 'application/json': { schema: WritableFHRPGroupAssignmentSchema } },
  required: true,
}
export const WritableFrontPortRequestBody = {
  content: { 'application/json': { schema: WritableFrontPortSchema } },
  required: true,
}
export const WritableFrontPortTemplateRequestBody = {
  content: { 'application/json': { schema: WritableFrontPortTemplateSchema } },
  required: true,
}
export const WritableIPAddressRequestBody = {
  content: { 'application/json': { schema: WritableIPAddressSchema } },
  required: true,
}
export const WritableIPRangeRequestBody = {
  content: { 'application/json': { schema: WritableIPRangeSchema } },
  required: true,
}
export const WritableInterfaceRequestBody = {
  content: { 'application/json': { schema: WritableInterfaceSchema } },
  required: true,
}
export const WritableInterfaceTemplateRequestBody = {
  content: { 'application/json': { schema: WritableInterfaceTemplateSchema } },
  required: true,
}
export const WritableInventoryItemRequestBody = {
  content: { 'application/json': { schema: WritableInventoryItemSchema } },
  required: true,
}
export const WritableInventoryItemTemplateRequestBody = {
  content: { 'application/json': { schema: WritableInventoryItemTemplateSchema } },
  required: true,
}
export const WritableJournalEntryRequestBody = {
  content: { 'application/json': { schema: WritableJournalEntrySchema } },
  required: true,
}
export const WritableL2VPNRequestBody = {
  content: { 'application/json': { schema: WritableL2VPNSchema } },
  required: true,
}
export const WritableL2VPNTerminationRequestBody = {
  content: { 'application/json': { schema: WritableL2VPNTerminationSchema } },
  required: true,
}
export const WritableLocationRequestBody = {
  content: { 'application/json': { schema: WritableLocationSchema } },
  required: true,
}
export const WritableModuleRequestBody = {
  content: { 'application/json': { schema: WritableModuleSchema } },
  required: true,
}
export const WritableModuleBayRequestBody = {
  content: { 'application/json': { schema: WritableModuleBaySchema } },
  required: true,
}
export const WritableModuleBayTemplateRequestBody = {
  content: { 'application/json': { schema: WritableModuleBayTemplateSchema } },
  required: true,
}
export const WritableModuleTypeRequestBody = {
  content: { 'application/json': { schema: WritableModuleTypeSchema } },
  required: true,
}
export const WritableObjectPermissionRequestBody = {
  content: { 'application/json': { schema: WritableObjectPermissionSchema } },
  required: true,
}
export const WritablePlatformRequestBody = {
  content: { 'application/json': { schema: WritablePlatformSchema } },
  required: true,
}
export const WritablePowerFeedRequestBody = {
  content: { 'application/json': { schema: WritablePowerFeedSchema } },
  required: true,
}
export const WritablePowerOutletRequestBody = {
  content: { 'application/json': { schema: WritablePowerOutletSchema } },
  required: true,
}
export const WritablePowerOutletTemplateRequestBody = {
  content: { 'application/json': { schema: WritablePowerOutletTemplateSchema } },
  required: true,
}
export const WritablePowerPanelRequestBody = {
  content: { 'application/json': { schema: WritablePowerPanelSchema } },
  required: true,
}
export const WritablePowerPortRequestBody = {
  content: { 'application/json': { schema: WritablePowerPortSchema } },
  required: true,
}
export const WritablePowerPortTemplateRequestBody = {
  content: { 'application/json': { schema: WritablePowerPortTemplateSchema } },
  required: true,
}
export const WritablePrefixRequestBody = {
  content: { 'application/json': { schema: WritablePrefixSchema } },
  required: true,
}
export const WritableProviderRequestBody = {
  content: { 'application/json': { schema: WritableProviderSchema } },
  required: true,
}
export const WritableProviderNetworkRequestBody = {
  content: { 'application/json': { schema: WritableProviderNetworkSchema } },
  required: true,
}
export const WritableRackRequestBody = {
  content: { 'application/json': { schema: WritableRackSchema } },
  required: true,
}
export const WritableRackReservationRequestBody = {
  content: { 'application/json': { schema: WritableRackReservationSchema } },
  required: true,
}
export const WritableRearPortRequestBody = {
  content: { 'application/json': { schema: WritableRearPortSchema } },
  required: true,
}
export const WritableRearPortTemplateRequestBody = {
  content: { 'application/json': { schema: WritableRearPortTemplateSchema } },
  required: true,
}
export const WritableRegionRequestBody = {
  content: { 'application/json': { schema: WritableRegionSchema } },
  required: true,
}
export const WritableRouteTargetRequestBody = {
  content: { 'application/json': { schema: WritableRouteTargetSchema } },
  required: true,
}
export const WritableServiceRequestBody = {
  content: { 'application/json': { schema: WritableServiceSchema } },
  required: true,
}
export const WritableServiceTemplateRequestBody = {
  content: { 'application/json': { schema: WritableServiceTemplateSchema } },
  required: true,
}
export const WritableSiteRequestBody = {
  content: { 'application/json': { schema: WritableSiteSchema } },
  required: true,
}
export const WritableSiteGroupRequestBody = {
  content: { 'application/json': { schema: WritableSiteGroupSchema } },
  required: true,
}
export const WritableTenantRequestBody = {
  content: { 'application/json': { schema: WritableTenantSchema } },
  required: true,
}
export const WritableTenantGroupRequestBody = {
  content: { 'application/json': { schema: WritableTenantGroupSchema } },
  required: true,
}
export const WritableTokenRequestBody = {
  content: { 'application/json': { schema: WritableTokenSchema } },
  required: true,
}
export const WritableUserRequestBody = {
  content: { 'application/json': { schema: WritableUserSchema } },
  required: true,
}
export const WritableVLANRequestBody = {
  content: { 'application/json': { schema: WritableVLANSchema } },
  required: true,
}
export const WritableVMInterfaceRequestBody = {
  content: { 'application/json': { schema: WritableVMInterfaceSchema } },
  required: true,
}
export const WritableVRFRequestBody = {
  content: { 'application/json': { schema: WritableVRFSchema } },
  required: true,
}
export const WritableVirtualChassisRequestBody = {
  content: { 'application/json': { schema: WritableVirtualChassisSchema } },
  required: true,
}
export const WritableVirtualDeviceContextRequestBody = {
  content: { 'application/json': { schema: WritableVirtualDeviceContextSchema } },
  required: true,
}
export const WritableVirtualMachineWithConfigContextRequestBody = {
  content: { 'application/json': { schema: WritableVirtualMachineWithConfigContextSchema } },
  required: true,
}
export const WritableWirelessLANRequestBody = {
  content: { 'application/json': { schema: WritableWirelessLANSchema } },
  required: true,
}
export const WritableWirelessLANGroupRequestBody = {
  content: { 'application/json': { schema: WritableWirelessLANGroupSchema } },
  required: true,
}
export const WritableWirelessLinkRequestBody = {
  content: { 'application/json': { schema: WritableWirelessLinkSchema } },
  required: true,
}

export const getCircuitsCircuitTerminationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CircuitTerminationSchema).array(),
    })['~standard'],
  },
})

export const putCircuitsCircuitTerminationsIndexHandler = defineHandler({
  json: { '~standard': WritableCircuitTerminationSchema['~standard'] },
  response: { '~standard': CircuitTerminationSchema['~standard'] },
})

export const postCircuitsCircuitTerminationsIndexHandler = defineHandler({
  json: { '~standard': WritableCircuitTerminationSchema['~standard'] },
  response: { '~standard': CircuitTerminationSchema['~standard'] },
})

export const deleteCircuitsCircuitTerminationsIndexHandler = defineHandler({})

export const patchCircuitsCircuitTerminationsIndexHandler = defineHandler({
  json: { '~standard': WritableCircuitTerminationSchema['~standard'] },
  response: { '~standard': CircuitTerminationSchema['~standard'] },
})

export const getCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CircuitTerminationSchema['~standard'] },
})

export const putCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableCircuitTerminationSchema['~standard'] },
  response: { '~standard': CircuitTerminationSchema['~standard'] },
})

export const deleteCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableCircuitTerminationSchema['~standard'] },
  response: { '~standard': CircuitTerminationSchema['~standard'] },
})

export const getCircuitsCircuitTerminationsIdPathsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CircuitTerminationSchema['~standard'] },
})

export const getCircuitsCircuitTypesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CircuitTypeSchema).array(),
    })['~standard'],
  },
})

export const putCircuitsCircuitTypesIndexHandler = defineHandler({
  json: { '~standard': CircuitTypeSchema['~standard'] },
  response: { '~standard': CircuitTypeSchema['~standard'] },
})

export const postCircuitsCircuitTypesIndexHandler = defineHandler({
  json: { '~standard': CircuitTypeSchema['~standard'] },
  response: { '~standard': CircuitTypeSchema['~standard'] },
})

export const deleteCircuitsCircuitTypesIndexHandler = defineHandler({})

export const patchCircuitsCircuitTypesIndexHandler = defineHandler({
  json: { '~standard': CircuitTypeSchema['~standard'] },
  response: { '~standard': CircuitTypeSchema['~standard'] },
})

export const getCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CircuitTypeSchema['~standard'] },
})

export const putCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CircuitTypeSchema['~standard'] },
  response: { '~standard': CircuitTypeSchema['~standard'] },
})

export const deleteCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CircuitTypeSchema['~standard'] },
  response: { '~standard': CircuitTypeSchema['~standard'] },
})

export const getCircuitsCircuitsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CircuitSchema).array(),
    })['~standard'],
  },
})

export const putCircuitsCircuitsIndexHandler = defineHandler({
  json: { '~standard': WritableCircuitSchema['~standard'] },
  response: { '~standard': CircuitSchema['~standard'] },
})

export const postCircuitsCircuitsIndexHandler = defineHandler({
  json: { '~standard': WritableCircuitSchema['~standard'] },
  response: { '~standard': CircuitSchema['~standard'] },
})

export const deleteCircuitsCircuitsIndexHandler = defineHandler({})

export const patchCircuitsCircuitsIndexHandler = defineHandler({
  json: { '~standard': WritableCircuitSchema['~standard'] },
  response: { '~standard': CircuitSchema['~standard'] },
})

export const getCircuitsCircuitsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CircuitSchema['~standard'] },
})

export const putCircuitsCircuitsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableCircuitSchema['~standard'] },
  response: { '~standard': CircuitSchema['~standard'] },
})

export const deleteCircuitsCircuitsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchCircuitsCircuitsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableCircuitSchema['~standard'] },
  response: { '~standard': CircuitSchema['~standard'] },
})

export const getCircuitsProviderNetworksIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ProviderNetworkSchema).array(),
    })['~standard'],
  },
})

export const putCircuitsProviderNetworksIndexHandler = defineHandler({
  json: { '~standard': WritableProviderNetworkSchema['~standard'] },
  response: { '~standard': ProviderNetworkSchema['~standard'] },
})

export const postCircuitsProviderNetworksIndexHandler = defineHandler({
  json: { '~standard': WritableProviderNetworkSchema['~standard'] },
  response: { '~standard': ProviderNetworkSchema['~standard'] },
})

export const deleteCircuitsProviderNetworksIndexHandler = defineHandler({})

export const patchCircuitsProviderNetworksIndexHandler = defineHandler({
  json: { '~standard': WritableProviderNetworkSchema['~standard'] },
  response: { '~standard': ProviderNetworkSchema['~standard'] },
})

export const getCircuitsProviderNetworksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ProviderNetworkSchema['~standard'] },
})

export const putCircuitsProviderNetworksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableProviderNetworkSchema['~standard'] },
  response: { '~standard': ProviderNetworkSchema['~standard'] },
})

export const deleteCircuitsProviderNetworksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchCircuitsProviderNetworksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableProviderNetworkSchema['~standard'] },
  response: { '~standard': ProviderNetworkSchema['~standard'] },
})

export const getCircuitsProvidersIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ProviderSchema).array(),
    })['~standard'],
  },
})

export const putCircuitsProvidersIndexHandler = defineHandler({
  json: { '~standard': WritableProviderSchema['~standard'] },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const postCircuitsProvidersIndexHandler = defineHandler({
  json: { '~standard': WritableProviderSchema['~standard'] },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const deleteCircuitsProvidersIndexHandler = defineHandler({})

export const patchCircuitsProvidersIndexHandler = defineHandler({
  json: { '~standard': WritableProviderSchema['~standard'] },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const getCircuitsProvidersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const putCircuitsProvidersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableProviderSchema['~standard'] },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const deleteCircuitsProvidersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchCircuitsProvidersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableProviderSchema['~standard'] },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const getDcimCableTerminationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'cable?': 'string',
      'cable_end?': 'string',
      'termination_type?': 'string',
      'termination_id?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'cable__n?': 'string',
      'cable_end__n?': 'string',
      'termination_type__n?': 'string',
      'termination_id__n?': 'string',
      'termination_id__lte?': 'string',
      'termination_id__lt?': 'string',
      'termination_id__gte?': 'string',
      'termination_id__gt?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CableTerminationSchema).array(),
    })['~standard'],
  },
})

export const putDcimCableTerminationsIndexHandler = defineHandler({
  json: { '~standard': CableTerminationSchema['~standard'] },
  response: { '~standard': CableTerminationSchema['~standard'] },
})

export const postDcimCableTerminationsIndexHandler = defineHandler({
  json: { '~standard': CableTerminationSchema['~standard'] },
  response: { '~standard': CableTerminationSchema['~standard'] },
})

export const deleteDcimCableTerminationsIndexHandler = defineHandler({})

export const patchDcimCableTerminationsIndexHandler = defineHandler({
  json: { '~standard': CableTerminationSchema['~standard'] },
  response: { '~standard': CableTerminationSchema['~standard'] },
})

export const getDcimCableTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CableTerminationSchema['~standard'] },
})

export const putDcimCableTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CableTerminationSchema['~standard'] },
  response: { '~standard': CableTerminationSchema['~standard'] },
})

export const deleteDcimCableTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimCableTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CableTerminationSchema['~standard'] },
  response: { '~standard': CableTerminationSchema['~standard'] },
})

export const getDcimCablesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'label?': 'string',
      'length?': 'string',
      'length_unit?': 'string',
      'tenant_group_id?': 'string',
      'tenant_group?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'termination_a_type?': 'string',
      'termination_a_id?': 'string',
      'termination_b_type?': 'string',
      'termination_b_id?': 'string',
      'type?': 'string',
      'status?': 'string',
      'color?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
      'length__n?': 'string',
      'length__lte?': 'string',
      'length__lt?': 'string',
      'length__gte?': 'string',
      'length__gt?': 'string',
      'length_unit__n?': 'string',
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
      'termination_a_type__n?': 'string',
      'termination_a_id__n?': 'string',
      'termination_a_id__lte?': 'string',
      'termination_a_id__lt?': 'string',
      'termination_a_id__gte?': 'string',
      'termination_a_id__gt?': 'string',
      'termination_b_type__n?': 'string',
      'termination_b_id__n?': 'string',
      'termination_b_id__lte?': 'string',
      'termination_b_id__lt?': 'string',
      'termination_b_id__gte?': 'string',
      'termination_b_id__gt?': 'string',
      'type__n?': 'string',
      'status__n?': 'string',
      'color__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CableSchema).array(),
    })['~standard'],
  },
})

export const putDcimCablesIndexHandler = defineHandler({
  json: { '~standard': WritableCableSchema['~standard'] },
  response: { '~standard': CableSchema['~standard'] },
})

export const postDcimCablesIndexHandler = defineHandler({
  json: { '~standard': WritableCableSchema['~standard'] },
  response: { '~standard': CableSchema['~standard'] },
})

export const deleteDcimCablesIndexHandler = defineHandler({})

export const patchDcimCablesIndexHandler = defineHandler({
  json: { '~standard': WritableCableSchema['~standard'] },
  response: { '~standard': CableSchema['~standard'] },
})

export const getDcimCablesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CableSchema['~standard'] },
})

export const putDcimCablesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableCableSchema['~standard'] },
  response: { '~standard': CableSchema['~standard'] },
})

export const deleteDcimCablesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimCablesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableCableSchema['~standard'] },
  response: { '~standard': CableSchema['~standard'] },
})

export const getDcimConnectedDeviceIndexHandler = defineHandler({
  query: { '~standard': type({ peer_device: 'string', peer_interface: 'string' })['~standard'] },
  response: { '~standard': DeviceSchema['~standard'] },
})

export const getDcimConsolePortTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'devicetype_id?': 'string',
      'moduletype_id?': 'string',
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
      'type__n?': 'string',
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
      'devicetype_id__n?': 'string',
      'moduletype_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ConsolePortTemplateSchema).array(),
    })['~standard'],
  },
})

export const putDcimConsolePortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableConsolePortTemplateSchema['~standard'] },
  response: { '~standard': ConsolePortTemplateSchema['~standard'] },
})

export const postDcimConsolePortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableConsolePortTemplateSchema['~standard'] },
  response: { '~standard': ConsolePortTemplateSchema['~standard'] },
})

export const deleteDcimConsolePortTemplatesIndexHandler = defineHandler({})

export const patchDcimConsolePortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableConsolePortTemplateSchema['~standard'] },
  response: { '~standard': ConsolePortTemplateSchema['~standard'] },
})

export const getDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConsolePortTemplateSchema['~standard'] },
})

export const putDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableConsolePortTemplateSchema['~standard'] },
  response: { '~standard': ConsolePortTemplateSchema['~standard'] },
})

export const deleteDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableConsolePortTemplateSchema['~standard'] },
  response: { '~standard': ConsolePortTemplateSchema['~standard'] },
})

export const getDcimConsolePortsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'description?': 'string',
      'cable_end?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis?': 'string',
      'module_id?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
      'occupied?': 'string',
      'connected?': 'string',
      'type?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'rack_id__n?': 'string',
      'rack__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'virtual_chassis_id__n?': 'string',
      'virtual_chassis__n?': 'string',
      'module_id__n?': 'string',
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
      'type__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ConsolePortSchema).array(),
    })['~standard'],
  },
})

export const putDcimConsolePortsIndexHandler = defineHandler({
  json: { '~standard': WritableConsolePortSchema['~standard'] },
  response: { '~standard': ConsolePortSchema['~standard'] },
})

export const postDcimConsolePortsIndexHandler = defineHandler({
  json: { '~standard': WritableConsolePortSchema['~standard'] },
  response: { '~standard': ConsolePortSchema['~standard'] },
})

export const deleteDcimConsolePortsIndexHandler = defineHandler({})

export const patchDcimConsolePortsIndexHandler = defineHandler({
  json: { '~standard': WritableConsolePortSchema['~standard'] },
  response: { '~standard': ConsolePortSchema['~standard'] },
})

export const getDcimConsolePortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConsolePortSchema['~standard'] },
})

export const putDcimConsolePortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableConsolePortSchema['~standard'] },
  response: { '~standard': ConsolePortSchema['~standard'] },
})

export const deleteDcimConsolePortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimConsolePortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableConsolePortSchema['~standard'] },
  response: { '~standard': ConsolePortSchema['~standard'] },
})

export const getDcimConsolePortsIdTraceIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConsolePortSchema['~standard'] },
})

export const getDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'devicetype_id?': 'string',
      'moduletype_id?': 'string',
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
      'type__n?': 'string',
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
      'devicetype_id__n?': 'string',
      'moduletype_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ConsoleServerPortTemplateSchema).array(),
    })['~standard'],
  },
})

export const putDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableConsoleServerPortTemplateSchema['~standard'] },
  response: { '~standard': ConsoleServerPortTemplateSchema['~standard'] },
})

export const postDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableConsoleServerPortTemplateSchema['~standard'] },
  response: { '~standard': ConsoleServerPortTemplateSchema['~standard'] },
})

export const deleteDcimConsoleServerPortTemplatesIndexHandler = defineHandler({})

export const patchDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableConsoleServerPortTemplateSchema['~standard'] },
  response: { '~standard': ConsoleServerPortTemplateSchema['~standard'] },
})

export const getDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConsoleServerPortTemplateSchema['~standard'] },
})

export const putDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableConsoleServerPortTemplateSchema['~standard'] },
  response: { '~standard': ConsoleServerPortTemplateSchema['~standard'] },
})

export const deleteDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableConsoleServerPortTemplateSchema['~standard'] },
  response: { '~standard': ConsoleServerPortTemplateSchema['~standard'] },
})

export const getDcimConsoleServerPortsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'description?': 'string',
      'cable_end?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis?': 'string',
      'module_id?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
      'occupied?': 'string',
      'connected?': 'string',
      'type?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'rack_id__n?': 'string',
      'rack__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'virtual_chassis_id__n?': 'string',
      'virtual_chassis__n?': 'string',
      'module_id__n?': 'string',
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
      'type__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ConsoleServerPortSchema).array(),
    })['~standard'],
  },
})

export const putDcimConsoleServerPortsIndexHandler = defineHandler({
  json: { '~standard': WritableConsoleServerPortSchema['~standard'] },
  response: { '~standard': ConsoleServerPortSchema['~standard'] },
})

export const postDcimConsoleServerPortsIndexHandler = defineHandler({
  json: { '~standard': WritableConsoleServerPortSchema['~standard'] },
  response: { '~standard': ConsoleServerPortSchema['~standard'] },
})

export const deleteDcimConsoleServerPortsIndexHandler = defineHandler({})

export const patchDcimConsoleServerPortsIndexHandler = defineHandler({
  json: { '~standard': WritableConsoleServerPortSchema['~standard'] },
  response: { '~standard': ConsoleServerPortSchema['~standard'] },
})

export const getDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConsoleServerPortSchema['~standard'] },
})

export const putDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableConsoleServerPortSchema['~standard'] },
  response: { '~standard': ConsoleServerPortSchema['~standard'] },
})

export const deleteDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableConsoleServerPortSchema['~standard'] },
  response: { '~standard': ConsoleServerPortSchema['~standard'] },
})

export const getDcimConsoleServerPortsIdTraceIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConsoleServerPortSchema['~standard'] },
})

export const getDcimDeviceBayTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'devicetype_id?': 'string',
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
      'devicetype_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeviceBayTemplateSchema).array(),
    })['~standard'],
  },
})

export const putDcimDeviceBayTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceBayTemplateSchema['~standard'] },
  response: { '~standard': DeviceBayTemplateSchema['~standard'] },
})

export const postDcimDeviceBayTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceBayTemplateSchema['~standard'] },
  response: { '~standard': DeviceBayTemplateSchema['~standard'] },
})

export const deleteDcimDeviceBayTemplatesIndexHandler = defineHandler({})

export const patchDcimDeviceBayTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceBayTemplateSchema['~standard'] },
  response: { '~standard': DeviceBayTemplateSchema['~standard'] },
})

export const getDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DeviceBayTemplateSchema['~standard'] },
})

export const putDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableDeviceBayTemplateSchema['~standard'] },
  response: { '~standard': DeviceBayTemplateSchema['~standard'] },
})

export const deleteDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableDeviceBayTemplateSchema['~standard'] },
  response: { '~standard': DeviceBayTemplateSchema['~standard'] },
})

export const getDcimDeviceBaysIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'description?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'rack_id__n?': 'string',
      'rack__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'virtual_chassis_id__n?': 'string',
      'virtual_chassis__n?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeviceBaySchema).array(),
    })['~standard'],
  },
})

export const putDcimDeviceBaysIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceBaySchema['~standard'] },
  response: { '~standard': DeviceBaySchema['~standard'] },
})

export const postDcimDeviceBaysIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceBaySchema['~standard'] },
  response: { '~standard': DeviceBaySchema['~standard'] },
})

export const deleteDcimDeviceBaysIndexHandler = defineHandler({})

export const patchDcimDeviceBaysIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceBaySchema['~standard'] },
  response: { '~standard': DeviceBaySchema['~standard'] },
})

export const getDcimDeviceBaysIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DeviceBaySchema['~standard'] },
})

export const putDcimDeviceBaysIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableDeviceBaySchema['~standard'] },
  response: { '~standard': DeviceBaySchema['~standard'] },
})

export const deleteDcimDeviceBaysIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimDeviceBaysIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableDeviceBaySchema['~standard'] },
  response: { '~standard': DeviceBaySchema['~standard'] },
})

export const getDcimDeviceRolesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'color?': 'string',
      'vm_role?': 'string',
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
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
      'color__empty?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeviceRoleSchema).array(),
    })['~standard'],
  },
})

export const putDcimDeviceRolesIndexHandler = defineHandler({
  json: { '~standard': DeviceRoleSchema['~standard'] },
  response: { '~standard': DeviceRoleSchema['~standard'] },
})

export const postDcimDeviceRolesIndexHandler = defineHandler({
  json: { '~standard': DeviceRoleSchema['~standard'] },
  response: { '~standard': DeviceRoleSchema['~standard'] },
})

export const deleteDcimDeviceRolesIndexHandler = defineHandler({})

export const patchDcimDeviceRolesIndexHandler = defineHandler({
  json: { '~standard': DeviceRoleSchema['~standard'] },
  response: { '~standard': DeviceRoleSchema['~standard'] },
})

export const getDcimDeviceRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DeviceRoleSchema['~standard'] },
})

export const putDcimDeviceRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': DeviceRoleSchema['~standard'] },
  response: { '~standard': DeviceRoleSchema['~standard'] },
})

export const deleteDcimDeviceRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimDeviceRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': DeviceRoleSchema['~standard'] },
  response: { '~standard': DeviceRoleSchema['~standard'] },
})

export const getDcimDeviceTypesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'model?': 'string',
      'slug?': 'string',
      'part_number?': 'string',
      'u_height?': 'string',
      'is_full_depth?': 'string',
      'subdevice_role?': 'string',
      'airflow?': 'string',
      'weight?': 'string',
      'weight_unit?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'manufacturer_id?': 'string',
      'manufacturer?': 'string',
      'has_front_image?': 'string',
      'has_rear_image?': 'string',
      'console_ports?': 'string',
      'console_server_ports?': 'string',
      'power_ports?': 'string',
      'power_outlets?': 'string',
      'interfaces?': 'string',
      'pass_through_ports?': 'string',
      'module_bays?': 'string',
      'device_bays?': 'string',
      'inventory_items?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'model__n?': 'string',
      'model__ic?': 'string',
      'model__nic?': 'string',
      'model__iew?': 'string',
      'model__niew?': 'string',
      'model__isw?': 'string',
      'model__nisw?': 'string',
      'model__ie?': 'string',
      'model__nie?': 'string',
      'model__empty?': 'string',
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
      'part_number__n?': 'string',
      'part_number__ic?': 'string',
      'part_number__nic?': 'string',
      'part_number__iew?': 'string',
      'part_number__niew?': 'string',
      'part_number__isw?': 'string',
      'part_number__nisw?': 'string',
      'part_number__ie?': 'string',
      'part_number__nie?': 'string',
      'part_number__empty?': 'string',
      'u_height__n?': 'string',
      'u_height__lte?': 'string',
      'u_height__lt?': 'string',
      'u_height__gte?': 'string',
      'u_height__gt?': 'string',
      'subdevice_role__n?': 'string',
      'airflow__n?': 'string',
      'weight__n?': 'string',
      'weight__lte?': 'string',
      'weight__lt?': 'string',
      'weight__gte?': 'string',
      'weight__gt?': 'string',
      'weight_unit__n?': 'string',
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
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeviceTypeSchema).array(),
    })['~standard'],
  },
})

export const putDcimDeviceTypesIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceTypeSchema['~standard'] },
  response: { '~standard': DeviceTypeSchema['~standard'] },
})

export const postDcimDeviceTypesIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceTypeSchema['~standard'] },
  response: { '~standard': DeviceTypeSchema['~standard'] },
})

export const deleteDcimDeviceTypesIndexHandler = defineHandler({})

export const patchDcimDeviceTypesIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceTypeSchema['~standard'] },
  response: { '~standard': DeviceTypeSchema['~standard'] },
})

export const getDcimDeviceTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DeviceTypeSchema['~standard'] },
})

export const putDcimDeviceTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableDeviceTypeSchema['~standard'] },
  response: { '~standard': DeviceTypeSchema['~standard'] },
})

export const deleteDcimDeviceTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimDeviceTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableDeviceTypeSchema['~standard'] },
  response: { '~standard': DeviceTypeSchema['~standard'] },
})

export const getDcimDevicesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'asset_tag?': 'string',
      'face?': 'string',
      'position?': 'string',
      'airflow?': 'string',
      'vc_position?': 'string',
      'vc_priority?': 'string',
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
      'manufacturer_id?': 'string',
      'manufacturer?': 'string',
      'device_type?': 'string',
      'device_type_id?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'parent_device_id?': 'string',
      'platform_id?': 'string',
      'platform?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'rack_id?': 'string',
      'cluster_id?': 'string',
      'model?': 'string',
      'name?': 'string',
      'status?': 'string',
      'is_full_depth?': 'string',
      'mac_address?': 'string',
      'serial?': 'string',
      'has_primary_ip?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis_member?': 'string',
      'console_ports?': 'string',
      'console_server_ports?': 'string',
      'power_ports?': 'string',
      'power_outlets?': 'string',
      'interfaces?': 'string',
      'pass_through_ports?': 'string',
      'module_bays?': 'string',
      'device_bays?': 'string',
      'primary_ip4_id?': 'string',
      'primary_ip6_id?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'asset_tag__n?': 'string',
      'asset_tag__ic?': 'string',
      'asset_tag__nic?': 'string',
      'asset_tag__iew?': 'string',
      'asset_tag__niew?': 'string',
      'asset_tag__isw?': 'string',
      'asset_tag__nisw?': 'string',
      'asset_tag__ie?': 'string',
      'asset_tag__nie?': 'string',
      'asset_tag__empty?': 'string',
      'face__n?': 'string',
      'position__n?': 'string',
      'position__lte?': 'string',
      'position__lt?': 'string',
      'position__gte?': 'string',
      'position__gt?': 'string',
      'airflow__n?': 'string',
      'vc_position__n?': 'string',
      'vc_position__lte?': 'string',
      'vc_position__lt?': 'string',
      'vc_position__gte?': 'string',
      'vc_position__gt?': 'string',
      'vc_priority__n?': 'string',
      'vc_priority__lte?': 'string',
      'vc_priority__lt?': 'string',
      'vc_priority__gte?': 'string',
      'vc_priority__gt?': 'string',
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
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
      'device_type__n?': 'string',
      'device_type_id__n?': 'string',
      'role_id__n?': 'string',
      'role__n?': 'string',
      'parent_device_id__n?': 'string',
      'platform_id__n?': 'string',
      'platform__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'rack_id__n?': 'string',
      'cluster_id__n?': 'string',
      'model__n?': 'string',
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
      'status__n?': 'string',
      'mac_address__n?': 'string',
      'mac_address__ic?': 'string',
      'mac_address__nic?': 'string',
      'mac_address__iew?': 'string',
      'mac_address__niew?': 'string',
      'mac_address__isw?': 'string',
      'mac_address__nisw?': 'string',
      'mac_address__ie?': 'string',
      'mac_address__nie?': 'string',
      'serial__n?': 'string',
      'serial__ic?': 'string',
      'serial__nic?': 'string',
      'serial__iew?': 'string',
      'serial__niew?': 'string',
      'serial__isw?': 'string',
      'serial__nisw?': 'string',
      'serial__ie?': 'string',
      'serial__nie?': 'string',
      'serial__empty?': 'string',
      'virtual_chassis_id__n?': 'string',
      'primary_ip4_id__n?': 'string',
      'primary_ip6_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeviceWithConfigContextSchema).array(),
    })['~standard'],
  },
})

export const putDcimDevicesIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceWithConfigContextSchema['~standard'] },
  response: { '~standard': DeviceWithConfigContextSchema['~standard'] },
})

export const postDcimDevicesIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceWithConfigContextSchema['~standard'] },
  response: { '~standard': DeviceWithConfigContextSchema['~standard'] },
})

export const deleteDcimDevicesIndexHandler = defineHandler({})

export const patchDcimDevicesIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceWithConfigContextSchema['~standard'] },
  response: { '~standard': DeviceWithConfigContextSchema['~standard'] },
})

export const getDcimDevicesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DeviceWithConfigContextSchema['~standard'] },
})

export const putDcimDevicesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableDeviceWithConfigContextSchema['~standard'] },
  response: { '~standard': DeviceWithConfigContextSchema['~standard'] },
})

export const deleteDcimDevicesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimDevicesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableDeviceWithConfigContextSchema['~standard'] },
  response: { '~standard': DeviceWithConfigContextSchema['~standard'] },
})

export const getDcimDevicesIdNapalmIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ method: 'string' })['~standard'] },
  response: { '~standard': DeviceNAPALMSchema['~standard'] },
})

export const getDcimFrontPortTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
      'color?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'devicetype_id?': 'string',
      'moduletype_id?': 'string',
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
      'type__n?': 'string',
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
      'color__empty?': 'string',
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
      'devicetype_id__n?': 'string',
      'moduletype_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(FrontPortTemplateSchema).array(),
    })['~standard'],
  },
})

export const putDcimFrontPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableFrontPortTemplateSchema['~standard'] },
  response: { '~standard': FrontPortTemplateSchema['~standard'] },
})

export const postDcimFrontPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableFrontPortTemplateSchema['~standard'] },
  response: { '~standard': FrontPortTemplateSchema['~standard'] },
})

export const deleteDcimFrontPortTemplatesIndexHandler = defineHandler({})

export const patchDcimFrontPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableFrontPortTemplateSchema['~standard'] },
  response: { '~standard': FrontPortTemplateSchema['~standard'] },
})

export const getDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FrontPortTemplateSchema['~standard'] },
})

export const putDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableFrontPortTemplateSchema['~standard'] },
  response: { '~standard': FrontPortTemplateSchema['~standard'] },
})

export const deleteDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableFrontPortTemplateSchema['~standard'] },
  response: { '~standard': FrontPortTemplateSchema['~standard'] },
})

export const getDcimFrontPortsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'type?': 'string',
      'color?': 'string',
      'description?': 'string',
      'cable_end?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis?': 'string',
      'module_id?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
      'occupied?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
      'type__n?': 'string',
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
      'color__empty?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'rack_id__n?': 'string',
      'rack__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'virtual_chassis_id__n?': 'string',
      'virtual_chassis__n?': 'string',
      'module_id__n?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(FrontPortSchema).array(),
    })['~standard'],
  },
})

export const putDcimFrontPortsIndexHandler = defineHandler({
  json: { '~standard': WritableFrontPortSchema['~standard'] },
  response: { '~standard': FrontPortSchema['~standard'] },
})

export const postDcimFrontPortsIndexHandler = defineHandler({
  json: { '~standard': WritableFrontPortSchema['~standard'] },
  response: { '~standard': FrontPortSchema['~standard'] },
})

export const deleteDcimFrontPortsIndexHandler = defineHandler({})

export const patchDcimFrontPortsIndexHandler = defineHandler({
  json: { '~standard': WritableFrontPortSchema['~standard'] },
  response: { '~standard': FrontPortSchema['~standard'] },
})

export const getDcimFrontPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FrontPortSchema['~standard'] },
})

export const putDcimFrontPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableFrontPortSchema['~standard'] },
  response: { '~standard': FrontPortSchema['~standard'] },
})

export const deleteDcimFrontPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimFrontPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableFrontPortSchema['~standard'] },
  response: { '~standard': FrontPortSchema['~standard'] },
})

export const getDcimFrontPortsIdPathsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FrontPortSchema['~standard'] },
})

export const getDcimInterfaceTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
      'mgmt_only?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'devicetype_id?': 'string',
      'moduletype_id?': 'string',
      'poe_mode?': 'string',
      'poe_type?': 'string',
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
      'type__n?': 'string',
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
      'devicetype_id__n?': 'string',
      'moduletype_id__n?': 'string',
      'poe_mode__n?': 'string',
      'poe_type__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(InterfaceTemplateSchema).array(),
    })['~standard'],
  },
})

export const putDcimInterfaceTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableInterfaceTemplateSchema['~standard'] },
  response: { '~standard': InterfaceTemplateSchema['~standard'] },
})

export const postDcimInterfaceTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableInterfaceTemplateSchema['~standard'] },
  response: { '~standard': InterfaceTemplateSchema['~standard'] },
})

export const deleteDcimInterfaceTemplatesIndexHandler = defineHandler({})

export const patchDcimInterfaceTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableInterfaceTemplateSchema['~standard'] },
  response: { '~standard': InterfaceTemplateSchema['~standard'] },
})

export const getDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InterfaceTemplateSchema['~standard'] },
})

export const putDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableInterfaceTemplateSchema['~standard'] },
  response: { '~standard': InterfaceTemplateSchema['~standard'] },
})

export const deleteDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableInterfaceTemplateSchema['~standard'] },
  response: { '~standard': InterfaceTemplateSchema['~standard'] },
})

export const getDcimInterfacesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'type?': 'string',
      'enabled?': 'string',
      'mtu?': 'string',
      'mgmt_only?': 'string',
      'poe_mode?': 'string',
      'poe_type?': 'string',
      'mode?': 'string',
      'rf_role?': 'string',
      'rf_channel?': 'string',
      'rf_channel_frequency?': 'string',
      'rf_channel_width?': 'string',
      'tx_power?': 'string',
      'description?': 'string',
      'cable_end?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis?': 'string',
      'module_id?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
      'occupied?': 'string',
      'connected?': 'string',
      'kind?': 'string',
      'parent_id?': 'string',
      'bridge_id?': 'string',
      'lag_id?': 'string',
      'speed?': 'string',
      'duplex?': 'string',
      'mac_address?': 'string',
      'wwn?': 'string',
      'vlan_id?': 'string',
      'vlan?': 'string',
      'vrf_id?': 'string',
      'vrf?': 'string',
      'vdc_id?': 'string',
      'vdc_identifier?': 'string',
      'vdc?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
      'type__n?': 'string',
      'mtu__n?': 'string',
      'mtu__lte?': 'string',
      'mtu__lt?': 'string',
      'mtu__gte?': 'string',
      'mtu__gt?': 'string',
      'poe_mode__n?': 'string',
      'poe_type__n?': 'string',
      'mode__n?': 'string',
      'rf_role__n?': 'string',
      'rf_channel__n?': 'string',
      'rf_channel_frequency__n?': 'string',
      'rf_channel_frequency__lte?': 'string',
      'rf_channel_frequency__lt?': 'string',
      'rf_channel_frequency__gte?': 'string',
      'rf_channel_frequency__gt?': 'string',
      'rf_channel_width__n?': 'string',
      'rf_channel_width__lte?': 'string',
      'rf_channel_width__lt?': 'string',
      'rf_channel_width__gte?': 'string',
      'rf_channel_width__gt?': 'string',
      'tx_power__n?': 'string',
      'tx_power__lte?': 'string',
      'tx_power__lt?': 'string',
      'tx_power__gte?': 'string',
      'tx_power__gt?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'rack_id__n?': 'string',
      'rack__n?': 'string',
      'virtual_chassis_id__n?': 'string',
      'virtual_chassis__n?': 'string',
      'module_id__n?': 'string',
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
      'parent_id__n?': 'string',
      'bridge_id__n?': 'string',
      'lag_id__n?': 'string',
      'speed__n?': 'string',
      'speed__lte?': 'string',
      'speed__lt?': 'string',
      'speed__gte?': 'string',
      'speed__gt?': 'string',
      'duplex__n?': 'string',
      'mac_address__n?': 'string',
      'mac_address__ic?': 'string',
      'mac_address__nic?': 'string',
      'mac_address__iew?': 'string',
      'mac_address__niew?': 'string',
      'mac_address__isw?': 'string',
      'mac_address__nisw?': 'string',
      'mac_address__ie?': 'string',
      'mac_address__nie?': 'string',
      'wwn__n?': 'string',
      'wwn__ic?': 'string',
      'wwn__nic?': 'string',
      'wwn__iew?': 'string',
      'wwn__niew?': 'string',
      'wwn__isw?': 'string',
      'wwn__nisw?': 'string',
      'wwn__ie?': 'string',
      'wwn__nie?': 'string',
      'vrf_id__n?': 'string',
      'vrf__n?': 'string',
      'vdc_id__n?': 'string',
      'vdc_identifier__n?': 'string',
      'vdc__n?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(InterfaceSchema).array(),
    })['~standard'],
  },
})

export const putDcimInterfacesIndexHandler = defineHandler({
  json: { '~standard': WritableInterfaceSchema['~standard'] },
  response: { '~standard': InterfaceSchema['~standard'] },
})

export const postDcimInterfacesIndexHandler = defineHandler({
  json: { '~standard': WritableInterfaceSchema['~standard'] },
  response: { '~standard': InterfaceSchema['~standard'] },
})

export const deleteDcimInterfacesIndexHandler = defineHandler({})

export const patchDcimInterfacesIndexHandler = defineHandler({
  json: { '~standard': WritableInterfaceSchema['~standard'] },
  response: { '~standard': InterfaceSchema['~standard'] },
})

export const getDcimInterfacesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InterfaceSchema['~standard'] },
})

export const putDcimInterfacesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableInterfaceSchema['~standard'] },
  response: { '~standard': InterfaceSchema['~standard'] },
})

export const deleteDcimInterfacesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimInterfacesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableInterfaceSchema['~standard'] },
  response: { '~standard': InterfaceSchema['~standard'] },
})

export const getDcimInterfacesIdTraceIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InterfaceSchema['~standard'] },
})

export const getDcimInventoryItemRolesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'color?': 'string',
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
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
      'color__empty?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(InventoryItemRoleSchema).array(),
    })['~standard'],
  },
})

export const putDcimInventoryItemRolesIndexHandler = defineHandler({
  json: { '~standard': InventoryItemRoleSchema['~standard'] },
  response: { '~standard': InventoryItemRoleSchema['~standard'] },
})

export const postDcimInventoryItemRolesIndexHandler = defineHandler({
  json: { '~standard': InventoryItemRoleSchema['~standard'] },
  response: { '~standard': InventoryItemRoleSchema['~standard'] },
})

export const deleteDcimInventoryItemRolesIndexHandler = defineHandler({})

export const patchDcimInventoryItemRolesIndexHandler = defineHandler({
  json: { '~standard': InventoryItemRoleSchema['~standard'] },
  response: { '~standard': InventoryItemRoleSchema['~standard'] },
})

export const getDcimInventoryItemRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InventoryItemRoleSchema['~standard'] },
})

export const putDcimInventoryItemRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': InventoryItemRoleSchema['~standard'] },
  response: { '~standard': InventoryItemRoleSchema['~standard'] },
})

export const deleteDcimInventoryItemRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimInventoryItemRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': InventoryItemRoleSchema['~standard'] },
  response: { '~standard': InventoryItemRoleSchema['~standard'] },
})

export const getDcimInventoryItemTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'part_id?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'devicetype_id?': 'string',
      'parent_id?': 'string',
      'manufacturer_id?': 'string',
      'manufacturer?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'component_type?': 'string',
      'component_id?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
      'part_id__n?': 'string',
      'part_id__ic?': 'string',
      'part_id__nic?': 'string',
      'part_id__iew?': 'string',
      'part_id__niew?': 'string',
      'part_id__isw?': 'string',
      'part_id__nisw?': 'string',
      'part_id__ie?': 'string',
      'part_id__nie?': 'string',
      'part_id__empty?': 'string',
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
      'devicetype_id__n?': 'string',
      'parent_id__n?': 'string',
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
      'role_id__n?': 'string',
      'role__n?': 'string',
      'component_type__n?': 'string',
      'component_id__n?': 'string',
      'component_id__lte?': 'string',
      'component_id__lt?': 'string',
      'component_id__gte?': 'string',
      'component_id__gt?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(InventoryItemTemplateSchema).array(),
    })['~standard'],
  },
})

export const putDcimInventoryItemTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableInventoryItemTemplateSchema['~standard'] },
  response: { '~standard': InventoryItemTemplateSchema['~standard'] },
})

export const postDcimInventoryItemTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableInventoryItemTemplateSchema['~standard'] },
  response: { '~standard': InventoryItemTemplateSchema['~standard'] },
})

export const deleteDcimInventoryItemTemplatesIndexHandler = defineHandler({})

export const patchDcimInventoryItemTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableInventoryItemTemplateSchema['~standard'] },
  response: { '~standard': InventoryItemTemplateSchema['~standard'] },
})

export const getDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InventoryItemTemplateSchema['~standard'] },
})

export const putDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableInventoryItemTemplateSchema['~standard'] },
  response: { '~standard': InventoryItemTemplateSchema['~standard'] },
})

export const deleteDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableInventoryItemTemplateSchema['~standard'] },
  response: { '~standard': InventoryItemTemplateSchema['~standard'] },
})

export const getDcimInventoryItemsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'part_id?': 'string',
      'asset_tag?': 'string',
      'discovered?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'tag?': 'string',
      'parent_id?': 'string',
      'manufacturer_id?': 'string',
      'manufacturer?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'component_type?': 'string',
      'component_id?': 'string',
      'serial?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
      'part_id__n?': 'string',
      'part_id__ic?': 'string',
      'part_id__nic?': 'string',
      'part_id__iew?': 'string',
      'part_id__niew?': 'string',
      'part_id__isw?': 'string',
      'part_id__nisw?': 'string',
      'part_id__ie?': 'string',
      'part_id__nie?': 'string',
      'part_id__empty?': 'string',
      'asset_tag__n?': 'string',
      'asset_tag__ic?': 'string',
      'asset_tag__nic?': 'string',
      'asset_tag__iew?': 'string',
      'asset_tag__niew?': 'string',
      'asset_tag__isw?': 'string',
      'asset_tag__nisw?': 'string',
      'asset_tag__ie?': 'string',
      'asset_tag__nie?': 'string',
      'asset_tag__empty?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'rack_id__n?': 'string',
      'rack__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'virtual_chassis_id__n?': 'string',
      'virtual_chassis__n?': 'string',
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
      'parent_id__n?': 'string',
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
      'role_id__n?': 'string',
      'role__n?': 'string',
      'component_type__n?': 'string',
      'component_id__n?': 'string',
      'component_id__lte?': 'string',
      'component_id__lt?': 'string',
      'component_id__gte?': 'string',
      'component_id__gt?': 'string',
      'serial__n?': 'string',
      'serial__ic?': 'string',
      'serial__nic?': 'string',
      'serial__iew?': 'string',
      'serial__niew?': 'string',
      'serial__isw?': 'string',
      'serial__nisw?': 'string',
      'serial__ie?': 'string',
      'serial__nie?': 'string',
      'serial__empty?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(InventoryItemSchema).array(),
    })['~standard'],
  },
})

export const putDcimInventoryItemsIndexHandler = defineHandler({
  json: { '~standard': WritableInventoryItemSchema['~standard'] },
  response: { '~standard': InventoryItemSchema['~standard'] },
})

export const postDcimInventoryItemsIndexHandler = defineHandler({
  json: { '~standard': WritableInventoryItemSchema['~standard'] },
  response: { '~standard': InventoryItemSchema['~standard'] },
})

export const deleteDcimInventoryItemsIndexHandler = defineHandler({})

export const patchDcimInventoryItemsIndexHandler = defineHandler({
  json: { '~standard': WritableInventoryItemSchema['~standard'] },
  response: { '~standard': InventoryItemSchema['~standard'] },
})

export const getDcimInventoryItemsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InventoryItemSchema['~standard'] },
})

export const putDcimInventoryItemsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableInventoryItemSchema['~standard'] },
  response: { '~standard': InventoryItemSchema['~standard'] },
})

export const deleteDcimInventoryItemsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimInventoryItemsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableInventoryItemSchema['~standard'] },
  response: { '~standard': InventoryItemSchema['~standard'] },
})

export const getDcimLocationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'status?': 'string',
      'description?': 'string',
      'tenant_group_id?': 'string',
      'tenant_group?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'contact?': 'string',
      'contact_role?': 'string',
      'contact_group?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'parent_id?': 'string',
      'parent?': 'string',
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
      'status__n?': 'string',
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
      'contact__n?': 'string',
      'contact_role__n?': 'string',
      'contact_group__n?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'parent_id__n?': 'string',
      'parent__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(LocationSchema).array(),
    })['~standard'],
  },
})

export const putDcimLocationsIndexHandler = defineHandler({
  json: { '~standard': WritableLocationSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const postDcimLocationsIndexHandler = defineHandler({
  json: { '~standard': WritableLocationSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const deleteDcimLocationsIndexHandler = defineHandler({})

export const patchDcimLocationsIndexHandler = defineHandler({
  json: { '~standard': WritableLocationSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const getDcimLocationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': LocationSchema['~standard'] },
})

export const putDcimLocationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableLocationSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const deleteDcimLocationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimLocationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableLocationSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const getDcimManufacturersIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ManufacturerSchema).array(),
    })['~standard'],
  },
})

export const putDcimManufacturersIndexHandler = defineHandler({
  json: { '~standard': ManufacturerSchema['~standard'] },
  response: { '~standard': ManufacturerSchema['~standard'] },
})

export const postDcimManufacturersIndexHandler = defineHandler({
  json: { '~standard': ManufacturerSchema['~standard'] },
  response: { '~standard': ManufacturerSchema['~standard'] },
})

export const deleteDcimManufacturersIndexHandler = defineHandler({})

export const patchDcimManufacturersIndexHandler = defineHandler({
  json: { '~standard': ManufacturerSchema['~standard'] },
  response: { '~standard': ManufacturerSchema['~standard'] },
})

export const getDcimManufacturersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ManufacturerSchema['~standard'] },
})

export const putDcimManufacturersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ManufacturerSchema['~standard'] },
  response: { '~standard': ManufacturerSchema['~standard'] },
})

export const deleteDcimManufacturersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimManufacturersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ManufacturerSchema['~standard'] },
  response: { '~standard': ManufacturerSchema['~standard'] },
})

export const getDcimModuleBayTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'devicetype_id?': 'string',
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
      'devicetype_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ModuleBayTemplateSchema).array(),
    })['~standard'],
  },
})

export const putDcimModuleBayTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableModuleBayTemplateSchema['~standard'] },
  response: { '~standard': ModuleBayTemplateSchema['~standard'] },
})

export const postDcimModuleBayTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableModuleBayTemplateSchema['~standard'] },
  response: { '~standard': ModuleBayTemplateSchema['~standard'] },
})

export const deleteDcimModuleBayTemplatesIndexHandler = defineHandler({})

export const patchDcimModuleBayTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableModuleBayTemplateSchema['~standard'] },
  response: { '~standard': ModuleBayTemplateSchema['~standard'] },
})

export const getDcimModuleBayTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ModuleBayTemplateSchema['~standard'] },
})

export const putDcimModuleBayTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableModuleBayTemplateSchema['~standard'] },
  response: { '~standard': ModuleBayTemplateSchema['~standard'] },
})

export const deleteDcimModuleBayTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimModuleBayTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableModuleBayTemplateSchema['~standard'] },
  response: { '~standard': ModuleBayTemplateSchema['~standard'] },
})

export const getDcimModuleBaysIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'description?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'rack_id__n?': 'string',
      'rack__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'virtual_chassis_id__n?': 'string',
      'virtual_chassis__n?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ModuleBaySchema).array(),
    })['~standard'],
  },
})

export const putDcimModuleBaysIndexHandler = defineHandler({
  json: { '~standard': WritableModuleBaySchema['~standard'] },
  response: { '~standard': ModuleBaySchema['~standard'] },
})

export const postDcimModuleBaysIndexHandler = defineHandler({
  json: { '~standard': WritableModuleBaySchema['~standard'] },
  response: { '~standard': ModuleBaySchema['~standard'] },
})

export const deleteDcimModuleBaysIndexHandler = defineHandler({})

export const patchDcimModuleBaysIndexHandler = defineHandler({
  json: { '~standard': WritableModuleBaySchema['~standard'] },
  response: { '~standard': ModuleBaySchema['~standard'] },
})

export const getDcimModuleBaysIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ModuleBaySchema['~standard'] },
})

export const putDcimModuleBaysIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableModuleBaySchema['~standard'] },
  response: { '~standard': ModuleBaySchema['~standard'] },
})

export const deleteDcimModuleBaysIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimModuleBaysIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableModuleBaySchema['~standard'] },
  response: { '~standard': ModuleBaySchema['~standard'] },
})

export const getDcimModuleTypesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'model?': 'string',
      'part_number?': 'string',
      'weight?': 'string',
      'weight_unit?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'manufacturer_id?': 'string',
      'manufacturer?': 'string',
      'console_ports?': 'string',
      'console_server_ports?': 'string',
      'power_ports?': 'string',
      'power_outlets?': 'string',
      'interfaces?': 'string',
      'pass_through_ports?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'model__n?': 'string',
      'model__ic?': 'string',
      'model__nic?': 'string',
      'model__iew?': 'string',
      'model__niew?': 'string',
      'model__isw?': 'string',
      'model__nisw?': 'string',
      'model__ie?': 'string',
      'model__nie?': 'string',
      'model__empty?': 'string',
      'part_number__n?': 'string',
      'part_number__ic?': 'string',
      'part_number__nic?': 'string',
      'part_number__iew?': 'string',
      'part_number__niew?': 'string',
      'part_number__isw?': 'string',
      'part_number__nisw?': 'string',
      'part_number__ie?': 'string',
      'part_number__nie?': 'string',
      'part_number__empty?': 'string',
      'weight__n?': 'string',
      'weight__lte?': 'string',
      'weight__lt?': 'string',
      'weight__gte?': 'string',
      'weight__gt?': 'string',
      'weight_unit__n?': 'string',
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
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ModuleTypeSchema).array(),
    })['~standard'],
  },
})

export const putDcimModuleTypesIndexHandler = defineHandler({
  json: { '~standard': WritableModuleTypeSchema['~standard'] },
  response: { '~standard': ModuleTypeSchema['~standard'] },
})

export const postDcimModuleTypesIndexHandler = defineHandler({
  json: { '~standard': WritableModuleTypeSchema['~standard'] },
  response: { '~standard': ModuleTypeSchema['~standard'] },
})

export const deleteDcimModuleTypesIndexHandler = defineHandler({})

export const patchDcimModuleTypesIndexHandler = defineHandler({
  json: { '~standard': WritableModuleTypeSchema['~standard'] },
  response: { '~standard': ModuleTypeSchema['~standard'] },
})

export const getDcimModuleTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ModuleTypeSchema['~standard'] },
})

export const putDcimModuleTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableModuleTypeSchema['~standard'] },
  response: { '~standard': ModuleTypeSchema['~standard'] },
})

export const deleteDcimModuleTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimModuleTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableModuleTypeSchema['~standard'] },
  response: { '~standard': ModuleTypeSchema['~standard'] },
})

export const getDcimModulesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'status?': 'string',
      'asset_tag?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'manufacturer_id?': 'string',
      'manufacturer?': 'string',
      'module_type_id?': 'string',
      'module_type?': 'string',
      'module_bay_id?': 'string',
      'device_id?': 'string',
      'serial?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'status__n?': 'string',
      'asset_tag__n?': 'string',
      'asset_tag__ic?': 'string',
      'asset_tag__nic?': 'string',
      'asset_tag__iew?': 'string',
      'asset_tag__niew?': 'string',
      'asset_tag__isw?': 'string',
      'asset_tag__nisw?': 'string',
      'asset_tag__ie?': 'string',
      'asset_tag__nie?': 'string',
      'asset_tag__empty?': 'string',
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
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
      'module_type_id__n?': 'string',
      'module_type__n?': 'string',
      'module_bay_id__n?': 'string',
      'device_id__n?': 'string',
      'serial__n?': 'string',
      'serial__ic?': 'string',
      'serial__nic?': 'string',
      'serial__iew?': 'string',
      'serial__niew?': 'string',
      'serial__isw?': 'string',
      'serial__nisw?': 'string',
      'serial__ie?': 'string',
      'serial__nie?': 'string',
      'serial__empty?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ModuleSchema).array(),
    })['~standard'],
  },
})

export const putDcimModulesIndexHandler = defineHandler({
  json: { '~standard': WritableModuleSchema['~standard'] },
  response: { '~standard': ModuleSchema['~standard'] },
})

export const postDcimModulesIndexHandler = defineHandler({
  json: { '~standard': WritableModuleSchema['~standard'] },
  response: { '~standard': ModuleSchema['~standard'] },
})

export const deleteDcimModulesIndexHandler = defineHandler({})

export const patchDcimModulesIndexHandler = defineHandler({
  json: { '~standard': WritableModuleSchema['~standard'] },
  response: { '~standard': ModuleSchema['~standard'] },
})

export const getDcimModulesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ModuleSchema['~standard'] },
})

export const putDcimModulesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableModuleSchema['~standard'] },
  response: { '~standard': ModuleSchema['~standard'] },
})

export const deleteDcimModulesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimModulesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableModuleSchema['~standard'] },
  response: { '~standard': ModuleSchema['~standard'] },
})

export const getDcimPlatformsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'napalm_driver?': 'string',
      'description?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'manufacturer_id?': 'string',
      'manufacturer?': 'string',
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
      'napalm_driver__n?': 'string',
      'napalm_driver__ic?': 'string',
      'napalm_driver__nic?': 'string',
      'napalm_driver__iew?': 'string',
      'napalm_driver__niew?': 'string',
      'napalm_driver__isw?': 'string',
      'napalm_driver__nisw?': 'string',
      'napalm_driver__ie?': 'string',
      'napalm_driver__nie?': 'string',
      'napalm_driver__empty?': 'string',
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
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PlatformSchema).array(),
    })['~standard'],
  },
})

export const putDcimPlatformsIndexHandler = defineHandler({
  json: { '~standard': WritablePlatformSchema['~standard'] },
  response: { '~standard': PlatformSchema['~standard'] },
})

export const postDcimPlatformsIndexHandler = defineHandler({
  json: { '~standard': WritablePlatformSchema['~standard'] },
  response: { '~standard': PlatformSchema['~standard'] },
})

export const deleteDcimPlatformsIndexHandler = defineHandler({})

export const patchDcimPlatformsIndexHandler = defineHandler({
  json: { '~standard': WritablePlatformSchema['~standard'] },
  response: { '~standard': PlatformSchema['~standard'] },
})

export const getDcimPlatformsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PlatformSchema['~standard'] },
})

export const putDcimPlatformsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePlatformSchema['~standard'] },
  response: { '~standard': PlatformSchema['~standard'] },
})

export const deleteDcimPlatformsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimPlatformsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePlatformSchema['~standard'] },
  response: { '~standard': PlatformSchema['~standard'] },
})

export const getDcimPowerFeedsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'status?': 'string',
      'type?': 'string',
      'supply?': 'string',
      'phase?': 'string',
      'voltage?': 'string',
      'amperage?': 'string',
      'max_utilization?': 'string',
      'cable_end?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
      'occupied?': 'string',
      'connected?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'power_panel_id?': 'string',
      'rack_id?': 'string',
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
      'status__n?': 'string',
      'type__n?': 'string',
      'supply__n?': 'string',
      'phase__n?': 'string',
      'voltage__n?': 'string',
      'voltage__lte?': 'string',
      'voltage__lt?': 'string',
      'voltage__gte?': 'string',
      'voltage__gt?': 'string',
      'amperage__n?': 'string',
      'amperage__lte?': 'string',
      'amperage__lt?': 'string',
      'amperage__gte?': 'string',
      'amperage__gt?': 'string',
      'max_utilization__n?': 'string',
      'max_utilization__lte?': 'string',
      'max_utilization__lt?': 'string',
      'max_utilization__gte?': 'string',
      'max_utilization__gt?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'power_panel_id__n?': 'string',
      'rack_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerFeedSchema).array(),
    })['~standard'],
  },
})

export const putDcimPowerFeedsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerFeedSchema['~standard'] },
  response: { '~standard': PowerFeedSchema['~standard'] },
})

export const postDcimPowerFeedsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerFeedSchema['~standard'] },
  response: { '~standard': PowerFeedSchema['~standard'] },
})

export const deleteDcimPowerFeedsIndexHandler = defineHandler({})

export const patchDcimPowerFeedsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerFeedSchema['~standard'] },
  response: { '~standard': PowerFeedSchema['~standard'] },
})

export const getDcimPowerFeedsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PowerFeedSchema['~standard'] },
})

export const putDcimPowerFeedsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerFeedSchema['~standard'] },
  response: { '~standard': PowerFeedSchema['~standard'] },
})

export const deleteDcimPowerFeedsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimPowerFeedsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerFeedSchema['~standard'] },
  response: { '~standard': PowerFeedSchema['~standard'] },
})

export const getDcimPowerFeedsIdTraceIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PowerFeedSchema['~standard'] },
})

export const getDcimPowerOutletTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
      'feed_leg?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'devicetype_id?': 'string',
      'moduletype_id?': 'string',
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
      'type__n?': 'string',
      'feed_leg__n?': 'string',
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
      'devicetype_id__n?': 'string',
      'moduletype_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerOutletTemplateSchema).array(),
    })['~standard'],
  },
})

export const putDcimPowerOutletTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritablePowerOutletTemplateSchema['~standard'] },
  response: { '~standard': PowerOutletTemplateSchema['~standard'] },
})

export const postDcimPowerOutletTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritablePowerOutletTemplateSchema['~standard'] },
  response: { '~standard': PowerOutletTemplateSchema['~standard'] },
})

export const deleteDcimPowerOutletTemplatesIndexHandler = defineHandler({})

export const patchDcimPowerOutletTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritablePowerOutletTemplateSchema['~standard'] },
  response: { '~standard': PowerOutletTemplateSchema['~standard'] },
})

export const getDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PowerOutletTemplateSchema['~standard'] },
})

export const putDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerOutletTemplateSchema['~standard'] },
  response: { '~standard': PowerOutletTemplateSchema['~standard'] },
})

export const deleteDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerOutletTemplateSchema['~standard'] },
  response: { '~standard': PowerOutletTemplateSchema['~standard'] },
})

export const getDcimPowerOutletsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'feed_leg?': 'string',
      'description?': 'string',
      'cable_end?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis?': 'string',
      'module_id?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
      'occupied?': 'string',
      'connected?': 'string',
      'type?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
      'feed_leg__n?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'rack_id__n?': 'string',
      'rack__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'virtual_chassis_id__n?': 'string',
      'virtual_chassis__n?': 'string',
      'module_id__n?': 'string',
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
      'type__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerOutletSchema).array(),
    })['~standard'],
  },
})

export const putDcimPowerOutletsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerOutletSchema['~standard'] },
  response: { '~standard': PowerOutletSchema['~standard'] },
})

export const postDcimPowerOutletsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerOutletSchema['~standard'] },
  response: { '~standard': PowerOutletSchema['~standard'] },
})

export const deleteDcimPowerOutletsIndexHandler = defineHandler({})

export const patchDcimPowerOutletsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerOutletSchema['~standard'] },
  response: { '~standard': PowerOutletSchema['~standard'] },
})

export const getDcimPowerOutletsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PowerOutletSchema['~standard'] },
})

export const putDcimPowerOutletsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerOutletSchema['~standard'] },
  response: { '~standard': PowerOutletSchema['~standard'] },
})

export const deleteDcimPowerOutletsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimPowerOutletsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerOutletSchema['~standard'] },
  response: { '~standard': PowerOutletSchema['~standard'] },
})

export const getDcimPowerOutletsIdTraceIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PowerOutletSchema['~standard'] },
})

export const getDcimPowerPanelsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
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
      'location_id?': 'string',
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
      'contact__n?': 'string',
      'contact_role__n?': 'string',
      'contact_group__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerPanelSchema).array(),
    })['~standard'],
  },
})

export const putDcimPowerPanelsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerPanelSchema['~standard'] },
  response: { '~standard': PowerPanelSchema['~standard'] },
})

export const postDcimPowerPanelsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerPanelSchema['~standard'] },
  response: { '~standard': PowerPanelSchema['~standard'] },
})

export const deleteDcimPowerPanelsIndexHandler = defineHandler({})

export const patchDcimPowerPanelsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerPanelSchema['~standard'] },
  response: { '~standard': PowerPanelSchema['~standard'] },
})

export const getDcimPowerPanelsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PowerPanelSchema['~standard'] },
})

export const putDcimPowerPanelsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerPanelSchema['~standard'] },
  response: { '~standard': PowerPanelSchema['~standard'] },
})

export const deleteDcimPowerPanelsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimPowerPanelsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerPanelSchema['~standard'] },
  response: { '~standard': PowerPanelSchema['~standard'] },
})

export const getDcimPowerPortTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
      'maximum_draw?': 'string',
      'allocated_draw?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'devicetype_id?': 'string',
      'moduletype_id?': 'string',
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
      'type__n?': 'string',
      'maximum_draw__n?': 'string',
      'maximum_draw__lte?': 'string',
      'maximum_draw__lt?': 'string',
      'maximum_draw__gte?': 'string',
      'maximum_draw__gt?': 'string',
      'allocated_draw__n?': 'string',
      'allocated_draw__lte?': 'string',
      'allocated_draw__lt?': 'string',
      'allocated_draw__gte?': 'string',
      'allocated_draw__gt?': 'string',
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
      'devicetype_id__n?': 'string',
      'moduletype_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerPortTemplateSchema).array(),
    })['~standard'],
  },
})

export const putDcimPowerPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritablePowerPortTemplateSchema['~standard'] },
  response: { '~standard': PowerPortTemplateSchema['~standard'] },
})

export const postDcimPowerPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritablePowerPortTemplateSchema['~standard'] },
  response: { '~standard': PowerPortTemplateSchema['~standard'] },
})

export const deleteDcimPowerPortTemplatesIndexHandler = defineHandler({})

export const patchDcimPowerPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritablePowerPortTemplateSchema['~standard'] },
  response: { '~standard': PowerPortTemplateSchema['~standard'] },
})

export const getDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PowerPortTemplateSchema['~standard'] },
})

export const putDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerPortTemplateSchema['~standard'] },
  response: { '~standard': PowerPortTemplateSchema['~standard'] },
})

export const deleteDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerPortTemplateSchema['~standard'] },
  response: { '~standard': PowerPortTemplateSchema['~standard'] },
})

export const getDcimPowerPortsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'maximum_draw?': 'string',
      'allocated_draw?': 'string',
      'description?': 'string',
      'cable_end?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis?': 'string',
      'module_id?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
      'occupied?': 'string',
      'connected?': 'string',
      'type?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
      'maximum_draw__n?': 'string',
      'maximum_draw__lte?': 'string',
      'maximum_draw__lt?': 'string',
      'maximum_draw__gte?': 'string',
      'maximum_draw__gt?': 'string',
      'allocated_draw__n?': 'string',
      'allocated_draw__lte?': 'string',
      'allocated_draw__lt?': 'string',
      'allocated_draw__gte?': 'string',
      'allocated_draw__gt?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'rack_id__n?': 'string',
      'rack__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'virtual_chassis_id__n?': 'string',
      'virtual_chassis__n?': 'string',
      'module_id__n?': 'string',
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
      'type__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerPortSchema).array(),
    })['~standard'],
  },
})

export const putDcimPowerPortsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerPortSchema['~standard'] },
  response: { '~standard': PowerPortSchema['~standard'] },
})

export const postDcimPowerPortsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerPortSchema['~standard'] },
  response: { '~standard': PowerPortSchema['~standard'] },
})

export const deleteDcimPowerPortsIndexHandler = defineHandler({})

export const patchDcimPowerPortsIndexHandler = defineHandler({
  json: { '~standard': WritablePowerPortSchema['~standard'] },
  response: { '~standard': PowerPortSchema['~standard'] },
})

export const getDcimPowerPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PowerPortSchema['~standard'] },
})

export const putDcimPowerPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerPortSchema['~standard'] },
  response: { '~standard': PowerPortSchema['~standard'] },
})

export const deleteDcimPowerPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimPowerPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePowerPortSchema['~standard'] },
  response: { '~standard': PowerPortSchema['~standard'] },
})

export const getDcimPowerPortsIdTraceIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PowerPortSchema['~standard'] },
})

export const getDcimRackReservationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'created?': 'string',
      'description?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'tenant_group_id?': 'string',
      'tenant_group?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'rack_id?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'user_id?': 'string',
      'user?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'created__n?': 'string',
      'created__lte?': 'string',
      'created__lt?': 'string',
      'created__gte?': 'string',
      'created__gt?': 'string',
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
      'rack_id__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'user_id__n?': 'string',
      'user__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RackReservationSchema).array(),
    })['~standard'],
  },
})

export const putDcimRackReservationsIndexHandler = defineHandler({
  json: { '~standard': WritableRackReservationSchema['~standard'] },
  response: { '~standard': RackReservationSchema['~standard'] },
})

export const postDcimRackReservationsIndexHandler = defineHandler({
  json: { '~standard': WritableRackReservationSchema['~standard'] },
  response: { '~standard': RackReservationSchema['~standard'] },
})

export const deleteDcimRackReservationsIndexHandler = defineHandler({})

export const patchDcimRackReservationsIndexHandler = defineHandler({
  json: { '~standard': WritableRackReservationSchema['~standard'] },
  response: { '~standard': RackReservationSchema['~standard'] },
})

export const getDcimRackReservationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RackReservationSchema['~standard'] },
})

export const putDcimRackReservationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRackReservationSchema['~standard'] },
  response: { '~standard': RackReservationSchema['~standard'] },
})

export const deleteDcimRackReservationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimRackReservationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRackReservationSchema['~standard'] },
  response: { '~standard': RackReservationSchema['~standard'] },
})

export const getDcimRackRolesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'color?': 'string',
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
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
      'color__empty?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RackRoleSchema).array(),
    })['~standard'],
  },
})

export const putDcimRackRolesIndexHandler = defineHandler({
  json: { '~standard': RackRoleSchema['~standard'] },
  response: { '~standard': RackRoleSchema['~standard'] },
})

export const postDcimRackRolesIndexHandler = defineHandler({
  json: { '~standard': RackRoleSchema['~standard'] },
  response: { '~standard': RackRoleSchema['~standard'] },
})

export const deleteDcimRackRolesIndexHandler = defineHandler({})

export const patchDcimRackRolesIndexHandler = defineHandler({
  json: { '~standard': RackRoleSchema['~standard'] },
  response: { '~standard': RackRoleSchema['~standard'] },
})

export const getDcimRackRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RackRoleSchema['~standard'] },
})

export const putDcimRackRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': RackRoleSchema['~standard'] },
  response: { '~standard': RackRoleSchema['~standard'] },
})

export const deleteDcimRackRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimRackRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': RackRoleSchema['~standard'] },
  response: { '~standard': RackRoleSchema['~standard'] },
})

export const getDcimRacksIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'facility_id?': 'string',
      'asset_tag?': 'string',
      'u_height?': 'string',
      'desc_units?': 'string',
      'outer_width?': 'string',
      'outer_depth?': 'string',
      'outer_unit?': 'string',
      'mounting_depth?': 'string',
      'weight?': 'string',
      'max_weight?': 'string',
      'weight_unit?': 'string',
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
      'location_id?': 'string',
      'location?': 'string',
      'status?': 'string',
      'type?': 'string',
      'width?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'serial?': 'string',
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
      'facility_id__n?': 'string',
      'facility_id__ic?': 'string',
      'facility_id__nic?': 'string',
      'facility_id__iew?': 'string',
      'facility_id__niew?': 'string',
      'facility_id__isw?': 'string',
      'facility_id__nisw?': 'string',
      'facility_id__ie?': 'string',
      'facility_id__nie?': 'string',
      'facility_id__empty?': 'string',
      'asset_tag__n?': 'string',
      'asset_tag__ic?': 'string',
      'asset_tag__nic?': 'string',
      'asset_tag__iew?': 'string',
      'asset_tag__niew?': 'string',
      'asset_tag__isw?': 'string',
      'asset_tag__nisw?': 'string',
      'asset_tag__ie?': 'string',
      'asset_tag__nie?': 'string',
      'asset_tag__empty?': 'string',
      'u_height__n?': 'string',
      'u_height__lte?': 'string',
      'u_height__lt?': 'string',
      'u_height__gte?': 'string',
      'u_height__gt?': 'string',
      'outer_width__n?': 'string',
      'outer_width__lte?': 'string',
      'outer_width__lt?': 'string',
      'outer_width__gte?': 'string',
      'outer_width__gt?': 'string',
      'outer_depth__n?': 'string',
      'outer_depth__lte?': 'string',
      'outer_depth__lt?': 'string',
      'outer_depth__gte?': 'string',
      'outer_depth__gt?': 'string',
      'outer_unit__n?': 'string',
      'mounting_depth__n?': 'string',
      'mounting_depth__lte?': 'string',
      'mounting_depth__lt?': 'string',
      'mounting_depth__gte?': 'string',
      'mounting_depth__gt?': 'string',
      'weight__n?': 'string',
      'weight__lte?': 'string',
      'weight__lt?': 'string',
      'weight__gte?': 'string',
      'weight__gt?': 'string',
      'max_weight__n?': 'string',
      'max_weight__lte?': 'string',
      'max_weight__lt?': 'string',
      'max_weight__gte?': 'string',
      'max_weight__gt?': 'string',
      'weight_unit__n?': 'string',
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
      'location_id__n?': 'string',
      'location__n?': 'string',
      'status__n?': 'string',
      'type__n?': 'string',
      'width__n?': 'string',
      'role_id__n?': 'string',
      'role__n?': 'string',
      'serial__n?': 'string',
      'serial__ic?': 'string',
      'serial__nic?': 'string',
      'serial__iew?': 'string',
      'serial__niew?': 'string',
      'serial__isw?': 'string',
      'serial__nisw?': 'string',
      'serial__ie?': 'string',
      'serial__nie?': 'string',
      'serial__empty?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RackSchema).array(),
    })['~standard'],
  },
})

export const putDcimRacksIndexHandler = defineHandler({
  json: { '~standard': WritableRackSchema['~standard'] },
  response: { '~standard': RackSchema['~standard'] },
})

export const postDcimRacksIndexHandler = defineHandler({
  json: { '~standard': WritableRackSchema['~standard'] },
  response: { '~standard': RackSchema['~standard'] },
})

export const deleteDcimRacksIndexHandler = defineHandler({})

export const patchDcimRacksIndexHandler = defineHandler({
  json: { '~standard': WritableRackSchema['~standard'] },
  response: { '~standard': RackSchema['~standard'] },
})

export const getDcimRacksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RackSchema['~standard'] },
})

export const putDcimRacksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRackSchema['~standard'] },
  response: { '~standard': RackSchema['~standard'] },
})

export const deleteDcimRacksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimRacksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRackSchema['~standard'] },
  response: { '~standard': RackSchema['~standard'] },
})

export const getDcimRacksIdElevationIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'q?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'face?': "'front' | 'rear'",
      'render?': "'json' | 'svg'",
      'unit_width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unit_height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'legend_width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'margin_width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'exclude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand_devices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(RackUnitSchema).array()['~standard'] },
})

export const getDcimRearPortTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
      'color?': 'string',
      'positions?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'devicetype_id?': 'string',
      'moduletype_id?': 'string',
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
      'type__n?': 'string',
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
      'color__empty?': 'string',
      'positions__n?': 'string',
      'positions__lte?': 'string',
      'positions__lt?': 'string',
      'positions__gte?': 'string',
      'positions__gt?': 'string',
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
      'devicetype_id__n?': 'string',
      'moduletype_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RearPortTemplateSchema).array(),
    })['~standard'],
  },
})

export const putDcimRearPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableRearPortTemplateSchema['~standard'] },
  response: { '~standard': RearPortTemplateSchema['~standard'] },
})

export const postDcimRearPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableRearPortTemplateSchema['~standard'] },
  response: { '~standard': RearPortTemplateSchema['~standard'] },
})

export const deleteDcimRearPortTemplatesIndexHandler = defineHandler({})

export const patchDcimRearPortTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableRearPortTemplateSchema['~standard'] },
  response: { '~standard': RearPortTemplateSchema['~standard'] },
})

export const getDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RearPortTemplateSchema['~standard'] },
})

export const putDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRearPortTemplateSchema['~standard'] },
  response: { '~standard': RearPortTemplateSchema['~standard'] },
})

export const deleteDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRearPortTemplateSchema['~standard'] },
  response: { '~standard': RearPortTemplateSchema['~standard'] },
})

export const getDcimRearPortsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'label?': 'string',
      'type?': 'string',
      'color?': 'string',
      'positions?': 'string',
      'description?': 'string',
      'cable_end?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_chassis_id?': 'string',
      'virtual_chassis?': 'string',
      'module_id?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
      'occupied?': 'string',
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
      'label__n?': 'string',
      'label__ic?': 'string',
      'label__nic?': 'string',
      'label__iew?': 'string',
      'label__niew?': 'string',
      'label__isw?': 'string',
      'label__nisw?': 'string',
      'label__ie?': 'string',
      'label__nie?': 'string',
      'label__empty?': 'string',
      'type__n?': 'string',
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
      'color__empty?': 'string',
      'positions__n?': 'string',
      'positions__lte?': 'string',
      'positions__lt?': 'string',
      'positions__gte?': 'string',
      'positions__gt?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'rack_id__n?': 'string',
      'rack__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'virtual_chassis_id__n?': 'string',
      'virtual_chassis__n?': 'string',
      'module_id__n?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RearPortSchema).array(),
    })['~standard'],
  },
})

export const putDcimRearPortsIndexHandler = defineHandler({
  json: { '~standard': WritableRearPortSchema['~standard'] },
  response: { '~standard': RearPortSchema['~standard'] },
})

export const postDcimRearPortsIndexHandler = defineHandler({
  json: { '~standard': WritableRearPortSchema['~standard'] },
  response: { '~standard': RearPortSchema['~standard'] },
})

export const deleteDcimRearPortsIndexHandler = defineHandler({})

export const patchDcimRearPortsIndexHandler = defineHandler({
  json: { '~standard': WritableRearPortSchema['~standard'] },
  response: { '~standard': RearPortSchema['~standard'] },
})

export const getDcimRearPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RearPortSchema['~standard'] },
})

export const putDcimRearPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRearPortSchema['~standard'] },
  response: { '~standard': RearPortSchema['~standard'] },
})

export const deleteDcimRearPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimRearPortsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRearPortSchema['~standard'] },
  response: { '~standard': RearPortSchema['~standard'] },
})

export const getDcimRearPortsIdPathsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RearPortSchema['~standard'] },
})

export const getDcimRegionsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
      'parent_id?': 'string',
      'parent?': 'string',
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
      'parent_id__n?': 'string',
      'parent__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RegionSchema).array(),
    })['~standard'],
  },
})

export const putDcimRegionsIndexHandler = defineHandler({
  json: { '~standard': WritableRegionSchema['~standard'] },
  response: { '~standard': RegionSchema['~standard'] },
})

export const postDcimRegionsIndexHandler = defineHandler({
  json: { '~standard': WritableRegionSchema['~standard'] },
  response: { '~standard': RegionSchema['~standard'] },
})

export const deleteDcimRegionsIndexHandler = defineHandler({})

export const patchDcimRegionsIndexHandler = defineHandler({
  json: { '~standard': WritableRegionSchema['~standard'] },
  response: { '~standard': RegionSchema['~standard'] },
})

export const getDcimRegionsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RegionSchema['~standard'] },
})

export const putDcimRegionsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRegionSchema['~standard'] },
  response: { '~standard': RegionSchema['~standard'] },
})

export const deleteDcimRegionsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimRegionsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRegionSchema['~standard'] },
  response: { '~standard': RegionSchema['~standard'] },
})

export const getDcimSiteGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
      'parent_id?': 'string',
      'parent?': 'string',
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
      'parent_id__n?': 'string',
      'parent__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(SiteGroupSchema).array(),
    })['~standard'],
  },
})

export const putDcimSiteGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableSiteGroupSchema['~standard'] },
  response: { '~standard': SiteGroupSchema['~standard'] },
})

export const postDcimSiteGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableSiteGroupSchema['~standard'] },
  response: { '~standard': SiteGroupSchema['~standard'] },
})

export const deleteDcimSiteGroupsIndexHandler = defineHandler({})

export const patchDcimSiteGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableSiteGroupSchema['~standard'] },
  response: { '~standard': SiteGroupSchema['~standard'] },
})

export const getDcimSiteGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SiteGroupSchema['~standard'] },
})

export const putDcimSiteGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableSiteGroupSchema['~standard'] },
  response: { '~standard': SiteGroupSchema['~standard'] },
})

export const deleteDcimSiteGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimSiteGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableSiteGroupSchema['~standard'] },
  response: { '~standard': SiteGroupSchema['~standard'] },
})

export const getDcimSitesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'facility?': 'string',
      'latitude?': 'string',
      'longitude?': 'string',
      'description?': 'string',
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
      'status?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'group_id?': 'string',
      'group?': 'string',
      'asn?': 'string',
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
      'facility__n?': 'string',
      'facility__ic?': 'string',
      'facility__nic?': 'string',
      'facility__iew?': 'string',
      'facility__niew?': 'string',
      'facility__isw?': 'string',
      'facility__nisw?': 'string',
      'facility__ie?': 'string',
      'facility__nie?': 'string',
      'facility__empty?': 'string',
      'latitude__n?': 'string',
      'latitude__lte?': 'string',
      'latitude__lt?': 'string',
      'latitude__gte?': 'string',
      'latitude__gt?': 'string',
      'longitude__n?': 'string',
      'longitude__lte?': 'string',
      'longitude__lt?': 'string',
      'longitude__gte?': 'string',
      'longitude__gt?': 'string',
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
      'contact__n?': 'string',
      'contact_role__n?': 'string',
      'contact_group__n?': 'string',
      'status__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'group_id__n?': 'string',
      'group__n?': 'string',
      'asn__n?': 'string',
      'asn_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(SiteSchema).array(),
    })['~standard'],
  },
})

export const putDcimSitesIndexHandler = defineHandler({
  json: { '~standard': WritableSiteSchema['~standard'] },
  response: { '~standard': SiteSchema['~standard'] },
})

export const postDcimSitesIndexHandler = defineHandler({
  json: { '~standard': WritableSiteSchema['~standard'] },
  response: { '~standard': SiteSchema['~standard'] },
})

export const deleteDcimSitesIndexHandler = defineHandler({})

export const patchDcimSitesIndexHandler = defineHandler({
  json: { '~standard': WritableSiteSchema['~standard'] },
  response: { '~standard': SiteSchema['~standard'] },
})

export const getDcimSitesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SiteSchema['~standard'] },
})

export const putDcimSitesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableSiteSchema['~standard'] },
  response: { '~standard': SiteSchema['~standard'] },
})

export const deleteDcimSitesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimSitesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableSiteSchema['~standard'] },
  response: { '~standard': SiteSchema['~standard'] },
})

export const getDcimVirtualChassisIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'domain?': 'string',
      'name?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'master_id?': 'string',
      'master?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group_id?': 'string',
      'site_group?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'domain__n?': 'string',
      'domain__ic?': 'string',
      'domain__nic?': 'string',
      'domain__iew?': 'string',
      'domain__niew?': 'string',
      'domain__isw?': 'string',
      'domain__nisw?': 'string',
      'domain__ie?': 'string',
      'domain__nie?': 'string',
      'domain__empty?': 'string',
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
      'master_id__n?': 'string',
      'master__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group_id__n?': 'string',
      'site_group__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(VirtualChassisSchema).array(),
    })['~standard'],
  },
})

export const putDcimVirtualChassisIndexHandler = defineHandler({
  json: { '~standard': WritableVirtualChassisSchema['~standard'] },
  response: { '~standard': VirtualChassisSchema['~standard'] },
})

export const postDcimVirtualChassisIndexHandler = defineHandler({
  json: { '~standard': WritableVirtualChassisSchema['~standard'] },
  response: { '~standard': VirtualChassisSchema['~standard'] },
})

export const deleteDcimVirtualChassisIndexHandler = defineHandler({})

export const patchDcimVirtualChassisIndexHandler = defineHandler({
  json: { '~standard': WritableVirtualChassisSchema['~standard'] },
  response: { '~standard': VirtualChassisSchema['~standard'] },
})

export const getDcimVirtualChassisIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': VirtualChassisSchema['~standard'] },
})

export const putDcimVirtualChassisIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVirtualChassisSchema['~standard'] },
  response: { '~standard': VirtualChassisSchema['~standard'] },
})

export const deleteDcimVirtualChassisIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimVirtualChassisIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVirtualChassisSchema['~standard'] },
  response: { '~standard': VirtualChassisSchema['~standard'] },
})

export const getDcimVirtualDeviceContextsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'device?': 'string',
      'name?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'tenant_group_id?': 'string',
      'tenant_group?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'device_id?': 'string',
      'status?': 'string',
      'has_primary_ip?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'device__n?': 'string',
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
      'device_id__n?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(VirtualDeviceContextSchema).array(),
    })['~standard'],
  },
})

export const putDcimVirtualDeviceContextsIndexHandler = defineHandler({
  json: { '~standard': WritableVirtualDeviceContextSchema['~standard'] },
  response: { '~standard': VirtualDeviceContextSchema['~standard'] },
})

export const postDcimVirtualDeviceContextsIndexHandler = defineHandler({
  json: { '~standard': WritableVirtualDeviceContextSchema['~standard'] },
  response: { '~standard': VirtualDeviceContextSchema['~standard'] },
})

export const deleteDcimVirtualDeviceContextsIndexHandler = defineHandler({})

export const patchDcimVirtualDeviceContextsIndexHandler = defineHandler({
  json: { '~standard': WritableVirtualDeviceContextSchema['~standard'] },
  response: { '~standard': VirtualDeviceContextSchema['~standard'] },
})

export const getDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': VirtualDeviceContextSchema['~standard'] },
})

export const putDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVirtualDeviceContextSchema['~standard'] },
  response: { '~standard': VirtualDeviceContextSchema['~standard'] },
})

export const deleteDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVirtualDeviceContextSchema['~standard'] },
  response: { '~standard': VirtualDeviceContextSchema['~standard'] },
})

export const getExtrasConfigContextsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'is_active?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_group?': 'string',
      'site_group_id?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'location_id?': 'string',
      'location?': 'string',
      'device_type_id?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'platform_id?': 'string',
      'platform?': 'string',
      'cluster_type_id?': 'string',
      'cluster_type?': 'string',
      'cluster_group_id?': 'string',
      'cluster_group?': 'string',
      'cluster_id?': 'string',
      'tenant_group_id?': 'string',
      'tenant_group?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'tag_id?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_group__n?': 'string',
      'site_group_id__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'location_id__n?': 'string',
      'location__n?': 'string',
      'device_type_id__n?': 'string',
      'role_id__n?': 'string',
      'role__n?': 'string',
      'platform_id__n?': 'string',
      'platform__n?': 'string',
      'cluster_type_id__n?': 'string',
      'cluster_type__n?': 'string',
      'cluster_group_id__n?': 'string',
      'cluster_group__n?': 'string',
      'cluster_id__n?': 'string',
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'tag_id__n?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ConfigContextSchema).array(),
    })['~standard'],
  },
})

export const putExtrasConfigContextsIndexHandler = defineHandler({
  json: { '~standard': WritableConfigContextSchema['~standard'] },
  response: { '~standard': ConfigContextSchema['~standard'] },
})

export const postExtrasConfigContextsIndexHandler = defineHandler({
  json: { '~standard': WritableConfigContextSchema['~standard'] },
  response: { '~standard': ConfigContextSchema['~standard'] },
})

export const deleteExtrasConfigContextsIndexHandler = defineHandler({})

export const patchExtrasConfigContextsIndexHandler = defineHandler({
  json: { '~standard': WritableConfigContextSchema['~standard'] },
  response: { '~standard': ConfigContextSchema['~standard'] },
})

export const getExtrasConfigContextsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConfigContextSchema['~standard'] },
})

export const putExtrasConfigContextsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableConfigContextSchema['~standard'] },
  response: { '~standard': ConfigContextSchema['~standard'] },
})

export const deleteExtrasConfigContextsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchExtrasConfigContextsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableConfigContextSchema['~standard'] },
  response: { '~standard': ConfigContextSchema['~standard'] },
})

export const getExtrasContentTypesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'app_label?': 'string',
      'model?': 'string',
      'q?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ContentTypeSchema).array(),
    })['~standard'],
  },
})

export const getExtrasContentTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContentTypeSchema['~standard'] },
})

export const getExtrasCustomFieldsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'content_types?': 'string',
      'name?': 'string',
      'group_name?': 'string',
      'required?': 'string',
      'search_weight?': 'string',
      'filter_logic?': 'string',
      'ui_visibility?': 'string',
      'weight?': 'string',
      'description?': 'string',
      'q?': 'string',
      'type?': 'string',
      'content_type_id?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'content_types__n?': 'string',
      'content_types__ic?': 'string',
      'content_types__nic?': 'string',
      'content_types__iew?': 'string',
      'content_types__niew?': 'string',
      'content_types__isw?': 'string',
      'content_types__nisw?': 'string',
      'content_types__ie?': 'string',
      'content_types__nie?': 'string',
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
      'group_name__n?': 'string',
      'group_name__ic?': 'string',
      'group_name__nic?': 'string',
      'group_name__iew?': 'string',
      'group_name__niew?': 'string',
      'group_name__isw?': 'string',
      'group_name__nisw?': 'string',
      'group_name__ie?': 'string',
      'group_name__nie?': 'string',
      'group_name__empty?': 'string',
      'search_weight__n?': 'string',
      'search_weight__lte?': 'string',
      'search_weight__lt?': 'string',
      'search_weight__gte?': 'string',
      'search_weight__gt?': 'string',
      'filter_logic__n?': 'string',
      'ui_visibility__n?': 'string',
      'weight__n?': 'string',
      'weight__lte?': 'string',
      'weight__lt?': 'string',
      'weight__gte?': 'string',
      'weight__gt?': 'string',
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
      'type__n?': 'string',
      'content_type_id__n?': 'string',
      'content_type_id__lte?': 'string',
      'content_type_id__lt?': 'string',
      'content_type_id__gte?': 'string',
      'content_type_id__gt?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CustomFieldSchema).array(),
    })['~standard'],
  },
})

export const putExtrasCustomFieldsIndexHandler = defineHandler({
  json: { '~standard': WritableCustomFieldSchema['~standard'] },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const postExtrasCustomFieldsIndexHandler = defineHandler({
  json: { '~standard': WritableCustomFieldSchema['~standard'] },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const deleteExtrasCustomFieldsIndexHandler = defineHandler({})

export const patchExtrasCustomFieldsIndexHandler = defineHandler({
  json: { '~standard': WritableCustomFieldSchema['~standard'] },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const getExtrasCustomFieldsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const putExtrasCustomFieldsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableCustomFieldSchema['~standard'] },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const deleteExtrasCustomFieldsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchExtrasCustomFieldsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableCustomFieldSchema['~standard'] },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const getExtrasCustomLinksIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'content_types?': 'string',
      'name?': 'string',
      'enabled?': 'string',
      'link_text?': 'string',
      'link_url?': 'string',
      'weight?': 'string',
      'group_name?': 'string',
      'new_window?': 'string',
      'q?': 'string',
      'content_type_id?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'content_types__n?': 'string',
      'content_types__ic?': 'string',
      'content_types__nic?': 'string',
      'content_types__iew?': 'string',
      'content_types__niew?': 'string',
      'content_types__isw?': 'string',
      'content_types__nisw?': 'string',
      'content_types__ie?': 'string',
      'content_types__nie?': 'string',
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
      'link_text__n?': 'string',
      'link_text__ic?': 'string',
      'link_text__nic?': 'string',
      'link_text__iew?': 'string',
      'link_text__niew?': 'string',
      'link_text__isw?': 'string',
      'link_text__nisw?': 'string',
      'link_text__ie?': 'string',
      'link_text__nie?': 'string',
      'link_url__n?': 'string',
      'link_url__ic?': 'string',
      'link_url__nic?': 'string',
      'link_url__iew?': 'string',
      'link_url__niew?': 'string',
      'link_url__isw?': 'string',
      'link_url__nisw?': 'string',
      'link_url__ie?': 'string',
      'link_url__nie?': 'string',
      'weight__n?': 'string',
      'weight__lte?': 'string',
      'weight__lt?': 'string',
      'weight__gte?': 'string',
      'weight__gt?': 'string',
      'group_name__n?': 'string',
      'group_name__ic?': 'string',
      'group_name__nic?': 'string',
      'group_name__iew?': 'string',
      'group_name__niew?': 'string',
      'group_name__isw?': 'string',
      'group_name__nisw?': 'string',
      'group_name__ie?': 'string',
      'group_name__nie?': 'string',
      'group_name__empty?': 'string',
      'content_type_id__n?': 'string',
      'content_type_id__lte?': 'string',
      'content_type_id__lt?': 'string',
      'content_type_id__gte?': 'string',
      'content_type_id__gt?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CustomLinkSchema).array(),
    })['~standard'],
  },
})

export const putExtrasCustomLinksIndexHandler = defineHandler({
  json: { '~standard': CustomLinkSchema['~standard'] },
  response: { '~standard': CustomLinkSchema['~standard'] },
})

export const postExtrasCustomLinksIndexHandler = defineHandler({
  json: { '~standard': CustomLinkSchema['~standard'] },
  response: { '~standard': CustomLinkSchema['~standard'] },
})

export const deleteExtrasCustomLinksIndexHandler = defineHandler({})

export const patchExtrasCustomLinksIndexHandler = defineHandler({
  json: { '~standard': CustomLinkSchema['~standard'] },
  response: { '~standard': CustomLinkSchema['~standard'] },
})

export const getExtrasCustomLinksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomLinkSchema['~standard'] },
})

export const putExtrasCustomLinksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CustomLinkSchema['~standard'] },
  response: { '~standard': CustomLinkSchema['~standard'] },
})

export const deleteExtrasCustomLinksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchExtrasCustomLinksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CustomLinkSchema['~standard'] },
  response: { '~standard': CustomLinkSchema['~standard'] },
})

export const getExtrasExportTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'content_types?': 'string',
      'name?': 'string',
      'description?': 'string',
      'q?': 'string',
      'content_type_id?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'content_types__n?': 'string',
      'content_types__ic?': 'string',
      'content_types__nic?': 'string',
      'content_types__iew?': 'string',
      'content_types__niew?': 'string',
      'content_types__isw?': 'string',
      'content_types__nisw?': 'string',
      'content_types__ie?': 'string',
      'content_types__nie?': 'string',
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
      'content_type_id__n?': 'string',
      'content_type_id__lte?': 'string',
      'content_type_id__lt?': 'string',
      'content_type_id__gte?': 'string',
      'content_type_id__gt?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ExportTemplateSchema).array(),
    })['~standard'],
  },
})

export const putExtrasExportTemplatesIndexHandler = defineHandler({
  json: { '~standard': ExportTemplateSchema['~standard'] },
  response: { '~standard': ExportTemplateSchema['~standard'] },
})

export const postExtrasExportTemplatesIndexHandler = defineHandler({
  json: { '~standard': ExportTemplateSchema['~standard'] },
  response: { '~standard': ExportTemplateSchema['~standard'] },
})

export const deleteExtrasExportTemplatesIndexHandler = defineHandler({})

export const patchExtrasExportTemplatesIndexHandler = defineHandler({
  json: { '~standard': ExportTemplateSchema['~standard'] },
  response: { '~standard': ExportTemplateSchema['~standard'] },
})

export const getExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ExportTemplateSchema['~standard'] },
})

export const putExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ExportTemplateSchema['~standard'] },
  response: { '~standard': ExportTemplateSchema['~standard'] },
})

export const deleteExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ExportTemplateSchema['~standard'] },
  response: { '~standard': ExportTemplateSchema['~standard'] },
})

export const getExtrasImageAttachmentsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'content_type_id?': 'string',
      'object_id?': 'string',
      'name?': 'string',
      'q?': 'string',
      'created?': 'string',
      'content_type?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'content_type_id__n?': 'string',
      'object_id__n?': 'string',
      'object_id__lte?': 'string',
      'object_id__lt?': 'string',
      'object_id__gte?': 'string',
      'object_id__gt?': 'string',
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
      'content_type__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ImageAttachmentSchema).array(),
    })['~standard'],
  },
})

export const putExtrasImageAttachmentsIndexHandler = defineHandler({
  json: { '~standard': ImageAttachmentSchema['~standard'] },
  response: { '~standard': ImageAttachmentSchema['~standard'] },
})

export const postExtrasImageAttachmentsIndexHandler = defineHandler({
  json: { '~standard': ImageAttachmentSchema['~standard'] },
  response: { '~standard': ImageAttachmentSchema['~standard'] },
})

export const deleteExtrasImageAttachmentsIndexHandler = defineHandler({})

export const patchExtrasImageAttachmentsIndexHandler = defineHandler({
  json: { '~standard': ImageAttachmentSchema['~standard'] },
  response: { '~standard': ImageAttachmentSchema['~standard'] },
})

export const getExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ImageAttachmentSchema['~standard'] },
})

export const putExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ImageAttachmentSchema['~standard'] },
  response: { '~standard': ImageAttachmentSchema['~standard'] },
})

export const deleteExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ImageAttachmentSchema['~standard'] },
  response: { '~standard': ImageAttachmentSchema['~standard'] },
})

export const getExtrasJobResultsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'interval?': 'string',
      'status?': 'string',
      'user?': 'string',
      'obj_type?': 'string',
      'name?': 'string',
      'q?': 'string',
      'created?': 'string',
      'created__before?': 'string',
      'created__after?': 'string',
      'scheduled?': 'string',
      'scheduled__before?': 'string',
      'scheduled__after?': 'string',
      'started?': 'string',
      'started__before?': 'string',
      'started__after?': 'string',
      'completed?': 'string',
      'completed__before?': 'string',
      'completed__after?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'interval__n?': 'string',
      'interval__lte?': 'string',
      'interval__lt?': 'string',
      'interval__gte?': 'string',
      'interval__gt?': 'string',
      'status__n?': 'string',
      'user__n?': 'string',
      'obj_type__n?': 'string',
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
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(JobResultSchema).array(),
    })['~standard'],
  },
})

export const getExtrasJobResultsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': JobResultSchema['~standard'] },
})

export const getExtrasJournalEntriesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'assigned_object_type_id?': 'string',
      'assigned_object_id?': 'string',
      'created?': 'string',
      'kind?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'assigned_object_type?': 'string',
      'created_by_id?': 'string',
      'created_by?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'assigned_object_type_id__n?': 'string',
      'assigned_object_id__n?': 'string',
      'assigned_object_id__lte?': 'string',
      'assigned_object_id__lt?': 'string',
      'assigned_object_id__gte?': 'string',
      'assigned_object_id__gt?': 'string',
      'kind__n?': 'string',
      'last_updated__n?': 'string',
      'last_updated__lte?': 'string',
      'last_updated__lt?': 'string',
      'last_updated__gte?': 'string',
      'last_updated__gt?': 'string',
      'tag__n?': 'string',
      'assigned_object_type__n?': 'string',
      'created_by_id__n?': 'string',
      'created_by__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(JournalEntrySchema).array(),
    })['~standard'],
  },
})

export const putExtrasJournalEntriesIndexHandler = defineHandler({
  json: { '~standard': WritableJournalEntrySchema['~standard'] },
  response: { '~standard': JournalEntrySchema['~standard'] },
})

export const postExtrasJournalEntriesIndexHandler = defineHandler({
  json: { '~standard': WritableJournalEntrySchema['~standard'] },
  response: { '~standard': JournalEntrySchema['~standard'] },
})

export const deleteExtrasJournalEntriesIndexHandler = defineHandler({})

export const patchExtrasJournalEntriesIndexHandler = defineHandler({
  json: { '~standard': WritableJournalEntrySchema['~standard'] },
  response: { '~standard': JournalEntrySchema['~standard'] },
})

export const getExtrasJournalEntriesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': JournalEntrySchema['~standard'] },
})

export const putExtrasJournalEntriesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableJournalEntrySchema['~standard'] },
  response: { '~standard': JournalEntrySchema['~standard'] },
})

export const deleteExtrasJournalEntriesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchExtrasJournalEntriesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableJournalEntrySchema['~standard'] },
  response: { '~standard': JournalEntrySchema['~standard'] },
})

export const getExtrasObjectChangesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'user?': 'string',
      'user_name?': 'string',
      'request_id?': 'string',
      'action?': 'string',
      'changed_object_type_id?': 'string',
      'changed_object_id?': 'string',
      'object_repr?': 'string',
      'q?': 'string',
      'time?': 'string',
      'changed_object_type?': 'string',
      'user_id?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'user__n?': 'string',
      'user_name__n?': 'string',
      'user_name__ic?': 'string',
      'user_name__nic?': 'string',
      'user_name__iew?': 'string',
      'user_name__niew?': 'string',
      'user_name__isw?': 'string',
      'user_name__nisw?': 'string',
      'user_name__ie?': 'string',
      'user_name__nie?': 'string',
      'user_name__empty?': 'string',
      'action__n?': 'string',
      'changed_object_type_id__n?': 'string',
      'changed_object_id__n?': 'string',
      'changed_object_id__lte?': 'string',
      'changed_object_id__lt?': 'string',
      'changed_object_id__gte?': 'string',
      'changed_object_id__gt?': 'string',
      'object_repr__n?': 'string',
      'object_repr__ic?': 'string',
      'object_repr__nic?': 'string',
      'object_repr__iew?': 'string',
      'object_repr__niew?': 'string',
      'object_repr__isw?': 'string',
      'object_repr__nisw?': 'string',
      'object_repr__ie?': 'string',
      'object_repr__nie?': 'string',
      'object_repr__empty?': 'string',
      'changed_object_type__n?': 'string',
      'user_id__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ObjectChangeSchema).array(),
    })['~standard'],
  },
})

export const getExtrasObjectChangesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ObjectChangeSchema['~standard'] },
})

export const getExtrasReportsIndexHandler = defineHandler({})

export const getExtrasReportsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postExtrasReportsIdRunIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getExtrasSavedFiltersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'content_types?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'description?': 'string',
      'enabled?': 'string',
      'shared?': 'string',
      'weight?': 'string',
      'q?': 'string',
      'content_type_id?': 'string',
      'user_id?': 'string',
      'user?': 'string',
      'usable?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'content_types__n?': 'string',
      'content_types__ic?': 'string',
      'content_types__nic?': 'string',
      'content_types__iew?': 'string',
      'content_types__niew?': 'string',
      'content_types__isw?': 'string',
      'content_types__nisw?': 'string',
      'content_types__ie?': 'string',
      'content_types__nie?': 'string',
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
      'weight__n?': 'string',
      'weight__lte?': 'string',
      'weight__lt?': 'string',
      'weight__gte?': 'string',
      'weight__gt?': 'string',
      'content_type_id__n?': 'string',
      'content_type_id__lte?': 'string',
      'content_type_id__lt?': 'string',
      'content_type_id__gte?': 'string',
      'content_type_id__gt?': 'string',
      'user_id__n?': 'string',
      'user__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(SavedFilterSchema).array(),
    })['~standard'],
  },
})

export const putExtrasSavedFiltersIndexHandler = defineHandler({
  json: { '~standard': SavedFilterSchema['~standard'] },
  response: { '~standard': SavedFilterSchema['~standard'] },
})

export const postExtrasSavedFiltersIndexHandler = defineHandler({
  json: { '~standard': SavedFilterSchema['~standard'] },
  response: { '~standard': SavedFilterSchema['~standard'] },
})

export const deleteExtrasSavedFiltersIndexHandler = defineHandler({})

export const patchExtrasSavedFiltersIndexHandler = defineHandler({
  json: { '~standard': SavedFilterSchema['~standard'] },
  response: { '~standard': SavedFilterSchema['~standard'] },
})

export const getExtrasSavedFiltersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SavedFilterSchema['~standard'] },
})

export const putExtrasSavedFiltersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SavedFilterSchema['~standard'] },
  response: { '~standard': SavedFilterSchema['~standard'] },
})

export const deleteExtrasSavedFiltersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchExtrasSavedFiltersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SavedFilterSchema['~standard'] },
  response: { '~standard': SavedFilterSchema['~standard'] },
})

export const getExtrasScriptsIndexHandler = defineHandler({})

export const getExtrasScriptsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getExtrasTagsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'color?': 'string',
      'description?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'content_type?': 'string',
      'content_type_id?': 'string',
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
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
      'color__empty?': 'string',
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
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(TagSchema).array(),
    })['~standard'],
  },
})

export const putExtrasTagsIndexHandler = defineHandler({
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const postExtrasTagsIndexHandler = defineHandler({
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteExtrasTagsIndexHandler = defineHandler({})

export const patchExtrasTagsIndexHandler = defineHandler({
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getExtrasTagsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const putExtrasTagsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteExtrasTagsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchExtrasTagsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getExtrasWebhooksIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type_create?': 'string',
      'type_update?': 'string',
      'type_delete?': 'string',
      'payload_url?': 'string',
      'enabled?': 'string',
      'http_method?': 'string',
      'http_content_type?': 'string',
      'secret?': 'string',
      'ssl_verification?': 'string',
      'ca_file_path?': 'string',
      'q?': 'string',
      'content_type_id?': 'string',
      'content_types?': 'string',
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
      'payload_url__n?': 'string',
      'payload_url__ic?': 'string',
      'payload_url__nic?': 'string',
      'payload_url__iew?': 'string',
      'payload_url__niew?': 'string',
      'payload_url__isw?': 'string',
      'payload_url__nisw?': 'string',
      'payload_url__ie?': 'string',
      'payload_url__nie?': 'string',
      'payload_url__empty?': 'string',
      'http_method__n?': 'string',
      'http_content_type__n?': 'string',
      'http_content_type__ic?': 'string',
      'http_content_type__nic?': 'string',
      'http_content_type__iew?': 'string',
      'http_content_type__niew?': 'string',
      'http_content_type__isw?': 'string',
      'http_content_type__nisw?': 'string',
      'http_content_type__ie?': 'string',
      'http_content_type__nie?': 'string',
      'http_content_type__empty?': 'string',
      'secret__n?': 'string',
      'secret__ic?': 'string',
      'secret__nic?': 'string',
      'secret__iew?': 'string',
      'secret__niew?': 'string',
      'secret__isw?': 'string',
      'secret__nisw?': 'string',
      'secret__ie?': 'string',
      'secret__nie?': 'string',
      'secret__empty?': 'string',
      'ca_file_path__n?': 'string',
      'ca_file_path__ic?': 'string',
      'ca_file_path__nic?': 'string',
      'ca_file_path__iew?': 'string',
      'ca_file_path__niew?': 'string',
      'ca_file_path__isw?': 'string',
      'ca_file_path__nisw?': 'string',
      'ca_file_path__ie?': 'string',
      'ca_file_path__nie?': 'string',
      'ca_file_path__empty?': 'string',
      'content_type_id__n?': 'string',
      'content_type_id__lte?': 'string',
      'content_type_id__lt?': 'string',
      'content_type_id__gte?': 'string',
      'content_type_id__gt?': 'string',
      'content_types__n?': 'string',
      'content_types__ic?': 'string',
      'content_types__nic?': 'string',
      'content_types__iew?': 'string',
      'content_types__niew?': 'string',
      'content_types__isw?': 'string',
      'content_types__nisw?': 'string',
      'content_types__ie?': 'string',
      'content_types__nie?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(WebhookSchema).array(),
    })['~standard'],
  },
})

export const putExtrasWebhooksIndexHandler = defineHandler({
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postExtrasWebhooksIndexHandler = defineHandler({
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteExtrasWebhooksIndexHandler = defineHandler({})

export const patchExtrasWebhooksIndexHandler = defineHandler({
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getExtrasWebhooksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const putExtrasWebhooksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteExtrasWebhooksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchExtrasWebhooksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getIpamAggregatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(AggregateSchema).array(),
    })['~standard'],
  },
})

export const putIpamAggregatesIndexHandler = defineHandler({
  json: { '~standard': WritableAggregateSchema['~standard'] },
  response: { '~standard': AggregateSchema['~standard'] },
})

export const postIpamAggregatesIndexHandler = defineHandler({
  json: { '~standard': WritableAggregateSchema['~standard'] },
  response: { '~standard': AggregateSchema['~standard'] },
})

export const deleteIpamAggregatesIndexHandler = defineHandler({})

export const patchIpamAggregatesIndexHandler = defineHandler({
  json: { '~standard': WritableAggregateSchema['~standard'] },
  response: { '~standard': AggregateSchema['~standard'] },
})

export const getIpamAggregatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AggregateSchema['~standard'] },
})

export const putIpamAggregatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableAggregateSchema['~standard'] },
  response: { '~standard': AggregateSchema['~standard'] },
})

export const deleteIpamAggregatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamAggregatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableAggregateSchema['~standard'] },
  response: { '~standard': AggregateSchema['~standard'] },
})

export const getIpamAsnsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ASNSchema).array(),
    })['~standard'],
  },
})

export const putIpamAsnsIndexHandler = defineHandler({
  json: { '~standard': WritableASNSchema['~standard'] },
  response: { '~standard': ASNSchema['~standard'] },
})

export const postIpamAsnsIndexHandler = defineHandler({
  json: { '~standard': WritableASNSchema['~standard'] },
  response: { '~standard': ASNSchema['~standard'] },
})

export const deleteIpamAsnsIndexHandler = defineHandler({})

export const patchIpamAsnsIndexHandler = defineHandler({
  json: { '~standard': WritableASNSchema['~standard'] },
  response: { '~standard': ASNSchema['~standard'] },
})

export const getIpamAsnsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ASNSchema['~standard'] },
})

export const putIpamAsnsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableASNSchema['~standard'] },
  response: { '~standard': ASNSchema['~standard'] },
})

export const deleteIpamAsnsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamAsnsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableASNSchema['~standard'] },
  response: { '~standard': ASNSchema['~standard'] },
})

export const getIpamFhrpGroupAssignmentsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(FHRPGroupAssignmentSchema).array(),
    })['~standard'],
  },
})

export const putIpamFhrpGroupAssignmentsIndexHandler = defineHandler({
  json: { '~standard': WritableFHRPGroupAssignmentSchema['~standard'] },
  response: { '~standard': FHRPGroupAssignmentSchema['~standard'] },
})

export const postIpamFhrpGroupAssignmentsIndexHandler = defineHandler({
  json: { '~standard': WritableFHRPGroupAssignmentSchema['~standard'] },
  response: { '~standard': FHRPGroupAssignmentSchema['~standard'] },
})

export const deleteIpamFhrpGroupAssignmentsIndexHandler = defineHandler({})

export const patchIpamFhrpGroupAssignmentsIndexHandler = defineHandler({
  json: { '~standard': WritableFHRPGroupAssignmentSchema['~standard'] },
  response: { '~standard': FHRPGroupAssignmentSchema['~standard'] },
})

export const getIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FHRPGroupAssignmentSchema['~standard'] },
})

export const putIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableFHRPGroupAssignmentSchema['~standard'] },
  response: { '~standard': FHRPGroupAssignmentSchema['~standard'] },
})

export const deleteIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableFHRPGroupAssignmentSchema['~standard'] },
  response: { '~standard': FHRPGroupAssignmentSchema['~standard'] },
})

export const getIpamFhrpGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(FHRPGroupSchema).array(),
    })['~standard'],
  },
})

export const putIpamFhrpGroupsIndexHandler = defineHandler({
  json: { '~standard': FHRPGroupSchema['~standard'] },
  response: { '~standard': FHRPGroupSchema['~standard'] },
})

export const postIpamFhrpGroupsIndexHandler = defineHandler({
  json: { '~standard': FHRPGroupSchema['~standard'] },
  response: { '~standard': FHRPGroupSchema['~standard'] },
})

export const deleteIpamFhrpGroupsIndexHandler = defineHandler({})

export const patchIpamFhrpGroupsIndexHandler = defineHandler({
  json: { '~standard': FHRPGroupSchema['~standard'] },
  response: { '~standard': FHRPGroupSchema['~standard'] },
})

export const getIpamFhrpGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FHRPGroupSchema['~standard'] },
})

export const putIpamFhrpGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': FHRPGroupSchema['~standard'] },
  response: { '~standard': FHRPGroupSchema['~standard'] },
})

export const deleteIpamFhrpGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamFhrpGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': FHRPGroupSchema['~standard'] },
  response: { '~standard': FHRPGroupSchema['~standard'] },
})

export const getIpamIpAddressesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(IPAddressSchema).array(),
    })['~standard'],
  },
})

export const putIpamIpAddressesIndexHandler = defineHandler({
  json: { '~standard': WritableIPAddressSchema['~standard'] },
  response: { '~standard': IPAddressSchema['~standard'] },
})

export const postIpamIpAddressesIndexHandler = defineHandler({
  json: { '~standard': WritableIPAddressSchema['~standard'] },
  response: { '~standard': IPAddressSchema['~standard'] },
})

export const deleteIpamIpAddressesIndexHandler = defineHandler({})

export const patchIpamIpAddressesIndexHandler = defineHandler({
  json: { '~standard': WritableIPAddressSchema['~standard'] },
  response: { '~standard': IPAddressSchema['~standard'] },
})

export const getIpamIpAddressesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IPAddressSchema['~standard'] },
})

export const putIpamIpAddressesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableIPAddressSchema['~standard'] },
  response: { '~standard': IPAddressSchema['~standard'] },
})

export const deleteIpamIpAddressesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamIpAddressesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableIPAddressSchema['~standard'] },
  response: { '~standard': IPAddressSchema['~standard'] },
})

export const getIpamIpRangesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(IPRangeSchema).array(),
    })['~standard'],
  },
})

export const putIpamIpRangesIndexHandler = defineHandler({
  json: { '~standard': WritableIPRangeSchema['~standard'] },
  response: { '~standard': IPRangeSchema['~standard'] },
})

export const postIpamIpRangesIndexHandler = defineHandler({
  json: { '~standard': WritableIPRangeSchema['~standard'] },
  response: { '~standard': IPRangeSchema['~standard'] },
})

export const deleteIpamIpRangesIndexHandler = defineHandler({})

export const patchIpamIpRangesIndexHandler = defineHandler({
  json: { '~standard': WritableIPRangeSchema['~standard'] },
  response: { '~standard': IPRangeSchema['~standard'] },
})

export const getIpamIpRangesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IPRangeSchema['~standard'] },
})

export const putIpamIpRangesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableIPRangeSchema['~standard'] },
  response: { '~standard': IPRangeSchema['~standard'] },
})

export const deleteIpamIpRangesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamIpRangesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableIPRangeSchema['~standard'] },
  response: { '~standard': IPRangeSchema['~standard'] },
})

export const getIpamIpRangesIdAvailableIpsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AvailableIPSchema).array()['~standard'] },
})

export const postIpamIpRangesIdAvailableIpsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableAvailableIPSchema['~standard'] },
  response: { '~standard': type(IPAddressSchema).array()['~standard'] },
})

export const getIpamL2vpnTerminationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(L2VPNTerminationSchema).array(),
    })['~standard'],
  },
})

export const putIpamL2vpnTerminationsIndexHandler = defineHandler({
  json: { '~standard': WritableL2VPNTerminationSchema['~standard'] },
  response: { '~standard': L2VPNTerminationSchema['~standard'] },
})

export const postIpamL2vpnTerminationsIndexHandler = defineHandler({
  json: { '~standard': WritableL2VPNTerminationSchema['~standard'] },
  response: { '~standard': L2VPNTerminationSchema['~standard'] },
})

export const deleteIpamL2vpnTerminationsIndexHandler = defineHandler({})

export const patchIpamL2vpnTerminationsIndexHandler = defineHandler({
  json: { '~standard': WritableL2VPNTerminationSchema['~standard'] },
  response: { '~standard': L2VPNTerminationSchema['~standard'] },
})

export const getIpamL2vpnTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': L2VPNTerminationSchema['~standard'] },
})

export const putIpamL2vpnTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableL2VPNTerminationSchema['~standard'] },
  response: { '~standard': L2VPNTerminationSchema['~standard'] },
})

export const deleteIpamL2vpnTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamL2vpnTerminationsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableL2VPNTerminationSchema['~standard'] },
  response: { '~standard': L2VPNTerminationSchema['~standard'] },
})

export const getIpamL2vpnsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(L2VPNSchema).array(),
    })['~standard'],
  },
})

export const putIpamL2vpnsIndexHandler = defineHandler({
  json: { '~standard': WritableL2VPNSchema['~standard'] },
  response: { '~standard': L2VPNSchema['~standard'] },
})

export const postIpamL2vpnsIndexHandler = defineHandler({
  json: { '~standard': WritableL2VPNSchema['~standard'] },
  response: { '~standard': L2VPNSchema['~standard'] },
})

export const deleteIpamL2vpnsIndexHandler = defineHandler({})

export const patchIpamL2vpnsIndexHandler = defineHandler({
  json: { '~standard': WritableL2VPNSchema['~standard'] },
  response: { '~standard': L2VPNSchema['~standard'] },
})

export const getIpamL2vpnsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': L2VPNSchema['~standard'] },
})

export const putIpamL2vpnsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableL2VPNSchema['~standard'] },
  response: { '~standard': L2VPNSchema['~standard'] },
})

export const deleteIpamL2vpnsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamL2vpnsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableL2VPNSchema['~standard'] },
  response: { '~standard': L2VPNSchema['~standard'] },
})

export const getIpamPrefixesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PrefixSchema).array(),
    })['~standard'],
  },
})

export const putIpamPrefixesIndexHandler = defineHandler({
  json: { '~standard': WritablePrefixSchema['~standard'] },
  response: { '~standard': PrefixSchema['~standard'] },
})

export const postIpamPrefixesIndexHandler = defineHandler({
  json: { '~standard': WritablePrefixSchema['~standard'] },
  response: { '~standard': PrefixSchema['~standard'] },
})

export const deleteIpamPrefixesIndexHandler = defineHandler({})

export const patchIpamPrefixesIndexHandler = defineHandler({
  json: { '~standard': WritablePrefixSchema['~standard'] },
  response: { '~standard': PrefixSchema['~standard'] },
})

export const getIpamPrefixesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PrefixSchema['~standard'] },
})

export const putIpamPrefixesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePrefixSchema['~standard'] },
  response: { '~standard': PrefixSchema['~standard'] },
})

export const deleteIpamPrefixesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamPrefixesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritablePrefixSchema['~standard'] },
  response: { '~standard': PrefixSchema['~standard'] },
})

export const getIpamPrefixesIdAvailableIpsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AvailableIPSchema).array()['~standard'] },
})

export const postIpamPrefixesIdAvailableIpsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableAvailableIPSchema['~standard'] },
  response: { '~standard': type(IPAddressSchema).array()['~standard'] },
})

export const getIpamPrefixesIdAvailablePrefixesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AvailablePrefixSchema).array()['~standard'] },
})

export const postIpamPrefixesIdAvailablePrefixesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PrefixLengthSchema['~standard'] },
  response: { '~standard': type(PrefixSchema).array()['~standard'] },
})

export const getIpamRirsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RIRSchema).array(),
    })['~standard'],
  },
})

export const putIpamRirsIndexHandler = defineHandler({
  json: { '~standard': RIRSchema['~standard'] },
  response: { '~standard': RIRSchema['~standard'] },
})

export const postIpamRirsIndexHandler = defineHandler({
  json: { '~standard': RIRSchema['~standard'] },
  response: { '~standard': RIRSchema['~standard'] },
})

export const deleteIpamRirsIndexHandler = defineHandler({})

export const patchIpamRirsIndexHandler = defineHandler({
  json: { '~standard': RIRSchema['~standard'] },
  response: { '~standard': RIRSchema['~standard'] },
})

export const getIpamRirsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RIRSchema['~standard'] },
})

export const putIpamRirsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': RIRSchema['~standard'] },
  response: { '~standard': RIRSchema['~standard'] },
})

export const deleteIpamRirsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamRirsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': RIRSchema['~standard'] },
  response: { '~standard': RIRSchema['~standard'] },
})

export const getIpamRolesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RoleSchema).array(),
    })['~standard'],
  },
})

export const putIpamRolesIndexHandler = defineHandler({
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const postIpamRolesIndexHandler = defineHandler({
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const deleteIpamRolesIndexHandler = defineHandler({})

export const patchIpamRolesIndexHandler = defineHandler({
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const getIpamRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RoleSchema['~standard'] },
})

export const putIpamRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const deleteIpamRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const getIpamRouteTargetsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RouteTargetSchema).array(),
    })['~standard'],
  },
})

export const putIpamRouteTargetsIndexHandler = defineHandler({
  json: { '~standard': WritableRouteTargetSchema['~standard'] },
  response: { '~standard': RouteTargetSchema['~standard'] },
})

export const postIpamRouteTargetsIndexHandler = defineHandler({
  json: { '~standard': WritableRouteTargetSchema['~standard'] },
  response: { '~standard': RouteTargetSchema['~standard'] },
})

export const deleteIpamRouteTargetsIndexHandler = defineHandler({})

export const patchIpamRouteTargetsIndexHandler = defineHandler({
  json: { '~standard': WritableRouteTargetSchema['~standard'] },
  response: { '~standard': RouteTargetSchema['~standard'] },
})

export const getIpamRouteTargetsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RouteTargetSchema['~standard'] },
})

export const putIpamRouteTargetsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRouteTargetSchema['~standard'] },
  response: { '~standard': RouteTargetSchema['~standard'] },
})

export const deleteIpamRouteTargetsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamRouteTargetsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRouteTargetSchema['~standard'] },
  response: { '~standard': RouteTargetSchema['~standard'] },
})

export const getIpamServiceTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ServiceTemplateSchema).array(),
    })['~standard'],
  },
})

export const putIpamServiceTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableServiceTemplateSchema['~standard'] },
  response: { '~standard': ServiceTemplateSchema['~standard'] },
})

export const postIpamServiceTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableServiceTemplateSchema['~standard'] },
  response: { '~standard': ServiceTemplateSchema['~standard'] },
})

export const deleteIpamServiceTemplatesIndexHandler = defineHandler({})

export const patchIpamServiceTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableServiceTemplateSchema['~standard'] },
  response: { '~standard': ServiceTemplateSchema['~standard'] },
})

export const getIpamServiceTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ServiceTemplateSchema['~standard'] },
})

export const putIpamServiceTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableServiceTemplateSchema['~standard'] },
  response: { '~standard': ServiceTemplateSchema['~standard'] },
})

export const deleteIpamServiceTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamServiceTemplatesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableServiceTemplateSchema['~standard'] },
  response: { '~standard': ServiceTemplateSchema['~standard'] },
})

export const getIpamServicesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ServiceSchema).array(),
    })['~standard'],
  },
})

export const putIpamServicesIndexHandler = defineHandler({
  json: { '~standard': WritableServiceSchema['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const postIpamServicesIndexHandler = defineHandler({
  json: { '~standard': WritableServiceSchema['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const deleteIpamServicesIndexHandler = defineHandler({})

export const patchIpamServicesIndexHandler = defineHandler({
  json: { '~standard': WritableServiceSchema['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const getIpamServicesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const putIpamServicesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableServiceSchema['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const deleteIpamServicesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamServicesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableServiceSchema['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const getIpamVlanGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(VLANGroupSchema).array(),
    })['~standard'],
  },
})

export const putIpamVlanGroupsIndexHandler = defineHandler({
  json: { '~standard': VLANGroupSchema['~standard'] },
  response: { '~standard': VLANGroupSchema['~standard'] },
})

export const postIpamVlanGroupsIndexHandler = defineHandler({
  json: { '~standard': VLANGroupSchema['~standard'] },
  response: { '~standard': VLANGroupSchema['~standard'] },
})

export const deleteIpamVlanGroupsIndexHandler = defineHandler({})

export const patchIpamVlanGroupsIndexHandler = defineHandler({
  json: { '~standard': VLANGroupSchema['~standard'] },
  response: { '~standard': VLANGroupSchema['~standard'] },
})

export const getIpamVlanGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': VLANGroupSchema['~standard'] },
})

export const putIpamVlanGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': VLANGroupSchema['~standard'] },
  response: { '~standard': VLANGroupSchema['~standard'] },
})

export const deleteIpamVlanGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamVlanGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': VLANGroupSchema['~standard'] },
  response: { '~standard': VLANGroupSchema['~standard'] },
})

export const getIpamVlanGroupsIdAvailableVlansIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AvailableVLANSchema).array()['~standard'] },
})

export const postIpamVlanGroupsIdAvailableVlansIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableCreateAvailableVLANSchema['~standard'] },
  response: { '~standard': type(VLANSchema).array()['~standard'] },
})

export const getIpamVlansIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(VLANSchema).array(),
    })['~standard'],
  },
})

export const putIpamVlansIndexHandler = defineHandler({
  json: { '~standard': WritableVLANSchema['~standard'] },
  response: { '~standard': VLANSchema['~standard'] },
})

export const postIpamVlansIndexHandler = defineHandler({
  json: { '~standard': WritableVLANSchema['~standard'] },
  response: { '~standard': VLANSchema['~standard'] },
})

export const deleteIpamVlansIndexHandler = defineHandler({})

export const patchIpamVlansIndexHandler = defineHandler({
  json: { '~standard': WritableVLANSchema['~standard'] },
  response: { '~standard': VLANSchema['~standard'] },
})

export const getIpamVlansIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': VLANSchema['~standard'] },
})

export const putIpamVlansIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVLANSchema['~standard'] },
  response: { '~standard': VLANSchema['~standard'] },
})

export const deleteIpamVlansIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamVlansIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVLANSchema['~standard'] },
  response: { '~standard': VLANSchema['~standard'] },
})

export const getIpamVrfsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(VRFSchema).array(),
    })['~standard'],
  },
})

export const putIpamVrfsIndexHandler = defineHandler({
  json: { '~standard': WritableVRFSchema['~standard'] },
  response: { '~standard': VRFSchema['~standard'] },
})

export const postIpamVrfsIndexHandler = defineHandler({
  json: { '~standard': WritableVRFSchema['~standard'] },
  response: { '~standard': VRFSchema['~standard'] },
})

export const deleteIpamVrfsIndexHandler = defineHandler({})

export const patchIpamVrfsIndexHandler = defineHandler({
  json: { '~standard': WritableVRFSchema['~standard'] },
  response: { '~standard': VRFSchema['~standard'] },
})

export const getIpamVrfsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': VRFSchema['~standard'] },
})

export const putIpamVrfsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVRFSchema['~standard'] },
  response: { '~standard': VRFSchema['~standard'] },
})

export const deleteIpamVrfsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchIpamVrfsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVRFSchema['~standard'] },
  response: { '~standard': VRFSchema['~standard'] },
})

export const getStatusIndexHandler = defineHandler({})

export const getTenancyContactAssignmentsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'content_type_id?': 'string',
      'object_id?': 'string',
      'priority?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'content_type?': 'string',
      'contact_id?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'content_type_id__n?': 'string',
      'object_id__n?': 'string',
      'object_id__lte?': 'string',
      'object_id__lt?': 'string',
      'object_id__gte?': 'string',
      'object_id__gt?': 'string',
      'priority__n?': 'string',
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
      'content_type__n?': 'string',
      'contact_id__n?': 'string',
      'role_id__n?': 'string',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ContactAssignmentSchema).array(),
    })['~standard'],
  },
})

export const putTenancyContactAssignmentsIndexHandler = defineHandler({
  json: { '~standard': WritableContactAssignmentSchema['~standard'] },
  response: { '~standard': ContactAssignmentSchema['~standard'] },
})

export const postTenancyContactAssignmentsIndexHandler = defineHandler({
  json: { '~standard': WritableContactAssignmentSchema['~standard'] },
  response: { '~standard': ContactAssignmentSchema['~standard'] },
})

export const deleteTenancyContactAssignmentsIndexHandler = defineHandler({})

export const patchTenancyContactAssignmentsIndexHandler = defineHandler({
  json: { '~standard': WritableContactAssignmentSchema['~standard'] },
  response: { '~standard': ContactAssignmentSchema['~standard'] },
})

export const getTenancyContactAssignmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContactAssignmentSchema['~standard'] },
})

export const putTenancyContactAssignmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableContactAssignmentSchema['~standard'] },
  response: { '~standard': ContactAssignmentSchema['~standard'] },
})

export const deleteTenancyContactAssignmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchTenancyContactAssignmentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableContactAssignmentSchema['~standard'] },
  response: { '~standard': ContactAssignmentSchema['~standard'] },
})

export const getTenancyContactGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'description?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'parent_id?': 'string',
      'parent?': 'string',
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
      'parent_id__n?': 'string',
      'parent__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ContactGroupSchema).array(),
    })['~standard'],
  },
})

export const putTenancyContactGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableContactGroupSchema['~standard'] },
  response: { '~standard': ContactGroupSchema['~standard'] },
})

export const postTenancyContactGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableContactGroupSchema['~standard'] },
  response: { '~standard': ContactGroupSchema['~standard'] },
})

export const deleteTenancyContactGroupsIndexHandler = defineHandler({})

export const patchTenancyContactGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableContactGroupSchema['~standard'] },
  response: { '~standard': ContactGroupSchema['~standard'] },
})

export const getTenancyContactGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContactGroupSchema['~standard'] },
})

export const putTenancyContactGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableContactGroupSchema['~standard'] },
  response: { '~standard': ContactGroupSchema['~standard'] },
})

export const deleteTenancyContactGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchTenancyContactGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableContactGroupSchema['~standard'] },
  response: { '~standard': ContactGroupSchema['~standard'] },
})

export const getTenancyContactRolesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ContactRoleSchema).array(),
    })['~standard'],
  },
})

export const putTenancyContactRolesIndexHandler = defineHandler({
  json: { '~standard': ContactRoleSchema['~standard'] },
  response: { '~standard': ContactRoleSchema['~standard'] },
})

export const postTenancyContactRolesIndexHandler = defineHandler({
  json: { '~standard': ContactRoleSchema['~standard'] },
  response: { '~standard': ContactRoleSchema['~standard'] },
})

export const deleteTenancyContactRolesIndexHandler = defineHandler({})

export const patchTenancyContactRolesIndexHandler = defineHandler({
  json: { '~standard': ContactRoleSchema['~standard'] },
  response: { '~standard': ContactRoleSchema['~standard'] },
})

export const getTenancyContactRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContactRoleSchema['~standard'] },
})

export const putTenancyContactRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ContactRoleSchema['~standard'] },
  response: { '~standard': ContactRoleSchema['~standard'] },
})

export const deleteTenancyContactRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchTenancyContactRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ContactRoleSchema['~standard'] },
  response: { '~standard': ContactRoleSchema['~standard'] },
})

export const getTenancyContactsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'title?': 'string',
      'phone?': 'string',
      'email?': 'string',
      'address?': 'string',
      'link?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'group_id?': 'string',
      'group?': 'string',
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
      'title__n?': 'string',
      'title__ic?': 'string',
      'title__nic?': 'string',
      'title__iew?': 'string',
      'title__niew?': 'string',
      'title__isw?': 'string',
      'title__nisw?': 'string',
      'title__ie?': 'string',
      'title__nie?': 'string',
      'title__empty?': 'string',
      'phone__n?': 'string',
      'phone__ic?': 'string',
      'phone__nic?': 'string',
      'phone__iew?': 'string',
      'phone__niew?': 'string',
      'phone__isw?': 'string',
      'phone__nisw?': 'string',
      'phone__ie?': 'string',
      'phone__nie?': 'string',
      'phone__empty?': 'string',
      'email__n?': 'string',
      'email__ic?': 'string',
      'email__nic?': 'string',
      'email__iew?': 'string',
      'email__niew?': 'string',
      'email__isw?': 'string',
      'email__nisw?': 'string',
      'email__ie?': 'string',
      'email__nie?': 'string',
      'email__empty?': 'string',
      'address__n?': 'string',
      'address__ic?': 'string',
      'address__nic?': 'string',
      'address__iew?': 'string',
      'address__niew?': 'string',
      'address__isw?': 'string',
      'address__nisw?': 'string',
      'address__ie?': 'string',
      'address__nie?': 'string',
      'address__empty?': 'string',
      'link__n?': 'string',
      'link__ic?': 'string',
      'link__nic?': 'string',
      'link__iew?': 'string',
      'link__niew?': 'string',
      'link__isw?': 'string',
      'link__nisw?': 'string',
      'link__ie?': 'string',
      'link__nie?': 'string',
      'link__empty?': 'string',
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
      'group_id__n?': 'string',
      'group__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ContactSchema).array(),
    })['~standard'],
  },
})

export const putTenancyContactsIndexHandler = defineHandler({
  json: { '~standard': WritableContactSchema['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const postTenancyContactsIndexHandler = defineHandler({
  json: { '~standard': WritableContactSchema['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const deleteTenancyContactsIndexHandler = defineHandler({})

export const patchTenancyContactsIndexHandler = defineHandler({
  json: { '~standard': WritableContactSchema['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const getTenancyContactsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContactSchema['~standard'] },
})

export const putTenancyContactsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableContactSchema['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const deleteTenancyContactsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchTenancyContactsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableContactSchema['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const getTenancyTenantGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'description?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'parent_id?': 'string',
      'parent?': 'string',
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
      'parent_id__n?': 'string',
      'parent__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(TenantGroupSchema).array(),
    })['~standard'],
  },
})

export const putTenancyTenantGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableTenantGroupSchema['~standard'] },
  response: { '~standard': TenantGroupSchema['~standard'] },
})

export const postTenancyTenantGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableTenantGroupSchema['~standard'] },
  response: { '~standard': TenantGroupSchema['~standard'] },
})

export const deleteTenancyTenantGroupsIndexHandler = defineHandler({})

export const patchTenancyTenantGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableTenantGroupSchema['~standard'] },
  response: { '~standard': TenantGroupSchema['~standard'] },
})

export const getTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TenantGroupSchema['~standard'] },
})

export const putTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableTenantGroupSchema['~standard'] },
  response: { '~standard': TenantGroupSchema['~standard'] },
})

export const deleteTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableTenantGroupSchema['~standard'] },
  response: { '~standard': TenantGroupSchema['~standard'] },
})

export const getTenancyTenantsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
      'group_id?': 'string',
      'group?': 'string',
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
      'group_id__n?': 'string',
      'group__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(TenantSchema).array(),
    })['~standard'],
  },
})

export const putTenancyTenantsIndexHandler = defineHandler({
  json: { '~standard': WritableTenantSchema['~standard'] },
  response: { '~standard': TenantSchema['~standard'] },
})

export const postTenancyTenantsIndexHandler = defineHandler({
  json: { '~standard': WritableTenantSchema['~standard'] },
  response: { '~standard': TenantSchema['~standard'] },
})

export const deleteTenancyTenantsIndexHandler = defineHandler({})

export const patchTenancyTenantsIndexHandler = defineHandler({
  json: { '~standard': WritableTenantSchema['~standard'] },
  response: { '~standard': TenantSchema['~standard'] },
})

export const getTenancyTenantsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TenantSchema['~standard'] },
})

export const putTenancyTenantsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableTenantSchema['~standard'] },
  response: { '~standard': TenantSchema['~standard'] },
})

export const deleteTenancyTenantsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchTenancyTenantsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableTenantSchema['~standard'] },
  response: { '~standard': TenantSchema['~standard'] },
})

export const getUsersConfigIndexHandler = defineHandler({})

export const getUsersGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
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
      'name__empty?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GroupSchema).array(),
    })['~standard'],
  },
})

export const putUsersGroupsIndexHandler = defineHandler({
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const postUsersGroupsIndexHandler = defineHandler({
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteUsersGroupsIndexHandler = defineHandler({})

export const patchUsersGroupsIndexHandler = defineHandler({
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getUsersGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GroupSchema['~standard'] },
})

export const putUsersGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteUsersGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchUsersGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getUsersPermissionsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'enabled?': 'string',
      'object_types?': 'string',
      'description?': 'string',
      'q?': 'string',
      'user_id?': 'string',
      'user?': 'string',
      'group_id?': 'string',
      'group?': 'string',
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
      'object_types__n?': 'string',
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
      'user_id__n?': 'string',
      'user__n?': 'string',
      'group_id__n?': 'string',
      'group__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ObjectPermissionSchema).array(),
    })['~standard'],
  },
})

export const putUsersPermissionsIndexHandler = defineHandler({
  json: { '~standard': WritableObjectPermissionSchema['~standard'] },
  response: { '~standard': ObjectPermissionSchema['~standard'] },
})

export const postUsersPermissionsIndexHandler = defineHandler({
  json: { '~standard': WritableObjectPermissionSchema['~standard'] },
  response: { '~standard': ObjectPermissionSchema['~standard'] },
})

export const deleteUsersPermissionsIndexHandler = defineHandler({})

export const patchUsersPermissionsIndexHandler = defineHandler({
  json: { '~standard': WritableObjectPermissionSchema['~standard'] },
  response: { '~standard': ObjectPermissionSchema['~standard'] },
})

export const getUsersPermissionsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ObjectPermissionSchema['~standard'] },
})

export const putUsersPermissionsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableObjectPermissionSchema['~standard'] },
  response: { '~standard': ObjectPermissionSchema['~standard'] },
})

export const deleteUsersPermissionsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchUsersPermissionsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableObjectPermissionSchema['~standard'] },
  response: { '~standard': ObjectPermissionSchema['~standard'] },
})

export const getUsersTokensIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'key?': 'string',
      'write_enabled?': 'string',
      'description?': 'string',
      'q?': 'string',
      'user_id?': 'string',
      'user?': 'string',
      'created?': 'string',
      'created__gte?': 'string',
      'created__lte?': 'string',
      'expires?': 'string',
      'expires__gte?': 'string',
      'expires__lte?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'key__n?': 'string',
      'key__ic?': 'string',
      'key__nic?': 'string',
      'key__iew?': 'string',
      'key__niew?': 'string',
      'key__isw?': 'string',
      'key__nisw?': 'string',
      'key__ie?': 'string',
      'key__nie?': 'string',
      'key__empty?': 'string',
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
      'user_id__n?': 'string',
      'user__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(TokenSchema).array(),
    })['~standard'],
  },
})

export const putUsersTokensIndexHandler = defineHandler({
  json: { '~standard': WritableTokenSchema['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const postUsersTokensIndexHandler = defineHandler({
  json: { '~standard': WritableTokenSchema['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const deleteUsersTokensIndexHandler = defineHandler({})

export const patchUsersTokensIndexHandler = defineHandler({
  json: { '~standard': WritableTokenSchema['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const postUsersTokensProvisionIndexHandler = defineHandler({})

export const getUsersTokensIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const putUsersTokensIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableTokenSchema['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const deleteUsersTokensIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchUsersTokensIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableTokenSchema['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const getUsersUsersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'username?': 'string',
      'first_name?': 'string',
      'last_name?': 'string',
      'email?': 'string',
      'is_staff?': 'string',
      'is_active?': 'string',
      'q?': 'string',
      'group_id?': 'string',
      'group?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'username__n?': 'string',
      'username__ic?': 'string',
      'username__nic?': 'string',
      'username__iew?': 'string',
      'username__niew?': 'string',
      'username__isw?': 'string',
      'username__nisw?': 'string',
      'username__ie?': 'string',
      'username__nie?': 'string',
      'username__empty?': 'string',
      'first_name__n?': 'string',
      'first_name__ic?': 'string',
      'first_name__nic?': 'string',
      'first_name__iew?': 'string',
      'first_name__niew?': 'string',
      'first_name__isw?': 'string',
      'first_name__nisw?': 'string',
      'first_name__ie?': 'string',
      'first_name__nie?': 'string',
      'first_name__empty?': 'string',
      'last_name__n?': 'string',
      'last_name__ic?': 'string',
      'last_name__nic?': 'string',
      'last_name__iew?': 'string',
      'last_name__niew?': 'string',
      'last_name__isw?': 'string',
      'last_name__nisw?': 'string',
      'last_name__ie?': 'string',
      'last_name__nie?': 'string',
      'last_name__empty?': 'string',
      'email__n?': 'string',
      'email__ic?': 'string',
      'email__nic?': 'string',
      'email__iew?': 'string',
      'email__niew?': 'string',
      'email__isw?': 'string',
      'email__nisw?': 'string',
      'email__ie?': 'string',
      'email__nie?': 'string',
      'email__empty?': 'string',
      'group_id__n?': 'string',
      'group__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(UserSchema).array(),
    })['~standard'],
  },
})

export const putUsersUsersIndexHandler = defineHandler({
  json: { '~standard': WritableUserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersUsersIndexHandler = defineHandler({
  json: { '~standard': WritableUserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUsersUsersIndexHandler = defineHandler({})

export const patchUsersUsersIndexHandler = defineHandler({
  json: { '~standard': WritableUserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersUsersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const putUsersUsersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableUserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUsersUsersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchUsersUsersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableUserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getVirtualizationClusterGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ClusterGroupSchema).array(),
    })['~standard'],
  },
})

export const putVirtualizationClusterGroupsIndexHandler = defineHandler({
  json: { '~standard': ClusterGroupSchema['~standard'] },
  response: { '~standard': ClusterGroupSchema['~standard'] },
})

export const postVirtualizationClusterGroupsIndexHandler = defineHandler({
  json: { '~standard': ClusterGroupSchema['~standard'] },
  response: { '~standard': ClusterGroupSchema['~standard'] },
})

export const deleteVirtualizationClusterGroupsIndexHandler = defineHandler({})

export const patchVirtualizationClusterGroupsIndexHandler = defineHandler({
  json: { '~standard': ClusterGroupSchema['~standard'] },
  response: { '~standard': ClusterGroupSchema['~standard'] },
})

export const getVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ClusterGroupSchema['~standard'] },
})

export const putVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ClusterGroupSchema['~standard'] },
  response: { '~standard': ClusterGroupSchema['~standard'] },
})

export const deleteVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ClusterGroupSchema['~standard'] },
  response: { '~standard': ClusterGroupSchema['~standard'] },
})

export const getVirtualizationClusterTypesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ClusterTypeSchema).array(),
    })['~standard'],
  },
})

export const putVirtualizationClusterTypesIndexHandler = defineHandler({
  json: { '~standard': ClusterTypeSchema['~standard'] },
  response: { '~standard': ClusterTypeSchema['~standard'] },
})

export const postVirtualizationClusterTypesIndexHandler = defineHandler({
  json: { '~standard': ClusterTypeSchema['~standard'] },
  response: { '~standard': ClusterTypeSchema['~standard'] },
})

export const deleteVirtualizationClusterTypesIndexHandler = defineHandler({})

export const patchVirtualizationClusterTypesIndexHandler = defineHandler({
  json: { '~standard': ClusterTypeSchema['~standard'] },
  response: { '~standard': ClusterTypeSchema['~standard'] },
})

export const getVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ClusterTypeSchema['~standard'] },
})

export const putVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ClusterTypeSchema['~standard'] },
  response: { '~standard': ClusterTypeSchema['~standard'] },
})

export const deleteVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ClusterTypeSchema['~standard'] },
  response: { '~standard': ClusterTypeSchema['~standard'] },
})

export const getVirtualizationClustersIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ClusterSchema).array(),
    })['~standard'],
  },
})

export const putVirtualizationClustersIndexHandler = defineHandler({
  json: { '~standard': WritableClusterSchema['~standard'] },
  response: { '~standard': ClusterSchema['~standard'] },
})

export const postVirtualizationClustersIndexHandler = defineHandler({
  json: { '~standard': WritableClusterSchema['~standard'] },
  response: { '~standard': ClusterSchema['~standard'] },
})

export const deleteVirtualizationClustersIndexHandler = defineHandler({})

export const patchVirtualizationClustersIndexHandler = defineHandler({
  json: { '~standard': WritableClusterSchema['~standard'] },
  response: { '~standard': ClusterSchema['~standard'] },
})

export const getVirtualizationClustersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ClusterSchema['~standard'] },
})

export const putVirtualizationClustersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableClusterSchema['~standard'] },
  response: { '~standard': ClusterSchema['~standard'] },
})

export const deleteVirtualizationClustersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchVirtualizationClustersIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableClusterSchema['~standard'] },
  response: { '~standard': ClusterSchema['~standard'] },
})

export const getVirtualizationInterfacesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(VMInterfaceSchema).array(),
    })['~standard'],
  },
})

export const putVirtualizationInterfacesIndexHandler = defineHandler({
  json: { '~standard': WritableVMInterfaceSchema['~standard'] },
  response: { '~standard': VMInterfaceSchema['~standard'] },
})

export const postVirtualizationInterfacesIndexHandler = defineHandler({
  json: { '~standard': WritableVMInterfaceSchema['~standard'] },
  response: { '~standard': VMInterfaceSchema['~standard'] },
})

export const deleteVirtualizationInterfacesIndexHandler = defineHandler({})

export const patchVirtualizationInterfacesIndexHandler = defineHandler({
  json: { '~standard': WritableVMInterfaceSchema['~standard'] },
  response: { '~standard': VMInterfaceSchema['~standard'] },
})

export const getVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': VMInterfaceSchema['~standard'] },
})

export const putVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVMInterfaceSchema['~standard'] },
  response: { '~standard': VMInterfaceSchema['~standard'] },
})

export const deleteVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVMInterfaceSchema['~standard'] },
  response: { '~standard': VMInterfaceSchema['~standard'] },
})

export const getVirtualizationVirtualMachinesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(VirtualMachineWithConfigContextSchema).array(),
    })['~standard'],
  },
})

export const putVirtualizationVirtualMachinesIndexHandler = defineHandler({
  json: { '~standard': WritableVirtualMachineWithConfigContextSchema['~standard'] },
  response: { '~standard': VirtualMachineWithConfigContextSchema['~standard'] },
})

export const postVirtualizationVirtualMachinesIndexHandler = defineHandler({
  json: { '~standard': WritableVirtualMachineWithConfigContextSchema['~standard'] },
  response: { '~standard': VirtualMachineWithConfigContextSchema['~standard'] },
})

export const deleteVirtualizationVirtualMachinesIndexHandler = defineHandler({})

export const patchVirtualizationVirtualMachinesIndexHandler = defineHandler({
  json: { '~standard': WritableVirtualMachineWithConfigContextSchema['~standard'] },
  response: { '~standard': VirtualMachineWithConfigContextSchema['~standard'] },
})

export const getVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': VirtualMachineWithConfigContextSchema['~standard'] },
})

export const putVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVirtualMachineWithConfigContextSchema['~standard'] },
  response: { '~standard': VirtualMachineWithConfigContextSchema['~standard'] },
})

export const deleteVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableVirtualMachineWithConfigContextSchema['~standard'] },
  response: { '~standard': VirtualMachineWithConfigContextSchema['~standard'] },
})

export const getWirelessWirelessLanGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'description?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'parent_id?': 'string',
      'parent?': 'string',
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
      'parent_id__n?': 'string',
      'parent__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(WirelessLANGroupSchema).array(),
    })['~standard'],
  },
})

export const putWirelessWirelessLanGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableWirelessLANGroupSchema['~standard'] },
  response: { '~standard': WirelessLANGroupSchema['~standard'] },
})

export const postWirelessWirelessLanGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableWirelessLANGroupSchema['~standard'] },
  response: { '~standard': WirelessLANGroupSchema['~standard'] },
})

export const deleteWirelessWirelessLanGroupsIndexHandler = defineHandler({})

export const patchWirelessWirelessLanGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableWirelessLANGroupSchema['~standard'] },
  response: { '~standard': WirelessLANGroupSchema['~standard'] },
})

export const getWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WirelessLANGroupSchema['~standard'] },
})

export const putWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableWirelessLANGroupSchema['~standard'] },
  response: { '~standard': WirelessLANGroupSchema['~standard'] },
})

export const deleteWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableWirelessLANGroupSchema['~standard'] },
  response: { '~standard': WirelessLANGroupSchema['~standard'] },
})

export const getWirelessWirelessLansIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'ssid?': 'string',
      'auth_psk?': 'string',
      'description?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'tenant_group_id?': 'string',
      'tenant_group?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'group_id?': 'string',
      'group?': 'string',
      'status?': 'string',
      'vlan_id?': 'string',
      'auth_type?': 'string',
      'auth_cipher?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'ssid__n?': 'string',
      'ssid__ic?': 'string',
      'ssid__nic?': 'string',
      'ssid__iew?': 'string',
      'ssid__niew?': 'string',
      'ssid__isw?': 'string',
      'ssid__nisw?': 'string',
      'ssid__ie?': 'string',
      'ssid__nie?': 'string',
      'ssid__empty?': 'string',
      'auth_psk__n?': 'string',
      'auth_psk__ic?': 'string',
      'auth_psk__nic?': 'string',
      'auth_psk__iew?': 'string',
      'auth_psk__niew?': 'string',
      'auth_psk__isw?': 'string',
      'auth_psk__nisw?': 'string',
      'auth_psk__ie?': 'string',
      'auth_psk__nie?': 'string',
      'auth_psk__empty?': 'string',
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
      'group_id__n?': 'string',
      'group__n?': 'string',
      'status__n?': 'string',
      'vlan_id__n?': 'string',
      'auth_type__n?': 'string',
      'auth_cipher__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(WirelessLANSchema).array(),
    })['~standard'],
  },
})

export const putWirelessWirelessLansIndexHandler = defineHandler({
  json: { '~standard': WritableWirelessLANSchema['~standard'] },
  response: { '~standard': WirelessLANSchema['~standard'] },
})

export const postWirelessWirelessLansIndexHandler = defineHandler({
  json: { '~standard': WritableWirelessLANSchema['~standard'] },
  response: { '~standard': WirelessLANSchema['~standard'] },
})

export const deleteWirelessWirelessLansIndexHandler = defineHandler({})

export const patchWirelessWirelessLansIndexHandler = defineHandler({
  json: { '~standard': WritableWirelessLANSchema['~standard'] },
  response: { '~standard': WirelessLANSchema['~standard'] },
})

export const getWirelessWirelessLansIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WirelessLANSchema['~standard'] },
})

export const putWirelessWirelessLansIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableWirelessLANSchema['~standard'] },
  response: { '~standard': WirelessLANSchema['~standard'] },
})

export const deleteWirelessWirelessLansIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchWirelessWirelessLansIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableWirelessLANSchema['~standard'] },
  response: { '~standard': WirelessLANSchema['~standard'] },
})

export const getWirelessWirelessLinksIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'ssid?': 'string',
      'auth_psk?': 'string',
      'description?': 'string',
      'created?': 'string',
      'last_updated?': 'string',
      'q?': 'string',
      'tag?': 'string',
      'tenant_group_id?': 'string',
      'tenant_group?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'interface_a_id?': 'string',
      'interface_b_id?': 'string',
      'status?': 'string',
      'auth_type?': 'string',
      'auth_cipher?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'ssid__n?': 'string',
      'ssid__ic?': 'string',
      'ssid__nic?': 'string',
      'ssid__iew?': 'string',
      'ssid__niew?': 'string',
      'ssid__isw?': 'string',
      'ssid__nisw?': 'string',
      'ssid__ie?': 'string',
      'ssid__nie?': 'string',
      'ssid__empty?': 'string',
      'auth_psk__n?': 'string',
      'auth_psk__ic?': 'string',
      'auth_psk__nic?': 'string',
      'auth_psk__iew?': 'string',
      'auth_psk__niew?': 'string',
      'auth_psk__isw?': 'string',
      'auth_psk__nisw?': 'string',
      'auth_psk__ie?': 'string',
      'auth_psk__nie?': 'string',
      'auth_psk__empty?': 'string',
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
      'interface_a_id__n?': 'string',
      'interface_a_id__lte?': 'string',
      'interface_a_id__lt?': 'string',
      'interface_a_id__gte?': 'string',
      'interface_a_id__gt?': 'string',
      'interface_b_id__n?': 'string',
      'interface_b_id__lte?': 'string',
      'interface_b_id__lt?': 'string',
      'interface_b_id__gte?': 'string',
      'interface_b_id__gt?': 'string',
      'status__n?': 'string',
      'auth_type__n?': 'string',
      'auth_cipher__n?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(WirelessLinkSchema).array(),
    })['~standard'],
  },
})

export const putWirelessWirelessLinksIndexHandler = defineHandler({
  json: { '~standard': WritableWirelessLinkSchema['~standard'] },
  response: { '~standard': WirelessLinkSchema['~standard'] },
})

export const postWirelessWirelessLinksIndexHandler = defineHandler({
  json: { '~standard': WritableWirelessLinkSchema['~standard'] },
  response: { '~standard': WirelessLinkSchema['~standard'] },
})

export const deleteWirelessWirelessLinksIndexHandler = defineHandler({})

export const patchWirelessWirelessLinksIndexHandler = defineHandler({
  json: { '~standard': WritableWirelessLinkSchema['~standard'] },
  response: { '~standard': WirelessLinkSchema['~standard'] },
})

export const getWirelessWirelessLinksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WirelessLinkSchema['~standard'] },
})

export const putWirelessWirelessLinksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableWirelessLinkSchema['~standard'] },
  response: { '~standard': WirelessLinkSchema['~standard'] },
})

export const deleteWirelessWirelessLinksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchWirelessWirelessLinksIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableWirelessLinkSchema['~standard'] },
  response: { '~standard': WirelessLinkSchema['~standard'] },
})
