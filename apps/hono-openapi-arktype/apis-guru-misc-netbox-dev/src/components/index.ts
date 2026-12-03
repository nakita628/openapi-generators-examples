import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'NestedTag' })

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
)
  .or('null')
  .configure({ ref: 'NestedTenant' })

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
}).configure({ ref: 'ASN' })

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
}).configure({ ref: 'NestedRIR' })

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
}).configure({ ref: 'Aggregate' })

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
)
  .or('null')
  .configure({ ref: 'NestedVRF' })

export type NestedVRF = typeof NestedVRFSchema.infer

export const AvailableIPSchema = type({
  'address?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'family?': 'number.integer',
  'vrf?': NestedVRFSchema,
}).configure({ ref: 'AvailableIP' })

export type AvailableIP = typeof AvailableIPSchema.infer

export const AvailablePrefixSchema = type({
  'family?': 'number.integer',
  'prefix?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'vrf?': NestedVRFSchema,
}).configure({ ref: 'AvailablePrefix' })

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
}).configure({ ref: 'NestedVLANGroup' })

export type NestedVLANGroup = typeof NestedVLANGroupSchema.infer

export const AvailableVLANSchema = type({
  'group?': NestedVLANGroupSchema,
  'vid?': 'number.integer',
}).configure({ ref: 'AvailableVLAN' })

export type AvailableVLAN = typeof AvailableVLANSchema.infer

export const GenericObjectSchema = type({
  'object?': type({}),
  object_id: 'number.integer',
  object_type: 'string',
}).configure({ ref: 'GenericObject' })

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
}).configure({ ref: 'Cable' })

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
}).configure({ ref: 'CableTermination' })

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
}).configure({ ref: 'NestedProvider' })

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
)
  .or('null')
  .configure({ ref: 'NestedProviderNetwork' })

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
)
  .or('null')
  .configure({ ref: 'NestedSite' })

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
}).configure({ ref: 'CircuitCircuitTermination' })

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
}).configure({ ref: 'NestedCircuitType' })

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
}).configure({ ref: 'Circuit' })

export type Circuit = typeof CircuitSchema.infer

export const NestedCableSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  'label?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'url?': 'string.url',
}).configure({ ref: 'NestedCable' })

export type NestedCable = typeof NestedCableSchema.infer

export const NestedCircuitSchema = type({
  cid: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'display?': 'string',
  'id?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'NestedCircuit' })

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
}).configure({ ref: 'CircuitTermination' })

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
}).configure({ ref: 'CircuitType' })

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
}).configure({ ref: 'NestedClusterGroup' })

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
}).configure({ ref: 'NestedClusterType' })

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
}).configure({ ref: 'Cluster' })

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
}).configure({ ref: 'ClusterGroup' })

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
}).configure({ ref: 'ClusterType' })

export type ClusterType = typeof ClusterTypeSchema.infer

export const ModuleNestedModuleBaySchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
}).configure({ ref: 'ModuleNestedModuleBay' })

export type ModuleNestedModuleBay = typeof ModuleNestedModuleBaySchema.infer

export const ComponentNestedModuleSchema = type(
  type({
    device: 'number.integer',
    'display?': 'string',
    'id?': 'number.integer',
    'module_bay?': ModuleNestedModuleBaySchema,
    'url?': 'string.url',
  }),
)
  .or('null')
  .configure({ ref: 'ComponentNestedModule' })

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
)
  .or('null')
  .configure({ ref: 'NestedCluster' })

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
}).configure({ ref: 'NestedManufacturer' })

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
}).configure({ ref: 'NestedDeviceType' })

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
)
  .or('null')
  .configure({ ref: 'NestedLocation' })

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
)
  .or('null')
  .configure({ ref: 'NestedPlatform' })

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
)
  .or('null')
  .configure({ ref: 'NestedRegion' })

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
}).configure({ ref: 'NestedDeviceRole' })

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
)
  .or('null')
  .configure({ ref: 'NestedSiteGroup' })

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
}).configure({ ref: 'NestedTenantGroup' })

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
}).configure({ ref: 'ConfigContext' })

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
}).configure({ ref: 'NestedDevice' })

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
}).configure({ ref: 'ConsolePort' })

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
)
  .or('null')
  .configure({ ref: 'NestedModuleType' })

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
}).configure({ ref: 'ConsolePortTemplate' })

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
}).configure({ ref: 'ConsoleServerPort' })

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
}).configure({ ref: 'ConsoleServerPortTemplate' })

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
)
  .or('null')
  .configure({ ref: 'NestedContactGroup' })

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
}).configure({ ref: 'Contact' })

export type Contact = typeof ContactSchema.infer

export const NestedContactSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedContact' })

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
)
  .or('null')
  .configure({ ref: 'NestedContactRole' })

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
}).configure({ ref: 'ContactAssignment' })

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
}).configure({ ref: 'ContactGroup' })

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
}).configure({ ref: 'ContactRole' })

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
}).configure({ ref: 'ContentType' })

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
}).configure({ ref: 'CustomField' })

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
}).configure({ ref: 'CustomLink' })

export type CustomLink = typeof CustomLinkSchema.infer

export const NestedIPAddressSchema = type({
  address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'display?': 'string',
  'family?': 'number.integer',
  'id?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'NestedIPAddress' })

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
)
  .or('null')
  .configure({ ref: 'NestedRack' })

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
)
  .or('null')
  .configure({ ref: 'NestedVirtualChassis' })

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
}).configure({ ref: 'Device' })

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
}).configure({ ref: 'DeviceBay' })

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
}).configure({ ref: 'DeviceBayTemplate' })

export type DeviceBayTemplate = typeof DeviceBayTemplateSchema.infer

export const DeviceNAPALMSchema = type({ method: type({}) }).configure({ ref: 'DeviceNAPALM' })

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
}).configure({ ref: 'DeviceRole' })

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
}).configure({ ref: 'DeviceType' })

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
}).configure({ ref: 'DeviceWithConfigContext' })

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
}).configure({ ref: 'ExportTemplate' })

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
}).configure({ ref: 'FHRPGroup' })

export type FHRPGroup = typeof FHRPGroupSchema.infer

export const NestedFHRPGroupSchema = type({
  'display?': 'string',
  group_id: 'number.integer >= 0 & number.integer <= 32767',
  'id?': 'number.integer',
  protocol: "'vrrp2' | 'vrrp3' | 'carp' | 'clusterxl' | 'hsrp' | 'glbp' | 'other'",
  'url?': 'string.url',
}).configure({ ref: 'NestedFHRPGroup' })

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
}).configure({ ref: 'FHRPGroupAssignment' })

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
}).configure({ ref: 'FrontPortRearPort' })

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
}).configure({ ref: 'FrontPort' })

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
}).configure({ ref: 'NestedRearPortTemplate' })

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
}).configure({ ref: 'FrontPortTemplate' })

export type FrontPortTemplate = typeof FrontPortTemplateSchema.infer

export const GroupSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'url?': 'string.url',
  'user_count?': 'number.integer',
}).configure({ ref: 'Group' })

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
}).configure({ ref: 'IPAddress' })

export type IPAddress = typeof IPAddressSchema.infer

export const IPNetworkSchema = type({}).configure({ ref: 'IPNetwork' })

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
)
  .or('null')
  .configure({ ref: 'NestedRole' })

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
}).configure({ ref: 'IPRange' })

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
}).configure({ ref: 'ImageAttachment' })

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
)
  .or('null')
  .configure({ ref: 'NestedInterface' })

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
}).configure({ ref: 'NestedL2VPN' })

export type NestedL2VPN = typeof NestedL2VPNSchema.infer

export const NestedL2VPNTerminationSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  l2vpn: NestedL2VPNSchema,
  'url?': 'string.url',
}).configure({ ref: 'NestedL2VPNTermination' })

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
)
  .or('null')
  .configure({ ref: 'NestedVLAN' })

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
}).configure({ ref: 'NestedVirtualDeviceContext' })

export type NestedVirtualDeviceContext = typeof NestedVirtualDeviceContextSchema.infer

export const NestedWirelessLANSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  ssid: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedWirelessLAN' })

export type NestedWirelessLAN = typeof NestedWirelessLANSchema.infer

export const NestedWirelessLinkSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  'ssid?': type('string').narrow(
    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
  ),
  'url?': 'string.url',
}).configure({ ref: 'NestedWirelessLink' })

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
}).configure({ ref: 'Interface' })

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
}).configure({ ref: 'InterfaceTemplate' })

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
)
  .or('null')
  .configure({ ref: 'NestedInventoryItemRole' })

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
}).configure({ ref: 'InventoryItem' })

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
}).configure({ ref: 'InventoryItemRole' })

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
}).configure({ ref: 'InventoryItemTemplate' })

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
}).configure({ ref: 'NestedUser' })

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
}).configure({ ref: 'JobResult' })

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
}).configure({ ref: 'JournalEntry' })

export type JournalEntry = typeof JournalEntrySchema.infer

export const NestedRouteTargetSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
    .describe('Route target value (formatted in accordance with RFC 4360)'),
  'url?': 'string.url',
}).configure({ ref: 'NestedRouteTarget' })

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
}).configure({ ref: 'L2VPN' })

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
}).configure({ ref: 'L2VPNTermination' })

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
}).configure({ ref: 'Location' })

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
}).configure({ ref: 'Manufacturer' })

export type Manufacturer = typeof ManufacturerSchema.infer

export const NestedModuleSchema = type({
  'device?': NestedDeviceSchema,
  'display?': 'string',
  'id?': 'number.integer',
  'module_bay?': ModuleNestedModuleBaySchema,
  'module_type?': NestedModuleTypeSchema,
  'url?': 'string.url',
}).configure({ ref: 'NestedModule' })

export type NestedModule = typeof NestedModuleSchema.infer

export const NestedModuleBaySchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  'module?': NestedModuleSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedModuleBay' })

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
}).configure({ ref: 'Module' })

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
)
  .or('null')
  .configure({ ref: 'ModuleBayNestedModule' })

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
}).configure({ ref: 'ModuleBay' })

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
}).configure({ ref: 'ModuleBayTemplate' })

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
}).configure({ ref: 'ModuleType' })

export type ModuleType = typeof ModuleTypeSchema.infer

export const NestedASNSchema = type({
  asn: type('number.integer >= 1 & number.integer <= 4294967295').describe(
    '32-bit autonomous system number',
  ),
  'display?': 'string',
  'id?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'NestedASN' })

export type NestedASN = typeof NestedASNSchema.infer

export const NestedGroupSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedGroup' })

export type NestedGroup = typeof NestedGroupSchema.infer

export const NestedPowerPanelSchema = type({
  'display?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'powerfeed_count?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'NestedPowerPanel' })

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
)
  .or('null')
  .configure({ ref: 'NestedPowerPort' })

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
)
  .or('null')
  .configure({ ref: 'NestedPowerPortTemplate' })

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
)
  .or('null')
  .configure({ ref: 'NestedRackRole' })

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
)
  .or('null')
  .configure({ ref: 'NestedVirtualMachine' })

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
)
  .or('null')
  .configure({ ref: 'NestedVMInterface' })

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
)
  .or('null')
  .configure({ ref: 'NestedWirelessLANGroup' })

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
}).configure({ ref: 'ObjectChange' })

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
}).configure({ ref: 'ObjectPermission' })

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
}).configure({ ref: 'Platform' })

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
}).configure({ ref: 'PowerFeed' })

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
}).configure({ ref: 'PowerOutlet' })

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
}).configure({ ref: 'PowerOutletTemplate' })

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
}).configure({ ref: 'PowerPanel' })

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
}).configure({ ref: 'PowerPort' })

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
}).configure({ ref: 'PowerPortTemplate' })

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
}).configure({ ref: 'Prefix' })

export type Prefix = typeof PrefixSchema.infer

export const PrefixLengthSchema = type({ prefix_length: 'number.integer' }).configure({
  ref: 'PrefixLength',
})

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
}).configure({ ref: 'Provider' })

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
}).configure({ ref: 'ProviderNetwork' })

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
}).configure({ ref: 'RIR' })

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
}).configure({ ref: 'Rack' })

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
}).configure({ ref: 'RackReservation' })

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
}).configure({ ref: 'RackRole' })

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
}).configure({ ref: 'RackUnit' })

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
}).configure({ ref: 'RearPort' })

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
}).configure({ ref: 'RearPortTemplate' })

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
}).configure({ ref: 'Region' })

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
}).configure({ ref: 'Role' })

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
}).configure({ ref: 'RouteTarget' })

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
}).configure({ ref: 'SavedFilter' })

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
}).configure({ ref: 'Service' })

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
}).configure({ ref: 'ServiceTemplate' })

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
}).configure({ ref: 'Site' })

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
}).configure({ ref: 'SiteGroup' })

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
}).configure({ ref: 'Tag' })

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
}).configure({ ref: 'Tenant' })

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
}).configure({ ref: 'TenantGroup' })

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
}).configure({ ref: 'Token' })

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
}).configure({ ref: 'User' })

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
}).configure({ ref: 'VLAN' })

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
}).configure({ ref: 'VLANGroup' })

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
}).configure({ ref: 'VMInterface' })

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
}).configure({ ref: 'VRF' })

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
}).configure({ ref: 'VirtualChassis' })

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
}).configure({ ref: 'VirtualDeviceContext' })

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
}).configure({ ref: 'VirtualMachineWithConfigContext' })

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
}).configure({ ref: 'Webhook' })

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
}).configure({ ref: 'WirelessLAN' })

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
}).configure({ ref: 'WirelessLANGroup' })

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
}).configure({ ref: 'WirelessLink' })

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
}).configure({ ref: 'WritableASN' })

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
}).configure({ ref: 'WritableAggregate' })

export type WritableAggregate = typeof WritableAggregateSchema.infer

export const WritableAvailableIPSchema = type({
  'address?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'family?': 'number.integer',
}).configure({ ref: 'WritableAvailableIP' })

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
}).configure({ ref: 'WritableCable' })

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
}).configure({ ref: 'WritableCircuit' })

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
}).configure({ ref: 'WritableCircuitTermination' })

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
}).configure({ ref: 'WritableCluster' })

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
}).configure({ ref: 'WritableConfigContext' })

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
}).configure({ ref: 'WritableConsolePort' })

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
}).configure({ ref: 'WritableConsolePortTemplate' })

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
}).configure({ ref: 'WritableConsoleServerPort' })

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
}).configure({ ref: 'WritableConsoleServerPortTemplate' })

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
}).configure({ ref: 'WritableContact' })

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
}).configure({ ref: 'WritableContactAssignment' })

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
}).configure({ ref: 'WritableContactGroup' })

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
}).configure({ ref: 'WritableCreateAvailableVLAN' })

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
}).configure({ ref: 'WritableCustomField' })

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
}).configure({ ref: 'WritableDeviceBay' })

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
}).configure({ ref: 'WritableDeviceBayTemplate' })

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
}).configure({ ref: 'WritableDeviceType' })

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
}).configure({ ref: 'WritableDeviceWithConfigContext' })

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
}).configure({ ref: 'WritableFHRPGroupAssignment' })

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
}).configure({ ref: 'WritableFrontPort' })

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
}).configure({ ref: 'WritableFrontPortTemplate' })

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
}).configure({ ref: 'WritableIPAddress' })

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
}).configure({ ref: 'WritableIPRange' })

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
}).configure({ ref: 'WritableInterface' })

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
}).configure({ ref: 'WritableInterfaceTemplate' })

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
}).configure({ ref: 'WritableInventoryItem' })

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
}).configure({ ref: 'WritableInventoryItemTemplate' })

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
}).configure({ ref: 'WritableJournalEntry' })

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
}).configure({ ref: 'WritableL2VPN' })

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
}).configure({ ref: 'WritableL2VPNTermination' })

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
}).configure({ ref: 'WritableLocation' })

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
}).configure({ ref: 'WritableModule' })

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
}).configure({ ref: 'WritableModuleBay' })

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
}).configure({ ref: 'WritableModuleBayTemplate' })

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
}).configure({ ref: 'WritableModuleType' })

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
}).configure({ ref: 'WritableObjectPermission' })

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
}).configure({ ref: 'WritablePlatform' })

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
}).configure({ ref: 'WritablePowerFeed' })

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
}).configure({ ref: 'WritablePowerOutlet' })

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
}).configure({ ref: 'WritablePowerOutletTemplate' })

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
}).configure({ ref: 'WritablePowerPanel' })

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
}).configure({ ref: 'WritablePowerPort' })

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
}).configure({ ref: 'WritablePowerPortTemplate' })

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
}).configure({ ref: 'WritablePrefix' })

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
}).configure({ ref: 'WritableProvider' })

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
}).configure({ ref: 'WritableProviderNetwork' })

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
}).configure({ ref: 'WritableRack' })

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
}).configure({ ref: 'WritableRackReservation' })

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
}).configure({ ref: 'WritableRearPort' })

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
}).configure({ ref: 'WritableRearPortTemplate' })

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
}).configure({ ref: 'WritableRegion' })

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
}).configure({ ref: 'WritableRouteTarget' })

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
}).configure({ ref: 'WritableService' })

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
}).configure({ ref: 'WritableServiceTemplate' })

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
}).configure({ ref: 'WritableSite' })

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
}).configure({ ref: 'WritableSiteGroup' })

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
}).configure({ ref: 'WritableTenant' })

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
}).configure({ ref: 'WritableTenantGroup' })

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
}).configure({ ref: 'WritableToken' })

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
}).configure({ ref: 'WritableUser' })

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
}).configure({ ref: 'WritableVLAN' })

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
}).configure({ ref: 'WritableVMInterface' })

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
}).configure({ ref: 'WritableVRF' })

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
}).configure({ ref: 'WritableVirtualChassis' })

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
}).configure({ ref: 'WritableVirtualDeviceContext' })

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
}).configure({ ref: 'WritableVirtualMachineWithConfigContext' })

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
}).configure({ ref: 'WritableWirelessLAN' })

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
}).configure({ ref: 'WritableWirelessLANGroup' })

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
}).configure({ ref: 'WritableWirelessLink' })

export type WritableWirelessLink = typeof WritableWirelessLinkSchema.infer

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const CableTerminationRequestBody = {
  content: { 'application/json': { schema: resolver(CableTerminationSchema) } },
  required: true,
}
export const CircuitTypeRequestBody = {
  content: { 'application/json': { schema: resolver(CircuitTypeSchema) } },
  required: true,
}
export const ClusterGroupRequestBody = {
  content: { 'application/json': { schema: resolver(ClusterGroupSchema) } },
  required: true,
}
export const ClusterTypeRequestBody = {
  content: { 'application/json': { schema: resolver(ClusterTypeSchema) } },
  required: true,
}
export const ContactRoleRequestBody = {
  content: { 'application/json': { schema: resolver(ContactRoleSchema) } },
  required: true,
}
export const CustomLinkRequestBody = {
  content: { 'application/json': { schema: resolver(CustomLinkSchema) } },
  required: true,
}
export const DeviceRoleRequestBody = {
  content: { 'application/json': { schema: resolver(DeviceRoleSchema) } },
  required: true,
}
export const ExportTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(ExportTemplateSchema) } },
  required: true,
}
export const FHRPGroupRequestBody = {
  content: { 'application/json': { schema: resolver(FHRPGroupSchema) } },
  required: true,
}
export const GroupRequestBody = {
  content: { 'application/json': { schema: resolver(GroupSchema) } },
  required: true,
}
export const ImageAttachmentRequestBody = {
  content: { 'application/json': { schema: resolver(ImageAttachmentSchema) } },
  required: true,
}
export const InventoryItemRoleRequestBody = {
  content: { 'application/json': { schema: resolver(InventoryItemRoleSchema) } },
  required: true,
}
export const ManufacturerRequestBody = {
  content: { 'application/json': { schema: resolver(ManufacturerSchema) } },
  required: true,
}
export const RIRRequestBody = {
  content: { 'application/json': { schema: resolver(RIRSchema) } },
  required: true,
}
export const RackRoleRequestBody = {
  content: { 'application/json': { schema: resolver(RackRoleSchema) } },
  required: true,
}
export const RoleRequestBody = {
  content: { 'application/json': { schema: resolver(RoleSchema) } },
  required: true,
}
export const SavedFilterRequestBody = {
  content: { 'application/json': { schema: resolver(SavedFilterSchema) } },
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: resolver(TagSchema) } },
  required: true,
}
export const VLANGroupRequestBody = {
  content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
  required: true,
}
export const WebhookRequestBody = {
  content: { 'application/json': { schema: resolver(WebhookSchema) } },
  required: true,
}
export const WritableASNRequestBody = {
  content: { 'application/json': { schema: resolver(WritableASNSchema) } },
  required: true,
}
export const WritableAggregateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableAggregateSchema) } },
  required: true,
}
export const WritableAvailableIPRequestBody = {
  content: { 'application/json': { schema: resolver(WritableAvailableIPSchema) } },
  required: true,
}
export const WritableCableRequestBody = {
  content: { 'application/json': { schema: resolver(WritableCableSchema) } },
  required: true,
}
export const WritableCircuitRequestBody = {
  content: { 'application/json': { schema: resolver(WritableCircuitSchema) } },
  required: true,
}
export const WritableCircuitTerminationRequestBody = {
  content: { 'application/json': { schema: resolver(WritableCircuitTerminationSchema) } },
  required: true,
}
export const WritableClusterRequestBody = {
  content: { 'application/json': { schema: resolver(WritableClusterSchema) } },
  required: true,
}
export const WritableConfigContextRequestBody = {
  content: { 'application/json': { schema: resolver(WritableConfigContextSchema) } },
  required: true,
}
export const WritableConsolePortRequestBody = {
  content: { 'application/json': { schema: resolver(WritableConsolePortSchema) } },
  required: true,
}
export const WritableConsolePortTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableConsolePortTemplateSchema) } },
  required: true,
}
export const WritableConsoleServerPortRequestBody = {
  content: { 'application/json': { schema: resolver(WritableConsoleServerPortSchema) } },
  required: true,
}
export const WritableConsoleServerPortTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableConsoleServerPortTemplateSchema) } },
  required: true,
}
export const WritableContactRequestBody = {
  content: { 'application/json': { schema: resolver(WritableContactSchema) } },
  required: true,
}
export const WritableContactAssignmentRequestBody = {
  content: { 'application/json': { schema: resolver(WritableContactAssignmentSchema) } },
  required: true,
}
export const WritableContactGroupRequestBody = {
  content: { 'application/json': { schema: resolver(WritableContactGroupSchema) } },
  required: true,
}
export const WritableCustomFieldRequestBody = {
  content: { 'application/json': { schema: resolver(WritableCustomFieldSchema) } },
  required: true,
}
export const WritableDeviceBayRequestBody = {
  content: { 'application/json': { schema: resolver(WritableDeviceBaySchema) } },
  required: true,
}
export const WritableDeviceBayTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableDeviceBayTemplateSchema) } },
  required: true,
}
export const WritableDeviceTypeRequestBody = {
  content: { 'application/json': { schema: resolver(WritableDeviceTypeSchema) } },
  required: true,
}
export const WritableDeviceWithConfigContextRequestBody = {
  content: { 'application/json': { schema: resolver(WritableDeviceWithConfigContextSchema) } },
  required: true,
}
export const WritableFHRPGroupAssignmentRequestBody = {
  content: { 'application/json': { schema: resolver(WritableFHRPGroupAssignmentSchema) } },
  required: true,
}
export const WritableFrontPortRequestBody = {
  content: { 'application/json': { schema: resolver(WritableFrontPortSchema) } },
  required: true,
}
export const WritableFrontPortTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableFrontPortTemplateSchema) } },
  required: true,
}
export const WritableIPAddressRequestBody = {
  content: { 'application/json': { schema: resolver(WritableIPAddressSchema) } },
  required: true,
}
export const WritableIPRangeRequestBody = {
  content: { 'application/json': { schema: resolver(WritableIPRangeSchema) } },
  required: true,
}
export const WritableInterfaceRequestBody = {
  content: { 'application/json': { schema: resolver(WritableInterfaceSchema) } },
  required: true,
}
export const WritableInterfaceTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableInterfaceTemplateSchema) } },
  required: true,
}
export const WritableInventoryItemRequestBody = {
  content: { 'application/json': { schema: resolver(WritableInventoryItemSchema) } },
  required: true,
}
export const WritableInventoryItemTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableInventoryItemTemplateSchema) } },
  required: true,
}
export const WritableJournalEntryRequestBody = {
  content: { 'application/json': { schema: resolver(WritableJournalEntrySchema) } },
  required: true,
}
export const WritableL2VPNRequestBody = {
  content: { 'application/json': { schema: resolver(WritableL2VPNSchema) } },
  required: true,
}
export const WritableL2VPNTerminationRequestBody = {
  content: { 'application/json': { schema: resolver(WritableL2VPNTerminationSchema) } },
  required: true,
}
export const WritableLocationRequestBody = {
  content: { 'application/json': { schema: resolver(WritableLocationSchema) } },
  required: true,
}
export const WritableModuleRequestBody = {
  content: { 'application/json': { schema: resolver(WritableModuleSchema) } },
  required: true,
}
export const WritableModuleBayRequestBody = {
  content: { 'application/json': { schema: resolver(WritableModuleBaySchema) } },
  required: true,
}
export const WritableModuleBayTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableModuleBayTemplateSchema) } },
  required: true,
}
export const WritableModuleTypeRequestBody = {
  content: { 'application/json': { schema: resolver(WritableModuleTypeSchema) } },
  required: true,
}
export const WritableObjectPermissionRequestBody = {
  content: { 'application/json': { schema: resolver(WritableObjectPermissionSchema) } },
  required: true,
}
export const WritablePlatformRequestBody = {
  content: { 'application/json': { schema: resolver(WritablePlatformSchema) } },
  required: true,
}
export const WritablePowerFeedRequestBody = {
  content: { 'application/json': { schema: resolver(WritablePowerFeedSchema) } },
  required: true,
}
export const WritablePowerOutletRequestBody = {
  content: { 'application/json': { schema: resolver(WritablePowerOutletSchema) } },
  required: true,
}
export const WritablePowerOutletTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritablePowerOutletTemplateSchema) } },
  required: true,
}
export const WritablePowerPanelRequestBody = {
  content: { 'application/json': { schema: resolver(WritablePowerPanelSchema) } },
  required: true,
}
export const WritablePowerPortRequestBody = {
  content: { 'application/json': { schema: resolver(WritablePowerPortSchema) } },
  required: true,
}
export const WritablePowerPortTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritablePowerPortTemplateSchema) } },
  required: true,
}
export const WritablePrefixRequestBody = {
  content: { 'application/json': { schema: resolver(WritablePrefixSchema) } },
  required: true,
}
export const WritableProviderRequestBody = {
  content: { 'application/json': { schema: resolver(WritableProviderSchema) } },
  required: true,
}
export const WritableProviderNetworkRequestBody = {
  content: { 'application/json': { schema: resolver(WritableProviderNetworkSchema) } },
  required: true,
}
export const WritableRackRequestBody = {
  content: { 'application/json': { schema: resolver(WritableRackSchema) } },
  required: true,
}
export const WritableRackReservationRequestBody = {
  content: { 'application/json': { schema: resolver(WritableRackReservationSchema) } },
  required: true,
}
export const WritableRearPortRequestBody = {
  content: { 'application/json': { schema: resolver(WritableRearPortSchema) } },
  required: true,
}
export const WritableRearPortTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableRearPortTemplateSchema) } },
  required: true,
}
export const WritableRegionRequestBody = {
  content: { 'application/json': { schema: resolver(WritableRegionSchema) } },
  required: true,
}
export const WritableRouteTargetRequestBody = {
  content: { 'application/json': { schema: resolver(WritableRouteTargetSchema) } },
  required: true,
}
export const WritableServiceRequestBody = {
  content: { 'application/json': { schema: resolver(WritableServiceSchema) } },
  required: true,
}
export const WritableServiceTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableServiceTemplateSchema) } },
  required: true,
}
export const WritableSiteRequestBody = {
  content: { 'application/json': { schema: resolver(WritableSiteSchema) } },
  required: true,
}
export const WritableSiteGroupRequestBody = {
  content: { 'application/json': { schema: resolver(WritableSiteGroupSchema) } },
  required: true,
}
export const WritableTenantRequestBody = {
  content: { 'application/json': { schema: resolver(WritableTenantSchema) } },
  required: true,
}
export const WritableTenantGroupRequestBody = {
  content: { 'application/json': { schema: resolver(WritableTenantGroupSchema) } },
  required: true,
}
export const WritableTokenRequestBody = {
  content: { 'application/json': { schema: resolver(WritableTokenSchema) } },
  required: true,
}
export const WritableUserRequestBody = {
  content: { 'application/json': { schema: resolver(WritableUserSchema) } },
  required: true,
}
export const WritableVLANRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVLANSchema) } },
  required: true,
}
export const WritableVMInterfaceRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVMInterfaceSchema) } },
  required: true,
}
export const WritableVRFRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVRFSchema) } },
  required: true,
}
export const WritableVirtualChassisRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVirtualChassisSchema) } },
  required: true,
}
export const WritableVirtualDeviceContextRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVirtualDeviceContextSchema) } },
  required: true,
}
export const WritableVirtualMachineWithConfigContextRequestBody = {
  content: {
    'application/json': { schema: resolver(WritableVirtualMachineWithConfigContextSchema) },
  },
  required: true,
}
export const WritableWirelessLANRequestBody = {
  content: { 'application/json': { schema: resolver(WritableWirelessLANSchema) } },
  required: true,
}
export const WritableWirelessLANGroupRequestBody = {
  content: { 'application/json': { schema: resolver(WritableWirelessLANGroupSchema) } },
  required: true,
}
export const WritableWirelessLinkRequestBody = {
  content: { 'application/json': { schema: resolver(WritableWirelessLinkSchema) } },
  required: true,
}
