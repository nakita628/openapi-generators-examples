import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NestedRIRSchema = type({
  'aggregate_count?': 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedRIR' })

export type NestedRIR = typeof NestedRIRSchema.infer

export const AggregateSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'date_added?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'family?': type({ label: "'IPv4' | 'IPv6'", value: '4 | 6' }),
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  prefix: 'string',
  rir: NestedRIRSchema,
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'Aggregate' })

export type Aggregate = typeof AggregateSchema.infer

export const NestedVRFSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'prefix_count?': 'number.integer',
  'rd?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
    ),
  )
    .or('null')
    .describe('Unique route distinguisher (as defined in RFC 4364)'),
  'url?': 'string.url',
}).configure({ ref: 'NestedVRF' })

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

export const CableSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'id?': 'number.integer',
  'label?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'length?': 'number.integer >= 0 & number.integer <= 32767 | null',
  'length_unit?': type({
    label: "'Meters' | 'Centimeters' | 'Feet' | 'Inches'",
    value: "'m' | 'cm' | 'ft' | 'in'",
  }),
  'status?': type({
    label: "'Connected' | 'Planned' | 'Decommissioning'",
    value: "'connected' | 'planned' | 'decommissioning'",
  }),
  'termination_a?': type({ '[string]': 'string' }),
  termination_a_id: 'number.integer >= 0 & number.integer <= 2147483647',
  termination_a_type: 'string',
  'termination_b?': type({ '[string]': 'string' }),
  termination_b_id: 'number.integer >= 0 & number.integer <= 2147483647',
  termination_b_type: 'string',
  'type?': type.enumerated(
    'cat3',
    'cat5',
    'cat5e',
    'cat6',
    'cat6a',
    'cat7',
    'dac-active',
    'dac-passive',
    'mrj21-trunk',
    'coaxial',
    'mmf',
    'mmf-om1',
    'mmf-om2',
    'mmf-om3',
    'mmf-om4',
    'smf',
    'smf-os1',
    'smf-os2',
    'aoc',
    'power',
  ),
}).configure({ ref: 'Cable' })

export type Cable = typeof CableSchema.infer

export const NestedProviderSchema = type({
  'circuit_count?': 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedProvider' })

export type NestedProvider = typeof NestedProviderSchema.infer

export const NestedTenantSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedTenant' })

export type NestedTenant = typeof NestedTenantSchema.infer

export const NestedDeviceSchema = type({
  'display_name?': 'string',
  'id?': 'number.integer',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  ).or('null'),
  'url?': 'string.url',
}).configure({ ref: 'NestedDevice' })

export type NestedDevice = typeof NestedDeviceSchema.infer

export const NestedInterfaceSchema = type({
  'cable?': 'number.integer | null',
  'connection_status?': type({
    label: "'Not Connected' | 'Connected'",
    value: 'false | true | null',
  }),
  'device?': NestedDeviceSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedInterface' })

export type NestedInterface = typeof NestedInterfaceSchema.infer

export const NestedSiteSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedSite' })

export type NestedSite = typeof NestedSiteSchema.infer

export const CircuitCircuitTerminationSchema = type({
  connected_endpoint: NestedInterfaceSchema,
  'id?': 'number.integer',
  port_speed: 'number.integer >= 0 & number.integer <= 2147483647',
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
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedCircuitType' })

export type NestedCircuitType = typeof NestedCircuitTypeSchema.infer

export const CircuitSchema = type({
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
  'id?': 'number.integer',
  'install_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  provider: NestedProviderSchema,
  'status?': type({
    label:
      "'Planned' | 'Provisioning' | 'Active' | 'Offline' | 'Deprovisioning' | 'Decommissioned'",
    value:
      "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
  }),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
  'termination_a?': CircuitCircuitTerminationSchema,
  'termination_z?': CircuitCircuitTerminationSchema,
  type: NestedCircuitTypeSchema,
}).configure({ ref: 'Circuit' })

export type Circuit = typeof CircuitSchema.infer

export const NestedCableSchema = type({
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
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'id?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'NestedCircuit' })

export type NestedCircuit = typeof NestedCircuitSchema.infer

export const CircuitTerminationSchema = type({
  'cable?': NestedCableSchema,
  circuit: NestedCircuitSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': type({
    label: "'Not Connected' | 'Connected'",
    value: 'false | true | null',
  }),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  port_speed: 'number.integer >= 0 & number.integer <= 2147483647',
  'pp_info?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  site: NestedSiteSchema,
  term_side: "'A' | 'Z'",
  'upstream_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'Upstream speed, if different from port speed',
  ),
  'xconnect_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
}).configure({ ref: 'CircuitTermination' })

export type CircuitTermination = typeof CircuitTerminationSchema.infer

export const CircuitTypeSchema = type({
  'circuit_count?': 'number.integer',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'CircuitType' })

export type CircuitType = typeof CircuitTypeSchema.infer

export const NestedClusterGroupSchema = type({
  'cluster_count?': 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedClusterGroup' })

export type NestedClusterGroup = typeof NestedClusterGroupSchema.infer

export const NestedClusterTypeSchema = type({
  'cluster_count?': 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedClusterType' })

export type NestedClusterType = typeof NestedClusterTypeSchema.infer

export const ClusterSchema = type({
  'comments?': 'string',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'device_count?': 'number.integer',
  'group?': NestedClusterGroupSchema,
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'site?': NestedSiteSchema,
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
  type: NestedClusterTypeSchema,
  'virtualmachine_count?': 'number.integer',
}).configure({ ref: 'Cluster' })

export type Cluster = typeof ClusterSchema.infer

export const ClusterGroupSchema = type({
  'cluster_count?': 'number.integer',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'ClusterGroup' })

export type ClusterGroup = typeof ClusterGroupSchema.infer

export const ClusterTypeSchema = type({
  'cluster_count?': 'number.integer',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'ClusterType' })

export type ClusterType = typeof ClusterTypeSchema.infer

export const NestedClusterSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
}).configure({ ref: 'NestedCluster' })

export type NestedCluster = typeof NestedClusterSchema.infer

export const NestedPlatformSchema = type({
  'device_count?': 'number.integer',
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
}).configure({ ref: 'NestedPlatform' })

export type NestedPlatform = typeof NestedPlatformSchema.infer

export const NestedRegionSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedRegion' })

export type NestedRegion = typeof NestedRegionSchema.infer

export const NestedDeviceRoleSchema = type({
  'device_count?': 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
}).configure({ ref: 'NestedDeviceRole' })

export type NestedDeviceRole = typeof NestedDeviceRoleSchema.infer

export const NestedTenantGroupSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tenant_count?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'NestedTenantGroup' })

export type NestedTenantGroup = typeof NestedTenantGroupSchema.infer

export const ConfigContextSchema = type({
  'cluster_groups?': type(NestedClusterGroupSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'clusters?': type(NestedClusterSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  data: 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  'is_active?': 'boolean',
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
  'sites?': type(NestedSiteSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tags?': type(type('string').and(/^[-a-zA-Z0-9_]+$/))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tenant_groups?': type(NestedTenantGroupSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tenants?': type(NestedTenantSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'weight?': 'number.integer >= 0 & number.integer <= 32767',
}).configure({ ref: 'ConfigContext' })

export type ConfigContext = typeof ConfigContextSchema.infer

export const ConsolePortSchema = type({
  'cable?': NestedCableSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': type({
    label: "'Not Connected' | 'Connected'",
    value: 'false | true | null',
  }),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': type({
    label:
      "'DE-9' | 'DB-25' | 'RJ-11' | 'RJ-12' | 'RJ-45' | 'USB Type A' | 'USB Type B' | 'USB Type C' | 'USB Mini A' | 'USB Mini B' | 'USB Micro A' | 'USB Micro B' | 'Other'",
    value:
      "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
  }),
}).configure({ ref: 'ConsolePort' })

export type ConsolePort = typeof ConsolePortSchema.infer

export const NestedManufacturerSchema = type({
  'devicetype_count?': 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedManufacturer' })

export type NestedManufacturer = typeof NestedManufacturerSchema.infer

export const NestedDeviceTypeSchema = type({
  'device_count?': 'number.integer',
  'display_name?': 'string',
  'id?': 'number.integer',
  'manufacturer?': NestedManufacturerSchema,
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedDeviceType' })

export type NestedDeviceType = typeof NestedDeviceTypeSchema.infer

export const ConsolePortTemplateSchema = type({
  device_type: NestedDeviceTypeSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'type?': type({
    label:
      "'DE-9' | 'DB-25' | 'RJ-11' | 'RJ-12' | 'RJ-45' | 'USB Type A' | 'USB Type B' | 'USB Type C' | 'USB Mini A' | 'USB Mini B' | 'USB Micro A' | 'USB Micro B' | 'Other'",
    value:
      "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
  }),
}).configure({ ref: 'ConsolePortTemplate' })

export type ConsolePortTemplate = typeof ConsolePortTemplateSchema.infer

export const ConsoleServerPortSchema = type({
  'cable?': NestedCableSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': type({
    label: "'Not Connected' | 'Connected'",
    value: 'false | true | null',
  }),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': type({
    label:
      "'DE-9' | 'DB-25' | 'RJ-11' | 'RJ-12' | 'RJ-45' | 'USB Type A' | 'USB Type B' | 'USB Type C' | 'USB Mini A' | 'USB Mini B' | 'USB Micro A' | 'USB Micro B' | 'Other'",
    value:
      "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
  }),
}).configure({ ref: 'ConsoleServerPort' })

export type ConsoleServerPort = typeof ConsoleServerPortSchema.infer

export const ConsoleServerPortTemplateSchema = type({
  device_type: NestedDeviceTypeSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'type?': type({
    label:
      "'DE-9' | 'DB-25' | 'RJ-11' | 'RJ-12' | 'RJ-45' | 'USB Type A' | 'USB Type B' | 'USB Type C' | 'USB Mini A' | 'USB Mini B' | 'USB Micro A' | 'USB Micro B' | 'Other'",
    value:
      "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
  }),
}).configure({ ref: 'ConsoleServerPortTemplate' })

export type ConsoleServerPortTemplate = typeof ConsoleServerPortTemplateSchema.infer

export const NestedIPAddressSchema = type({
  address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'family?': 'string',
  'id?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'NestedIPAddress' })

export type NestedIPAddress = typeof NestedIPAddressSchema.infer

export const NestedRackSchema = type({
  'device_count?': 'number.integer',
  'display_name?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedRack' })

export type NestedRack = typeof NestedRackSchema.infer

export const NestedVirtualChassisSchema = type({
  'id?': 'number.integer',
  master: NestedDeviceSchema,
  'member_count?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'NestedVirtualChassis' })

export type NestedVirtualChassis = typeof NestedVirtualChassisSchema.infer

export const DeviceSchema = type({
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
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  'display_name?': 'string',
  'face?': type({ label: "'Front' | 'Rear'", value: "'front' | 'rear'" }),
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'local_context_data?': 'string | null',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  ).or('null'),
  'parent_device?': NestedDeviceSchema,
  'platform?': NestedPlatformSchema,
  'position?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'The lowest-numbered unit occupied by the device',
  ),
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
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
  'vc_position?': 'number.integer >= 0 & number.integer <= 255 | null',
  'vc_priority?': 'number.integer >= 0 & number.integer <= 255 | null',
  'virtual_chassis?': NestedVirtualChassisSchema,
}).configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const DeviceBaySchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'id?': 'number.integer',
  'installed_device?': NestedDeviceSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'DeviceBay' })

export type DeviceBay = typeof DeviceBaySchema.infer

export const DeviceBayTemplateSchema = type({
  device_type: NestedDeviceTypeSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'DeviceBayTemplate' })

export type DeviceBayTemplate = typeof DeviceBayTemplateSchema.infer

export const NestedVLANSchema = type({
  'display_name?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
  vid: 'number.integer >= 1 & number.integer <= 4094',
}).configure({ ref: 'NestedVLAN' })

export type NestedVLAN = typeof NestedVLANSchema.infer

export const DeviceInterfaceSchema = type({
  'cable?': NestedCableSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': type({
    label: "'Not Connected' | 'Connected'",
    value: 'false | true | null',
  }),
  'count_ipaddresses?': 'number.integer',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'enabled?': 'boolean',
  'id?': 'number.integer',
  'lag?': NestedInterfaceSchema,
  'mac_address?': 'string | null',
  'mgmt_only?': type('boolean').describe('This interface is used only for out-of-band management'),
  'mode?': type({
    label: "'Access' | 'Tagged' | 'Tagged (All)'",
    value: "'access' | 'tagged' | 'tagged-all'",
  }),
  'mtu?': 'number.integer >= 1 & number.integer <= 65536 | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'tagged_vlans?': type(NestedVLANSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  type: type({
    label: type.enumerated(
      'Virtual',
      'Link Aggregation Group (LAG)',
      '100BASE-TX (10/100ME)',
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
      'IEEE 802.11a',
      'IEEE 802.11b/g',
      'IEEE 802.11n',
      'IEEE 802.11ac',
      'IEEE 802.11ad',
      'IEEE 802.11ax',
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
      'Cisco StackWise',
      'Cisco StackWise Plus',
      'Cisco FlexStack',
      'Cisco FlexStack Plus',
      'Juniper VCP',
      'Extreme SummitStack',
      'Extreme SummitStack-128',
      'Extreme SummitStack-256',
      'Extreme SummitStack-512',
      'Other',
    ),
    value: type.enumerated(
      'virtual',
      'lag',
      '100base-tx',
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
      'ieee802.11a',
      'ieee802.11g',
      'ieee802.11n',
      'ieee802.11ac',
      'ieee802.11ad',
      'ieee802.11ax',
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
      '128gfc-sfp28',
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
      'cisco-stackwise',
      'cisco-stackwise-plus',
      'cisco-flexstack',
      'cisco-flexstack-plus',
      'juniper-vcp',
      'extreme-summitstack',
      'extreme-summitstack-128',
      'extreme-summitstack-256',
      'extreme-summitstack-512',
      'other',
    ),
  }),
  'untagged_vlan?': NestedVLANSchema,
}).configure({ ref: 'DeviceInterface' })

export type DeviceInterface = typeof DeviceInterfaceSchema.infer

export const DeviceNAPALMSchema = type({ method: type({ '[string]': 'string' }) }).configure({
  ref: 'DeviceNAPALM',
})

export type DeviceNAPALM = typeof DeviceNAPALMSchema.infer

export const DeviceRoleSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_count?': 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'virtualmachine_count?': 'number.integer',
  'vm_role?': type('boolean').describe('Virtual machines may be assigned to this role'),
}).configure({ ref: 'DeviceRole' })

export type DeviceRole = typeof DeviceRoleSchema.infer

export const DeviceTypeSchema = type({
  'comments?': 'string',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'device_count?': 'number.integer',
  'display_name?': 'string',
  'front_image?': 'string.url',
  'id?': 'number.integer',
  'is_full_depth?': type('boolean').describe('Device consumes both front and rear rack faces'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  manufacturer: NestedManufacturerSchema,
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'part_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Discrete part number (optional)'),
  'rear_image?': 'string.url',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'subdevice_role?': type({ label: "'Parent' | 'Child'", value: "'parent' | 'child'" }),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'u_height?': 'number.integer >= 0 & number.integer <= 32767',
}).configure({ ref: 'DeviceType' })

export type DeviceType = typeof DeviceTypeSchema.infer

export const DeviceWithConfigContextSchema = type({
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this device'),
  'cluster?': NestedClusterSchema,
  'comments?': 'string',
  'config_context?': type({ '[string]': 'string' }),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  'display_name?': 'string',
  'face?': type({ label: "'Front' | 'Rear'", value: "'front' | 'rear'" }),
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'local_context_data?': 'string | null',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  ).or('null'),
  'parent_device?': NestedDeviceSchema,
  'platform?': NestedPlatformSchema,
  'position?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'The lowest-numbered unit occupied by the device',
  ),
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
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
  'vc_position?': 'number.integer >= 0 & number.integer <= 255 | null',
  'vc_priority?': 'number.integer >= 0 & number.integer <= 255 | null',
  'virtual_chassis?': NestedVirtualChassisSchema,
}).configure({ ref: 'DeviceWithConfigContext' })

export type DeviceWithConfigContext = typeof DeviceWithConfigContextSchema.infer

export const ExportTemplateSchema = type({
  content_type: 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'file_extension?': type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('Extension to append to the rendered filename'),
  'id?': 'number.integer',
  'mime_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Defaults to <code>text/plain</code>'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  template_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    ),
  'template_language?': type({ label: "'Django' | 'Jinja2'", value: "'django' | 'jinja2'" }),
}).configure({ ref: 'ExportTemplate' })

export type ExportTemplate = typeof ExportTemplateSchema.infer

export const FrontPortRearPortSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
}).configure({ ref: 'FrontPortRearPort' })

export type FrontPortRearPort = typeof FrontPortRearPortSchema.infer

export const FrontPortSchema = type({
  'cable?': NestedCableSchema,
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  rear_port: FrontPortRearPortSchema,
  'rear_port_position?': 'number.integer >= 1 & number.integer <= 64',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  type: type({
    label:
      "'8P8C' | '110 Punch' | 'BNC' | 'MRJ21' | 'FC' | 'LC' | 'LC/APC' | 'LSH' | 'LSH/APC' | 'MPO' | 'MTRJ' | 'SC' | 'SC/APC' | 'ST'",
    value:
      "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
  }),
}).configure({ ref: 'FrontPort' })

export type FrontPort = typeof FrontPortSchema.infer

export const NestedRearPortTemplateSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedRearPortTemplate' })

export type NestedRearPortTemplate = typeof NestedRearPortTemplateSchema.infer

export const FrontPortTemplateSchema = type({
  device_type: NestedDeviceTypeSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  rear_port: NestedRearPortTemplateSchema,
  'rear_port_position?': 'number.integer >= 1 & number.integer <= 64',
  type: type({
    label:
      "'8P8C' | '110 Punch' | 'BNC' | 'MRJ21' | 'FC' | 'LC' | 'LC/APC' | 'LSH' | 'LSH/APC' | 'MPO' | 'MTRJ' | 'SC' | 'SC/APC' | 'ST'",
    value:
      "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
  }),
}).configure({ ref: 'FrontPortTemplate' })

export type FrontPortTemplate = typeof FrontPortTemplateSchema.infer

export const GraphSchema = type({
  'id?': 'number.integer',
  'link?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  source: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  'template_language?': "'django' | 'jinja2'",
  type: 'string',
  'weight?': 'number.integer >= 0 & number.integer <= 32767',
}).configure({ ref: 'Graph' })

export type Graph = typeof GraphSchema.infer

export const NestedVirtualMachineSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedVirtualMachine' })

export type NestedVirtualMachine = typeof NestedVirtualMachineSchema.infer

export const IPAddressInterfaceSchema = type({
  'device?': NestedDeviceSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string',
  'virtual_machine?': NestedVirtualMachineSchema,
}).configure({ ref: 'IPAddressInterface' })

export type IPAddressInterface = typeof IPAddressInterfaceSchema.infer

export const IPAddressSchema = type({
  address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'dns_name?': type('string')
    .and(/^[0-9A-Za-z._-]+$/)
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Hostname or FQDN (not case-sensitive)'),
  'family?': type({ label: "'IPv4' | 'IPv6'", value: '4 | 6' }),
  'id?': 'number.integer',
  'interface?': IPAddressInterfaceSchema,
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'nat_inside?': NestedIPAddressSchema,
  'nat_outside?': NestedIPAddressSchema,
  'role?': type({
    label: "'Loopback' | 'Secondary' | 'Anycast' | 'VIP' | 'VRRP' | 'HSRP' | 'GLBP' | 'CARP'",
    value: "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
  }),
  'status?': type({
    label: "'Active' | 'Reserved' | 'Deprecated' | 'DHCP'",
    value: "'active' | 'reserved' | 'deprecated' | 'dhcp'",
  }),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
  'vrf?': NestedVRFSchema,
}).configure({ ref: 'IPAddress' })

export type IPAddress = typeof IPAddressSchema.infer

export const ImageAttachmentSchema = type({
  content_type: 'string',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer',
  'image?': 'string.url',
  image_height: 'number.integer >= 0 & number.integer <= 32767',
  image_width: 'number.integer >= 0 & number.integer <= 32767',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  object_id: 'number.integer >= 0 & number.integer <= 2147483647',
  'parent?': type({ '[string]': 'string' }),
}).configure({ ref: 'ImageAttachment' })

export type ImageAttachment = typeof ImageAttachmentSchema.infer

export const InterfaceConnectionSchema = type({
  'connection_status?': type({
    label: "'Not Connected' | 'Connected'",
    value: 'false | true | null',
  }),
  'interface_a?': NestedInterfaceSchema,
  interface_b: NestedInterfaceSchema,
}).configure({ ref: 'InterfaceConnection' })

export type InterfaceConnection = typeof InterfaceConnectionSchema.infer

export const InterfaceTemplateSchema = type({
  device_type: NestedDeviceTypeSchema,
  'id?': 'number.integer',
  'mgmt_only?': 'boolean',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  type: type({
    label: type.enumerated(
      'Virtual',
      'Link Aggregation Group (LAG)',
      '100BASE-TX (10/100ME)',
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
      'IEEE 802.11a',
      'IEEE 802.11b/g',
      'IEEE 802.11n',
      'IEEE 802.11ac',
      'IEEE 802.11ad',
      'IEEE 802.11ax',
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
      'Cisco StackWise',
      'Cisco StackWise Plus',
      'Cisco FlexStack',
      'Cisco FlexStack Plus',
      'Juniper VCP',
      'Extreme SummitStack',
      'Extreme SummitStack-128',
      'Extreme SummitStack-256',
      'Extreme SummitStack-512',
      'Other',
    ),
    value: type.enumerated(
      'virtual',
      'lag',
      '100base-tx',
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
      'ieee802.11a',
      'ieee802.11g',
      'ieee802.11n',
      'ieee802.11ac',
      'ieee802.11ad',
      'ieee802.11ax',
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
      '128gfc-sfp28',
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
      'cisco-stackwise',
      'cisco-stackwise-plus',
      'cisco-flexstack',
      'cisco-flexstack-plus',
      'juniper-vcp',
      'extreme-summitstack',
      'extreme-summitstack-128',
      'extreme-summitstack-256',
      'extreme-summitstack-512',
      'other',
    ),
  }),
}).configure({ ref: 'InterfaceTemplate' })

export type InterfaceTemplate = typeof InterfaceTemplateSchema.infer

export const InventoryItemSchema = type({
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this item'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'discovered?': type('boolean').describe('This item was automatically discovered'),
  'id?': 'number.integer',
  'manufacturer?': NestedManufacturerSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'parent?': 'number.integer | null',
  'part_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Manufacturer-assigned part identifier'),
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'InventoryItem' })

export type InventoryItem = typeof InventoryItemSchema.infer

export const ManufacturerSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'devicetype_count?': 'number.integer',
  'id?': 'number.integer',
  'inventoryitem_count?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'platform_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'Manufacturer' })

export type Manufacturer = typeof ManufacturerSchema.infer

export const NestedPowerPanelSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'powerfeed_count?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'NestedPowerPanel' })

export type NestedPowerPanel = typeof NestedPowerPanelSchema.infer

export const NestedPowerPortSchema = type({
  'cable?': 'number.integer | null',
  'connection_status?': type({
    label: "'Not Connected' | 'Connected'",
    value: 'false | true | null',
  }),
  'device?': NestedDeviceSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedPowerPort' })

export type NestedPowerPort = typeof NestedPowerPortSchema.infer

export const NestedPowerPortTemplateSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedPowerPortTemplate' })

export type NestedPowerPortTemplate = typeof NestedPowerPortTemplateSchema.infer

export const NestedRackGroupSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'rack_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedRackGroup' })

export type NestedRackGroup = typeof NestedRackGroupSchema.infer

export const NestedRackRoleSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'rack_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedRackRole' })

export type NestedRackRole = typeof NestedRackRoleSchema.infer

export const NestedRoleSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'prefix_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
  'vlan_count?': 'number.integer',
}).configure({ ref: 'NestedRole' })

export type NestedRole = typeof NestedRoleSchema.infer

export const NestedSecretRoleSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'secret_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
}).configure({ ref: 'NestedSecretRole' })

export type NestedSecretRole = typeof NestedSecretRoleSchema.infer

export const NestedUserSchema = type({
  'id?': 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
}).configure({ ref: 'NestedUser' })

export type NestedUser = typeof NestedUserSchema.infer

export const NestedVLANGroupSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
  'vlan_count?': 'number.integer',
}).configure({ ref: 'NestedVLANGroup' })

export type NestedVLANGroup = typeof NestedVLANGroupSchema.infer

export const ObjectChangeSchema = type({
  'action?': type({
    label: "'Created' | 'Updated' | 'Deleted'",
    value: "'create' | 'update' | 'delete'",
  }),
  'changed_object?': type({ '[string]': 'string' }).describe(
    '\nSerialize a nested representation of the changed object.\n',
  ),
  changed_object_id: 'number.integer >= 0 & number.integer <= 2147483647',
  'changed_object_type?': 'string',
  'id?': 'number.integer',
  'object_data?': 'string',
  'request_id?': 'string.uuid',
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': NestedUserSchema,
  'user_name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'ObjectChange' })

export type ObjectChange = typeof ObjectChangeSchema.infer

export const PlatformSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_count?': 'number.integer',
  'id?': 'number.integer',
  'manufacturer?': NestedManufacturerSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'napalm_args?': type('string | null').describe(
    'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
  ),
  'napalm_driver?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the NAPALM driver to use when interacting with devices'),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'virtualmachine_count?': 'number.integer',
}).configure({ ref: 'Platform' })

export type Platform = typeof PlatformSchema.infer

export const PowerFeedSchema = type({
  'amperage?': 'number.integer >= 1 & number.integer <= 32767',
  'comments?': 'string',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum permissible draw (percentage)',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': type({ label: "'Primary' | 'Redundant'", value: "'primary' | 'redundant'" }),
  'voltage?': 'number.integer >= -32768 & number.integer <= 32767',
}).configure({ ref: 'PowerFeed' })

export type PowerFeed = typeof PowerFeedSchema.infer

export const PowerOutletSchema = type({
  'cable?': NestedCableSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': type({
    label: "'Not Connected' | 'Connected'",
    value: 'false | true | null',
  }),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'feed_leg?': type({ label: "'A' | 'B' | 'C'", value: "'A' | 'B' | 'C'" }),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'power_port?': NestedPowerPortSchema,
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': type({
    label: type.enumerated(
      'C5',
      'C7',
      'C13',
      'C15',
      'C19',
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
      'NEMA L21-20R',
      'NEMA L21-30R',
      'CS6360C',
      'CS6364C',
      'CS8164C',
      'CS8264C',
      'CS8364C',
      'CS8464C',
      'ITA Type E (CEE7/5)',
      'ITA Type F (CEE7/3)',
      'ITA Type G (BS 1363)',
      'ITA Type H',
      'ITA Type I',
      'ITA Type J',
      'ITA Type K',
      'ITA Type L (CEI 23-50)',
      'ITA Type M (BS 546)',
      'ITA Type N',
      'ITA Type O',
      'HDOT Cx',
    ),
    value: type.enumerated(
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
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
      'nema-l21-20r',
      'nema-l21-30r',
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
      'hdot-cx',
    ),
  }),
}).configure({ ref: 'PowerOutlet' })

export type PowerOutlet = typeof PowerOutletSchema.infer

export const PowerOutletTemplateSchema = type({
  device_type: NestedDeviceTypeSchema,
  'feed_leg?': type({ label: "'A' | 'B' | 'C'", value: "'A' | 'B' | 'C'" }),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'power_port?': NestedPowerPortTemplateSchema,
  'type?': type({
    label: type.enumerated(
      'C5',
      'C7',
      'C13',
      'C15',
      'C19',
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
      'NEMA L21-20R',
      'NEMA L21-30R',
      'CS6360C',
      'CS6364C',
      'CS8164C',
      'CS8264C',
      'CS8364C',
      'CS8464C',
      'ITA Type E (CEE7/5)',
      'ITA Type F (CEE7/3)',
      'ITA Type G (BS 1363)',
      'ITA Type H',
      'ITA Type I',
      'ITA Type J',
      'ITA Type K',
      'ITA Type L (CEI 23-50)',
      'ITA Type M (BS 546)',
      'ITA Type N',
      'ITA Type O',
      'HDOT Cx',
    ),
    value: type.enumerated(
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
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
      'nema-l21-20r',
      'nema-l21-30r',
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
      'hdot-cx',
    ),
  }),
}).configure({ ref: 'PowerOutletTemplate' })

export type PowerOutletTemplate = typeof PowerOutletTemplateSchema.infer

export const PowerPanelSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'powerfeed_count?': 'number.integer',
  'rack_group?': NestedRackGroupSchema,
  site: NestedSiteSchema,
}).configure({ ref: 'PowerPanel' })

export type PowerPanel = typeof PowerPanelSchema.infer

export const PowerPortSchema = type({
  'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Allocated power draw (watts)',
  ),
  'cable?': NestedCableSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': type({
    label: "'Not Connected' | 'Connected'",
    value: 'false | true | null',
  }),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'id?': 'number.integer',
  'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Maximum power draw (watts)',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': type({
    label: type.enumerated(
      'C6',
      'C8',
      'C14',
      'C16',
      'C20',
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
      'NEMA L21-20P',
      'NEMA L21-30P',
      'CS6361C',
      'CS6365C',
      'CS8165C',
      'CS8265C',
      'CS8365C',
      'CS8465C',
      'ITA Type E (CEE 7/5)',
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
    ),
    value: type.enumerated(
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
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
      'nema-l21-20p',
      'nema-l21-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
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
    ),
  }),
}).configure({ ref: 'PowerPort' })

export type PowerPort = typeof PowerPortSchema.infer

export const PowerPortTemplateSchema = type({
  'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Allocated power draw (watts)',
  ),
  device_type: NestedDeviceTypeSchema,
  'id?': 'number.integer',
  'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Maximum power draw (watts)',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'type?': type({
    label: type.enumerated(
      'C6',
      'C8',
      'C14',
      'C16',
      'C20',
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
      'NEMA L21-20P',
      'NEMA L21-30P',
      'CS6361C',
      'CS6365C',
      'CS8165C',
      'CS8265C',
      'CS8365C',
      'CS8465C',
      'ITA Type E (CEE 7/5)',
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
    ),
    value: type.enumerated(
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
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
      'nema-l21-20p',
      'nema-l21-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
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
    ),
  }),
}).configure({ ref: 'PowerPortTemplate' })

export type PowerPortTemplate = typeof PowerPortTemplateSchema.infer

export const PrefixSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'family?': type({ label: "'IPv4' | 'IPv6'", value: '4 | 6' }),
  'id?': 'number.integer',
  'is_pool?': type('boolean').describe('All IP addresses within this prefix are considered usable'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  prefix: type('string').describe('IPv4 or IPv6 network with mask'),
  'role?': NestedRoleSchema,
  'site?': NestedSiteSchema,
  'status?': type({
    label: "'Container' | 'Active' | 'Reserved' | 'Deprecated'",
    value: "'container' | 'active' | 'reserved' | 'deprecated'",
  }),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
  'vlan?': NestedVLANSchema,
  'vrf?': NestedVRFSchema,
}).configure({ ref: 'Prefix' })

export type Prefix = typeof PrefixSchema.infer

export const ProviderSchema = type({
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
  'id?': 'number.integer',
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
}).configure({ ref: 'Provider' })

export type Provider = typeof ProviderSchema.infer

export const RIRSchema = type({
  'aggregate_count?': 'number.integer',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  'is_private?': type('boolean').describe('IP space managed by this RIR is considered private'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
  'device_count?': 'number.integer',
  'display_name?': 'string',
  'facility_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('Locally-assigned identifier'),
  'group?': NestedRackGroupSchema,
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
  'type?': type({
    label:
      "'2-post frame' | '4-post frame' | '4-post cabinet' | 'Wall-mounted frame' | 'Wall-mounted cabinet'",
    value: "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-cabinet'",
  }),
  'u_height?': type('number.integer >= 1 & number.integer <= 100').describe('Height in rack units'),
  'width?': type({
    label: "'10 inches' | '19 inches' | '21 inches' | '23 inches'",
    value: '10 | 19 | 21 | 23',
  }),
}).configure({ ref: 'Rack' })

export type Rack = typeof RackSchema.infer

export const RackGroupSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'parent?': NestedRackGroupSchema,
  'rack_count?': 'number.integer',
  site: NestedSiteSchema,
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'RackGroup' })

export type RackGroup = typeof RackGroupSchema.infer

export const RackReservationSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  'id?': 'number.integer',
  rack: NestedRackSchema,
  'tenant?': NestedTenantSchema,
  units: type('number.integer >= 0 & number.integer <= 32767').array(),
  user: NestedUserSchema,
}).configure({ ref: 'RackReservation' })

export type RackReservation = typeof RackReservationSchema.infer

export const RackRoleSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'rack_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'RackRole' })

export type RackRole = typeof RackRoleSchema.infer

export const RackUnitSchema = type({
  'device?': NestedDeviceSchema,
  'face?': type({ label: "'Front' | 'Rear'", value: "'front' | 'rear'" }),
  'id?': 'number.integer',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'RackUnit' })

export type RackUnit = typeof RackUnitSchema.infer

export const RearPortSchema = type({
  'cable?': NestedCableSchema,
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: NestedDeviceSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'positions?': 'number.integer >= 1 & number.integer <= 64',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  type: type({
    label:
      "'8P8C' | '110 Punch' | 'BNC' | 'MRJ21' | 'FC' | 'LC' | 'LC/APC' | 'LSH' | 'LSH/APC' | 'MPO' | 'MTRJ' | 'SC' | 'SC/APC' | 'ST'",
    value:
      "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
  }),
}).configure({ ref: 'RearPort' })

export type RearPort = typeof RearPortSchema.infer

export const RearPortTemplateSchema = type({
  device_type: NestedDeviceTypeSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'positions?': 'number.integer >= 1 & number.integer <= 64',
  type: type({
    label:
      "'8P8C' | '110 Punch' | 'BNC' | 'MRJ21' | 'FC' | 'LC' | 'LC/APC' | 'LSH' | 'LSH/APC' | 'MPO' | 'MTRJ' | 'SC' | 'SC/APC' | 'ST'",
    value:
      "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
  }),
}).configure({ ref: 'RearPortTemplate' })

export type RearPortTemplate = typeof RearPortTemplateSchema.infer

export const RegionSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'parent?': NestedRegionSchema,
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'Region' })

export type Region = typeof RegionSchema.infer

export const RoleSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'prefix_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'vlan_count?': 'number.integer',
  'weight?': 'number.integer >= 0 & number.integer <= 32767',
}).configure({ ref: 'Role' })

export type Role = typeof RoleSchema.infer

export const SecretSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  device: NestedDeviceSchema,
  'hash?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  plaintext: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  role: NestedSecretRoleSchema,
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'Secret' })

export type Secret = typeof SecretSchema.infer

export const SecretRoleSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'secret_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'SecretRole' })

export type SecretRole = typeof SecretRoleSchema.infer

export const ServiceSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device?': NestedDeviceSchema,
  'id?': 'number.integer',
  'ipaddresses?': type(NestedIPAddressSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  port: 'number.integer >= 1 & number.integer <= 65535',
  'protocol?': type({ label: "'TCP' | 'UDP'", value: "'tcp' | 'udp'" }),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'virtual_machine?': NestedVirtualMachineSchema,
}).configure({ ref: 'Service' })

export type Service = typeof ServiceSchema.infer

export const SiteSchema = type({
  'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
    '32-bit autonomous system number',
  ),
  'circuit_count?': 'number.integer',
  'comments?': 'string',
  'contact_email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'contact_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'contact_phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_count?': 'number.integer',
  'facility?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Local facility ID or description'),
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'latitude?': type('string | null').describe('GPS coordinate (latitude)'),
  'longitude?': type('string | null').describe('GPS coordinate (longitude)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'status?': type({
    label: "'Active' | 'Planned' | 'Retired'",
    value: "'active' | 'planned' | 'retired'",
  }),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
  'time_zone?': 'string',
  'virtualmachine_count?': 'number.integer',
  'vlan_count?': 'number.integer',
}).configure({ ref: 'Site' })

export type Site = typeof SiteSchema.infer

export const TagSchema = type({
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'tagged_items?': 'number.integer',
}).configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TenantSchema = type({
  'circuit_count?': 'number.integer',
  'cluster_count?': 'number.integer',
  'comments?': 'string',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_count?': 'number.integer',
  'group?': NestedTenantGroupSchema,
  'id?': 'number.integer',
  'ipaddress_count?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  'prefix_count?': 'number.integer',
  'rack_count?': 'number.integer',
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'virtualmachine_count?': 'number.integer',
  'vlan_count?': 'number.integer',
  'vrf_count?': 'number.integer',
}).configure({ ref: 'Tenant' })

export type Tenant = typeof TenantSchema.infer

export const TenantGroupSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'parent?': NestedTenantGroupSchema,
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tenant_count?': 'number.integer',
}).configure({ ref: 'TenantGroup' })

export type TenantGroup = typeof TenantGroupSchema.infer

export const VLANSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display_name?': 'string',
  'group?': NestedVLANGroupSchema,
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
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
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
  vid: 'number.integer >= 1 & number.integer <= 4094',
}).configure({ ref: 'VLAN' })

export type VLAN = typeof VLANSchema.infer

export const VLANGroupSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'site?': NestedSiteSchema,
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'vlan_count?': 'number.integer',
}).configure({ ref: 'VLANGroup' })

export type VLANGroup = typeof VLANGroupSchema.infer

export const VRFSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display_name?': 'string',
  'enforce_unique?': type('boolean').describe(
    'Prevent duplicate prefixes/IP addresses within this VRF',
  ),
  'id?': 'number.integer',
  'ipaddress_count?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'prefix_count?': 'number.integer',
  'rd?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
    ),
  )
    .or('null')
    .describe('Unique route distinguisher (as defined in RFC 4364)'),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
}).configure({ ref: 'VRF' })

export type VRF = typeof VRFSchema.infer

export const VirtualChassisSchema = type({
  'domain?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'id?': 'number.integer',
  master: NestedDeviceSchema,
  'member_count?': 'number.integer',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'VirtualChassis' })

export type VirtualChassis = typeof VirtualChassisSchema.infer

export const VirtualMachineInterfaceSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'enabled?': 'boolean',
  'id?': 'number.integer',
  'mac_address?': 'string | null',
  'mode?': type({
    label: "'Access' | 'Tagged' | 'Tagged (All)'",
    value: "'access' | 'tagged' | 'tagged-all'",
  }),
  'mtu?': 'number.integer >= 1 & number.integer <= 65536 | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'tagged_vlans?': type(NestedVLANSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': type({ label: "'Virtual'", value: "'virtual'" }),
  'untagged_vlan?': NestedVLANSchema,
  virtual_machine: NestedVirtualMachineSchema,
}).configure({ ref: 'VirtualMachineInterface' })

export type VirtualMachineInterface = typeof VirtualMachineInterfaceSchema.infer

export const VirtualMachineWithConfigContextSchema = type({
  cluster: NestedClusterSchema,
  'comments?': 'string',
  'config_context?': type({ '[string]': 'string' }),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'disk?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'local_context_data?': 'string | null',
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
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': NestedTenantSchema,
  'vcpus?': 'number.integer >= 0 & number.integer <= 32767 | null',
}).configure({ ref: 'VirtualMachineWithConfigContext' })

export type VirtualMachineWithConfigContext = typeof VirtualMachineWithConfigContextSchema.infer

export const WritableAggregateSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'date_added?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'family?': 'string',
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  prefix: 'string',
  rir: 'number.integer',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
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
  'color?': type('string')
    .and(/^[0-9a-f]{6}$/)
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
  'id?': 'number.integer',
  'label?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'length?': 'number.integer >= 0 & number.integer <= 32767 | null',
  'length_unit?': "'m' | 'cm' | 'ft' | 'in'",
  'status?': "'connected' | 'planned' | 'decommissioning'",
  'termination_a?': type({ '[string]': 'string' }),
  termination_a_id: 'number.integer >= 0 & number.integer <= 2147483647',
  termination_a_type: 'string',
  'termination_b?': type({ '[string]': 'string' }),
  termination_b_id: 'number.integer >= 0 & number.integer <= 2147483647',
  termination_b_type: 'string',
  'type?': type.enumerated(
    'cat3',
    'cat5',
    'cat5e',
    'cat6',
    'cat6a',
    'cat7',
    'dac-active',
    'dac-passive',
    'mrj21-trunk',
    'coaxial',
    'mmf',
    'mmf-om1',
    'mmf-om2',
    'mmf-om3',
    'mmf-om4',
    'smf',
    'smf-os1',
    'smf-os2',
    'aoc',
    'power',
  ),
}).configure({ ref: 'WritableCable' })

export type WritableCable = typeof WritableCableSchema.infer

export const WritableCircuitSchema = type({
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
  'id?': 'number.integer',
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
}).configure({ ref: 'WritableCircuit' })

export type WritableCircuit = typeof WritableCircuitSchema.infer

export const WritableCircuitTerminationSchema = type({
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
  'id?': 'number.integer',
  port_speed: 'number.integer >= 0 & number.integer <= 2147483647',
  'pp_info?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  site: 'number.integer',
  term_side: "'A' | 'Z'",
  'upstream_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'Upstream speed, if different from port speed',
  ),
  'xconnect_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
}).configure({ ref: 'WritableCircuitTermination' })

export type WritableCircuitTermination = typeof WritableCircuitTerminationSchema.infer

export const WritableClusterSchema = type({
  'comments?': 'string',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'device_count?': 'number.integer',
  'group?': 'number.integer | null',
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'site?': 'number.integer | null',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': 'number.integer | null',
  type: 'number.integer',
  'virtualmachine_count?': 'number.integer',
}).configure({ ref: 'WritableCluster' })

export type WritableCluster = typeof WritableClusterSchema.infer

export const WritableConfigContextSchema = type({
  'cluster_groups?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'clusters?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  data: 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  'is_active?': 'boolean',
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
  'sites?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'tags?': type(type('string').and(/^[-a-zA-Z0-9_]+$/))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tenant_groups?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'tenants?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'weight?': 'number.integer >= 0 & number.integer <= 32767',
}).configure({ ref: 'WritableConfigContext' })

export type WritableConfigContext = typeof WritableConfigContextSchema.infer

export const WritableConsolePortSchema = type({
  'cable?': NestedCableSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': 'false | true',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': type(
    "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
  ).describe('Physical port type'),
}).configure({ ref: 'WritableConsolePort' })

export type WritableConsolePort = typeof WritableConsolePortSchema.infer

export const WritableConsolePortTemplateSchema = type({
  device_type: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'type?':
    "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
}).configure({ ref: 'WritableConsolePortTemplate' })

export type WritableConsolePortTemplate = typeof WritableConsolePortTemplateSchema.infer

export const WritableConsoleServerPortSchema = type({
  'cable?': NestedCableSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': 'false | true',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': type(
    "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
  ).describe('Physical port type'),
}).configure({ ref: 'WritableConsoleServerPort' })

export type WritableConsoleServerPort = typeof WritableConsoleServerPortSchema.infer

export const WritableConsoleServerPortTemplateSchema = type({
  device_type: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'type?':
    "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
}).configure({ ref: 'WritableConsoleServerPortTemplate' })

export type WritableConsoleServerPortTemplate = typeof WritableConsoleServerPortTemplateSchema.infer

export const WritableDeviceBaySchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'id?': 'number.integer',
  'installed_device?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'WritableDeviceBay' })

export type WritableDeviceBay = typeof WritableDeviceBaySchema.infer

export const WritableDeviceBayTemplateSchema = type({
  device_type: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'WritableDeviceBayTemplate' })

export type WritableDeviceBayTemplate = typeof WritableDeviceBayTemplateSchema.infer

export const WritableDeviceInterfaceSchema = type({
  'cable?': NestedCableSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': 'false | true',
  'count_ipaddresses?': 'number.integer',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'enabled?': 'boolean',
  'id?': 'number.integer',
  'lag?': 'number.integer | null',
  'mac_address?': 'string | null',
  'mgmt_only?': type('boolean').describe('This interface is used only for out-of-band management'),
  'mode?': "'access' | 'tagged' | 'tagged-all'",
  'mtu?': 'number.integer >= 1 & number.integer <= 65536 | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'tagged_vlans?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  type: type.enumerated(
    'virtual',
    'lag',
    '100base-tx',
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
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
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
    '128gfc-sfp28',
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
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ),
  'untagged_vlan?': 'number.integer | null',
}).configure({ ref: 'WritableDeviceInterface' })

export type WritableDeviceInterface = typeof WritableDeviceInterfaceSchema.infer

export const WritableDeviceTypeSchema = type({
  'comments?': 'string',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'device_count?': 'number.integer',
  'display_name?': 'string',
  'front_image?': 'string.url',
  'id?': 'number.integer',
  'is_full_depth?': type('boolean').describe('Device consumes both front and rear rack faces'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  manufacturer: 'number.integer',
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'part_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Discrete part number (optional)'),
  'rear_image?': 'string.url',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'subdevice_role?': type("'parent' | 'child'").describe(
    'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
  ),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'u_height?': 'number.integer >= 0 & number.integer <= 32767',
}).configure({ ref: 'WritableDeviceType' })

export type WritableDeviceType = typeof WritableDeviceTypeSchema.infer

export const WritableDeviceWithConfigContextSchema = type({
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this device'),
  'cluster?': 'number.integer | null',
  'comments?': 'string',
  'config_context?': type({ '[string]': 'string' }),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  device_role: 'number.integer',
  device_type: 'number.integer',
  'display_name?': 'string',
  'face?': "'front' | 'rear'",
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'local_context_data?': 'string | null',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  ).or('null'),
  'parent_device?': NestedDeviceSchema,
  'platform?': 'number.integer | null',
  'position?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'The lowest-numbered unit occupied by the device',
  ),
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
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': 'number.integer | null',
  'vc_position?': 'number.integer >= 0 & number.integer <= 255 | null',
  'vc_priority?': 'number.integer >= 0 & number.integer <= 255 | null',
  'virtual_chassis?': 'number.integer | null',
}).configure({ ref: 'WritableDeviceWithConfigContext' })

export type WritableDeviceWithConfigContext = typeof WritableDeviceWithConfigContextSchema.infer

export const WritableExportTemplateSchema = type({
  content_type: 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'file_extension?': type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('Extension to append to the rendered filename'),
  'id?': 'number.integer',
  'mime_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Defaults to <code>text/plain</code>'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  template_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    ),
  'template_language?': "'django' | 'jinja2'",
}).configure({ ref: 'WritableExportTemplate' })

export type WritableExportTemplate = typeof WritableExportTemplateSchema.infer

export const WritableFrontPortSchema = type({
  'cable?': NestedCableSchema,
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  rear_port: 'number.integer',
  'rear_port_position?': 'number.integer >= 1 & number.integer <= 64',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  type: "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
}).configure({ ref: 'WritableFrontPort' })

export type WritableFrontPort = typeof WritableFrontPortSchema.infer

export const WritableFrontPortTemplateSchema = type({
  device_type: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  rear_port: 'number.integer',
  'rear_port_position?': 'number.integer >= 1 & number.integer <= 64',
  type: "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
}).configure({ ref: 'WritableFrontPortTemplate' })

export type WritableFrontPortTemplate = typeof WritableFrontPortTemplateSchema.infer

export const WritableIPAddressSchema = type({
  address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'dns_name?': type('string')
    .and(/^[0-9A-Za-z._-]+$/)
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Hostname or FQDN (not case-sensitive)'),
  'family?': 'string',
  'id?': 'number.integer',
  'interface?': 'number.integer | null',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'nat_inside?': type('number.integer | null').describe(
    'The IP for which this address is the "outside" IP',
  ),
  nat_outside: 'number.integer',
  'role?': type(
    "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
  ).describe('The functional role of this IP'),
  'status?': type("'active' | 'reserved' | 'deprecated' | 'dhcp'").describe(
    'The operational status of this IP',
  ),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': 'number.integer | null',
  'vrf?': 'number.integer | null',
}).configure({ ref: 'WritableIPAddress' })

export type WritableIPAddress = typeof WritableIPAddressSchema.infer

export const WritableInterfaceTemplateSchema = type({
  device_type: 'number.integer',
  'id?': 'number.integer',
  'mgmt_only?': 'boolean',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  type: type.enumerated(
    'virtual',
    'lag',
    '100base-tx',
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
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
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
    '128gfc-sfp28',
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
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ),
}).configure({ ref: 'WritableInterfaceTemplate' })

export type WritableInterfaceTemplate = typeof WritableInterfaceTemplateSchema.infer

export const WritableInventoryItemSchema = type({
  'asset_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('A unique tag used to identify this item'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'discovered?': type('boolean').describe('This item was automatically discovered'),
  'id?': 'number.integer',
  'manufacturer?': 'number.integer | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'parent?': 'number.integer | null',
  'part_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Manufacturer-assigned part identifier'),
  'serial?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'WritableInventoryItem' })

export type WritableInventoryItem = typeof WritableInventoryItemSchema.infer

export const WritablePlatformSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_count?': 'number.integer',
  'id?': 'number.integer',
  'manufacturer?': type('number.integer | null').describe(
    'Optionally limit this platform to devices of a certain manufacturer',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'napalm_args?': type('string | null').describe(
    'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
  ),
  'napalm_driver?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the NAPALM driver to use when interacting with devices'),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'virtualmachine_count?': 'number.integer',
}).configure({ ref: 'WritablePlatform' })

export type WritablePlatform = typeof WritablePlatformSchema.infer

export const WritablePowerFeedSchema = type({
  'amperage?': 'number.integer >= 1 & number.integer <= 32767',
  'comments?': 'string',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum permissible draw (percentage)',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'phase?': "'single-phase' | 'three-phase'",
  power_panel: 'number.integer',
  'rack?': 'number.integer | null',
  'status?': "'offline' | 'active' | 'planned' | 'failed'",
  'supply?': "'ac' | 'dc'",
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': "'primary' | 'redundant'",
  'voltage?': 'number.integer >= -32768 & number.integer <= 32767',
}).configure({ ref: 'WritablePowerFeed' })

export type WritablePowerFeed = typeof WritablePowerFeedSchema.infer

export const WritablePowerOutletSchema = type({
  'cable?': NestedCableSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': 'false | true',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'power_port?': 'number.integer | null',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': type
    .enumerated(
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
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
      'nema-l21-20r',
      'nema-l21-30r',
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
      'hdot-cx',
    )
    .describe('Physical port type'),
}).configure({ ref: 'WritablePowerOutlet' })

export type WritablePowerOutlet = typeof WritablePowerOutletSchema.infer

export const WritablePowerOutletTemplateSchema = type({
  device_type: 'number.integer',
  'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'power_port?': 'number.integer | null',
  'type?': type.enumerated(
    'iec-60320-c5',
    'iec-60320-c7',
    'iec-60320-c13',
    'iec-60320-c15',
    'iec-60320-c19',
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
    'nema-l21-20r',
    'nema-l21-30r',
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
    'hdot-cx',
  ),
}).configure({ ref: 'WritablePowerOutletTemplate' })

export type WritablePowerOutletTemplate = typeof WritablePowerOutletTemplateSchema.infer

export const WritablePowerPanelSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'powerfeed_count?': 'number.integer',
  'rack_group?': 'number.integer | null',
  site: 'number.integer',
}).configure({ ref: 'WritablePowerPanel' })

export type WritablePowerPanel = typeof WritablePowerPanelSchema.infer

export const WritablePowerPortSchema = type({
  'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Allocated power draw (watts)',
  ),
  'cable?': NestedCableSchema,
  'connected_endpoint?': type({ '[string]': 'string' }).describe(
    '\nReturn the appropriate serializer for the type of connected object.\n',
  ),
  'connected_endpoint_type?': 'string',
  'connection_status?': 'false | true',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'id?': 'number.integer',
  'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Maximum power draw (watts)',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'type?': type
    .enumerated(
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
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
      'nema-l21-20p',
      'nema-l21-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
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
    )
    .describe('Physical port type'),
}).configure({ ref: 'WritablePowerPort' })

export type WritablePowerPort = typeof WritablePowerPortSchema.infer

export const WritablePowerPortTemplateSchema = type({
  'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Allocated power draw (watts)',
  ),
  device_type: 'number.integer',
  'id?': 'number.integer',
  'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
    'Maximum power draw (watts)',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'type?': type.enumerated(
    'iec-60320-c6',
    'iec-60320-c8',
    'iec-60320-c14',
    'iec-60320-c16',
    'iec-60320-c20',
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
    'nema-l21-20p',
    'nema-l21-30p',
    'cs6361c',
    'cs6365c',
    'cs8165c',
    'cs8265c',
    'cs8365c',
    'cs8465c',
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
  ),
}).configure({ ref: 'WritablePowerPortTemplate' })

export type WritablePowerPortTemplate = typeof WritablePowerPortTemplateSchema.infer

export const WritablePrefixSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'family?': 'string',
  'id?': 'number.integer',
  'is_pool?': type('boolean').describe('All IP addresses within this prefix are considered usable'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  prefix: type('string').describe('IPv4 or IPv6 network with mask'),
  'role?': type('number.integer | null').describe('The primary function of this prefix'),
  'site?': 'number.integer | null',
  'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
    'Operational status of this prefix',
  ),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': 'number.integer | null',
  'vlan?': 'number.integer | null',
  'vrf?': 'number.integer | null',
}).configure({ ref: 'WritablePrefix' })

export type WritablePrefix = typeof WritablePrefixSchema.infer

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
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
  'device_count?': 'number.integer',
  'display_name?': 'string',
  'facility_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('Locally-assigned identifier'),
  'group?': type('number.integer | null').describe('Assigned group'),
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': 'number.integer | null',
  'type?': "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-cabinet'",
  'u_height?': type('number.integer >= 1 & number.integer <= 100').describe('Height in rack units'),
  'width?': type('10 | 19 | 21 | 23').describe('Rail-to-rail width'),
}).configure({ ref: 'WritableRack' })

export type WritableRack = typeof WritableRackSchema.infer

export const WritableRackGroupSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'parent?': 'number.integer | null',
  'rack_count?': 'number.integer',
  site: 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'WritableRackGroup' })

export type WritableRackGroup = typeof WritableRackGroupSchema.infer

export const WritableRackReservationSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  'id?': 'number.integer',
  rack: 'number.integer',
  'tenant?': 'number.integer | null',
  units: type('number.integer >= 0 & number.integer <= 32767').array(),
  user: 'number.integer',
}).configure({ ref: 'WritableRackReservation' })

export type WritableRackReservation = typeof WritableRackReservationSchema.infer

export const WritableRearPortSchema = type({
  'cable?': NestedCableSchema,
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  device: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'positions?': 'number.integer >= 1 & number.integer <= 64',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  type: "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
}).configure({ ref: 'WritableRearPort' })

export type WritableRearPort = typeof WritableRearPortSchema.infer

export const WritableRearPortTemplateSchema = type({
  device_type: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'positions?': 'number.integer >= 1 & number.integer <= 64',
  type: "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
}).configure({ ref: 'WritableRearPortTemplate' })

export type WritableRearPortTemplate = typeof WritableRearPortTemplateSchema.infer

export const WritableRegionSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'parent?': 'number.integer | null',
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'WritableRegion' })

export type WritableRegion = typeof WritableRegionSchema.infer

export const WritableSecretSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  device: 'number.integer',
  'hash?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  plaintext: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  role: 'number.integer',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'WritableSecret' })

export type WritableSecret = typeof WritableSecretSchema.infer

export const WritableServiceSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device?': 'number.integer | null',
  'id?': 'number.integer',
  'ipaddresses?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  port: 'number.integer >= 1 & number.integer <= 65535',
  protocol: "'tcp' | 'udp'",
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'virtual_machine?': 'number.integer | null',
}).configure({ ref: 'WritableService' })

export type WritableService = typeof WritableServiceSchema.infer

export const WritableSiteSchema = type({
  'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
    '32-bit autonomous system number',
  ),
  'circuit_count?': 'number.integer',
  'comments?': 'string',
  'contact_email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'contact_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'contact_phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_count?': 'number.integer',
  'facility?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Local facility ID or description'),
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'latitude?': type('string | null').describe('GPS coordinate (latitude)'),
  'longitude?': type('string | null').describe('GPS coordinate (longitude)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'status?': "'active' | 'planned' | 'retired'",
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': 'number.integer | null',
  'time_zone?': 'string',
  'virtualmachine_count?': 'number.integer',
  'vlan_count?': 'number.integer',
}).configure({ ref: 'WritableSite' })

export type WritableSite = typeof WritableSiteSchema.infer

export const WritableTenantSchema = type({
  'circuit_count?': 'number.integer',
  'cluster_count?': 'number.integer',
  'comments?': 'string',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'device_count?': 'number.integer',
  'group?': 'number.integer | null',
  'id?': 'number.integer',
  'ipaddress_count?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  'prefix_count?': 'number.integer',
  'rack_count?': 'number.integer',
  'site_count?': 'number.integer',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'virtualmachine_count?': 'number.integer',
  'vlan_count?': 'number.integer',
  'vrf_count?': 'number.integer',
}).configure({ ref: 'WritableTenant' })

export type WritableTenant = typeof WritableTenantSchema.infer

export const WritableTenantGroupSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'parent?': 'number.integer | null',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'tenant_count?': 'number.integer',
}).configure({ ref: 'WritableTenantGroup' })

export type WritableTenantGroup = typeof WritableTenantGroupSchema.infer

export const WritableVLANSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display_name?': 'string',
  'group?': 'number.integer | null',
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'prefix_count?': 'number.integer',
  'role?': 'number.integer | null',
  'site?': 'number.integer | null',
  'status?': "'active' | 'reserved' | 'deprecated'",
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': 'number.integer | null',
  vid: 'number.integer >= 1 & number.integer <= 4094',
}).configure({ ref: 'WritableVLAN' })

export type WritableVLAN = typeof WritableVLANSchema.infer

export const WritableVLANGroupSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'site?': 'number.integer | null',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'vlan_count?': 'number.integer',
}).configure({ ref: 'WritableVLANGroup' })

export type WritableVLANGroup = typeof WritableVLANGroupSchema.infer

export const WritableVRFSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'display_name?': 'string',
  'enforce_unique?': type('boolean').describe(
    'Prevent duplicate prefixes/IP addresses within this VRF',
  ),
  'id?': 'number.integer',
  'ipaddress_count?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'prefix_count?': 'number.integer',
  'rd?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
    ),
  )
    .or('null')
    .describe('Unique route distinguisher (as defined in RFC 4364)'),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': 'number.integer | null',
}).configure({ ref: 'WritableVRF' })

export type WritableVRF = typeof WritableVRFSchema.infer

export const WritableVirtualChassisSchema = type({
  'domain?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'id?': 'number.integer',
  master: 'number.integer',
  'member_count?': 'number.integer',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'WritableVirtualChassis' })

export type WritableVirtualChassis = typeof WritableVirtualChassisSchema.infer

export const WritableVirtualMachineInterfaceSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'enabled?': 'boolean',
  'id?': 'number.integer',
  'mac_address?': 'string | null',
  'mode?': "'access' | 'tagged' | 'tagged-all'",
  'mtu?': 'number.integer >= 1 & number.integer <= 65536 | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'tagged_vlans?': type('number.integer[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  type: type.enumerated(
    'virtual',
    'lag',
    '100base-tx',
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
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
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
    '128gfc-sfp28',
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
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ),
  'untagged_vlan?': 'number.integer | null',
  'virtual_machine?': 'number.integer | null',
}).configure({ ref: 'WritableVirtualMachineInterface' })

export type WritableVirtualMachineInterface = typeof WritableVirtualMachineInterfaceSchema.infer

export const WritableVirtualMachineWithConfigContextSchema = type({
  cluster: 'number.integer',
  'comments?': 'string',
  'config_context?': type({ '[string]': 'string' }),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'custom_fields?': type({}),
  'disk?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'id?': 'number.integer',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'local_context_data?': 'string | null',
  'memory?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'platform?': 'number.integer | null',
  'primary_ip?': 'string',
  'primary_ip4?': 'number.integer | null',
  'primary_ip6?': 'number.integer | null',
  'role?': 'number.integer | null',
  'site?': 'string',
  'status?': "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'tenant?': 'number.integer | null',
  'vcpus?': 'number.integer >= 0 & number.integer <= 32767 | null',
}).configure({ ref: 'WritableVirtualMachineWithConfigContext' })

export type WritableVirtualMachineWithConfigContext =
  typeof WritableVirtualMachineWithConfigContextSchema.infer

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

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
export const DeviceRoleRequestBody = {
  content: { 'application/json': { schema: resolver(DeviceRoleSchema) } },
  required: true,
}
export const GraphRequestBody = {
  content: { 'application/json': { schema: resolver(GraphSchema) } },
  required: true,
}
export const ImageAttachmentRequestBody = {
  content: { 'application/json': { schema: resolver(ImageAttachmentSchema) } },
  required: true,
}
export const ManufacturerRequestBody = {
  content: { 'application/json': { schema: resolver(ManufacturerSchema) } },
  required: true,
}
export const ProviderRequestBody = {
  content: { 'application/json': { schema: resolver(ProviderSchema) } },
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
export const SecretRoleRequestBody = {
  content: { 'application/json': { schema: resolver(SecretRoleSchema) } },
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: resolver(TagSchema) } },
  required: true,
}
export const WritableAggregateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableAggregateSchema) } },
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
export const WritableDeviceBayRequestBody = {
  content: { 'application/json': { schema: resolver(WritableDeviceBaySchema) } },
  required: true,
}
export const WritableDeviceBayTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableDeviceBayTemplateSchema) } },
  required: true,
}
export const WritableDeviceInterfaceRequestBody = {
  content: { 'application/json': { schema: resolver(WritableDeviceInterfaceSchema) } },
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
export const WritableExportTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableExportTemplateSchema) } },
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
export const WritableInterfaceTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableInterfaceTemplateSchema) } },
  required: true,
}
export const WritableInventoryItemRequestBody = {
  content: { 'application/json': { schema: resolver(WritableInventoryItemSchema) } },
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
export const WritableRackRequestBody = {
  content: { 'application/json': { schema: resolver(WritableRackSchema) } },
  required: true,
}
export const WritableRackGroupRequestBody = {
  content: { 'application/json': { schema: resolver(WritableRackGroupSchema) } },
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
export const WritableSecretRequestBody = {
  content: { 'application/json': { schema: resolver(WritableSecretSchema) } },
  required: true,
}
export const WritableServiceRequestBody = {
  content: { 'application/json': { schema: resolver(WritableServiceSchema) } },
  required: true,
}
export const WritableSiteRequestBody = {
  content: { 'application/json': { schema: resolver(WritableSiteSchema) } },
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
export const WritableVLANRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVLANSchema) } },
  required: true,
}
export const WritableVLANGroupRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVLANGroupSchema) } },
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
export const WritableVirtualMachineInterfaceRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVirtualMachineInterfaceSchema) } },
  required: true,
}
export const WritableVirtualMachineWithConfigContextRequestBody = {
  content: {
    'application/json': { schema: resolver(WritableVirtualMachineWithConfigContextSchema) },
  },
  required: true,
}
