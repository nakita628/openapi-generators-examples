import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type Circuit = typeof CircuitSchema.infer

export const NestedCableSchema = type({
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
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'id?': 'number.integer',
  'url?': 'string.url',
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type ClusterType = typeof ClusterTypeSchema.infer

export const NestedClusterSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'url?': 'string.url',
  'virtualmachine_count?': 'number.integer',
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type ConsoleServerPortTemplate = typeof ConsoleServerPortTemplateSchema.infer

export const NestedIPAddressSchema = type({
  address: type('string').describe('IPv4 or IPv6 address (with mask)'),
  'family?': 'string',
  'id?': 'number.integer',
  'url?': 'string.url',
})

export type NestedIPAddress = typeof NestedIPAddressSchema.infer

export const NestedRackSchema = type({
  'device_count?': 'number.integer',
  'display_name?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
})

export type NestedRack = typeof NestedRackSchema.infer

export const NestedVirtualChassisSchema = type({
  'id?': 'number.integer',
  master: NestedDeviceSchema,
  'member_count?': 'number.integer',
  'url?': 'string.url',
})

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
})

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
})

export type DeviceBay = typeof DeviceBaySchema.infer

export const DeviceBayTemplateSchema = type({
  device_type: NestedDeviceTypeSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
})

export type DeviceBayTemplate = typeof DeviceBayTemplateSchema.infer

export const NestedVLANSchema = type({
  'display_name?': 'string',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
  vid: 'number.integer >= 1 & number.integer <= 4094',
})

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
})

export type DeviceInterface = typeof DeviceInterfaceSchema.infer

export const DeviceNAPALMSchema = type({ method: type({ '[string]': 'string' }) })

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
})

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
})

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
})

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
})

export type ExportTemplate = typeof ExportTemplateSchema.infer

export const FrontPortRearPortSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
})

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
})

export type FrontPort = typeof FrontPortSchema.infer

export const NestedRearPortTemplateSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
})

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
})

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
})

export type Graph = typeof GraphSchema.infer

export const NestedVirtualMachineSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string.url',
})

export type NestedVirtualMachine = typeof NestedVirtualMachineSchema.infer

export const IPAddressInterfaceSchema = type({
  'device?': NestedDeviceSchema,
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'url?': 'string',
  'virtual_machine?': NestedVirtualMachineSchema,
})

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
})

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
})

export type ImageAttachment = typeof ImageAttachmentSchema.infer

export const InterfaceConnectionSchema = type({
  'connection_status?': type({
    label: "'Not Connected' | 'Connected'",
    value: 'false | true | null',
  }),
  'interface_a?': NestedInterfaceSchema,
  interface_b: NestedInterfaceSchema,
})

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
})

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
})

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
})

export type Manufacturer = typeof ManufacturerSchema.infer

export const NestedPowerPanelSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'powerfeed_count?': 'number.integer',
  'url?': 'string.url',
})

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
})

export type NestedPowerPort = typeof NestedPowerPortSchema.infer

export const NestedPowerPortTemplateSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'url?': 'string.url',
})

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
})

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
})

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
})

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
})

export type NestedSecretRole = typeof NestedSecretRoleSchema.infer

export const NestedUserSchema = type({
  'id?': 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
})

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
})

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
})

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
})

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
})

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
})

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
})

export type PowerOutletTemplate = typeof PowerOutletTemplateSchema.infer

export const PowerPanelSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'powerfeed_count?': 'number.integer',
  'rack_group?': NestedRackGroupSchema,
  site: NestedSiteSchema,
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type RackRole = typeof RackRoleSchema.infer

export const RackUnitSchema = type({
  'device?': NestedDeviceSchema,
  'face?': type({ label: "'Front' | 'Rear'", value: "'front' | 'rear'" }),
  'id?': 'number.integer',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type WritableConsolePort = typeof WritableConsolePortSchema.infer

export const WritableConsolePortTemplateSchema = type({
  device_type: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'type?':
    "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
})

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
})

export type WritableConsoleServerPort = typeof WritableConsoleServerPortSchema.infer

export const WritableConsoleServerPortTemplateSchema = type({
  device_type: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'type?':
    "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
})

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
})

export type WritableDeviceBay = typeof WritableDeviceBaySchema.infer

export const WritableDeviceBayTemplateSchema = type({
  device_type: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type WritablePowerOutletTemplate = typeof WritablePowerOutletTemplateSchema.infer

export const WritablePowerPanelSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'powerfeed_count?': 'number.integer',
  'rack_group?': 'number.integer | null',
  site: 'number.integer',
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type WritableRearPort = typeof WritableRearPortSchema.infer

export const WritableRearPortTemplateSchema = type({
  device_type: 'number.integer',
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'positions?': 'number.integer >= 1 & number.integer <= 64',
  type: "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type WritableVirtualMachineWithConfigContext =
  typeof WritableVirtualMachineWithConfigContextSchema.infer

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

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
export const DeviceRoleRequestBody = {
  content: { 'application/json': { schema: DeviceRoleSchema } },
  required: true,
}
export const GraphRequestBody = {
  content: { 'application/json': { schema: GraphSchema } },
  required: true,
}
export const ImageAttachmentRequestBody = {
  content: { 'application/json': { schema: ImageAttachmentSchema } },
  required: true,
}
export const ManufacturerRequestBody = {
  content: { 'application/json': { schema: ManufacturerSchema } },
  required: true,
}
export const ProviderRequestBody = {
  content: { 'application/json': { schema: ProviderSchema } },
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
export const SecretRoleRequestBody = {
  content: { 'application/json': { schema: SecretRoleSchema } },
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: TagSchema } },
  required: true,
}
export const WritableAggregateRequestBody = {
  content: { 'application/json': { schema: WritableAggregateSchema } },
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
export const WritableDeviceBayRequestBody = {
  content: { 'application/json': { schema: WritableDeviceBaySchema } },
  required: true,
}
export const WritableDeviceBayTemplateRequestBody = {
  content: { 'application/json': { schema: WritableDeviceBayTemplateSchema } },
  required: true,
}
export const WritableDeviceInterfaceRequestBody = {
  content: { 'application/json': { schema: WritableDeviceInterfaceSchema } },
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
export const WritableExportTemplateRequestBody = {
  content: { 'application/json': { schema: WritableExportTemplateSchema } },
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
export const WritableInterfaceTemplateRequestBody = {
  content: { 'application/json': { schema: WritableInterfaceTemplateSchema } },
  required: true,
}
export const WritableInventoryItemRequestBody = {
  content: { 'application/json': { schema: WritableInventoryItemSchema } },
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
export const WritableRackRequestBody = {
  content: { 'application/json': { schema: WritableRackSchema } },
  required: true,
}
export const WritableRackGroupRequestBody = {
  content: { 'application/json': { schema: WritableRackGroupSchema } },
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
export const WritableSecretRequestBody = {
  content: { 'application/json': { schema: WritableSecretSchema } },
  required: true,
}
export const WritableServiceRequestBody = {
  content: { 'application/json': { schema: WritableServiceSchema } },
  required: true,
}
export const WritableSiteRequestBody = {
  content: { 'application/json': { schema: WritableSiteSchema } },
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
export const WritableVLANRequestBody = {
  content: { 'application/json': { schema: WritableVLANSchema } },
  required: true,
}
export const WritableVLANGroupRequestBody = {
  content: { 'application/json': { schema: WritableVLANGroupSchema } },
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
export const WritableVirtualMachineInterfaceRequestBody = {
  content: { 'application/json': { schema: WritableVirtualMachineInterfaceSchema } },
  required: true,
}
export const WritableVirtualMachineWithConfigContextRequestBody = {
  content: { 'application/json': { schema: WritableVirtualMachineWithConfigContextSchema } },
  required: true,
}

export const getCircuitsCircuitTerminationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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

export const postCircuitsCircuitTerminationsIndexHandler = defineHandler({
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

export const getCircuitsCircuitTypesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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

export const postCircuitsCircuitTypesIndexHandler = defineHandler({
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

export const postCircuitsCircuitsIndexHandler = defineHandler({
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

export const getCircuitsProvidersIndexHandler = defineHandler({
  query: {
    '~standard': type({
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

export const postCircuitsProvidersIndexHandler = defineHandler({
  json: { '~standard': ProviderSchema['~standard'] },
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
  json: { '~standard': ProviderSchema['~standard'] },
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
  json: { '~standard': ProviderSchema['~standard'] },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const getCircuitsProvidersIdGraphsIndexHandler = defineHandler({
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

export const getDcimCablesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'label?': 'string',
      'length?': 'string',
      'length_unit?': 'string',
      'q?': 'string',
      'type?': 'string',
      'status?': 'string',
      'color?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'rack_id?': 'string',
      'rack?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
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
      'length__n?': 'string',
      'length__lte?': 'string',
      'length__lt?': 'string',
      'length__gte?': 'string',
      'length__gt?': 'string',
      'length_unit__n?': 'string',
      'type__n?': 'string',
      'status__n?': 'string',
      'color__n?': 'string',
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

export const postDcimCablesIndexHandler = defineHandler({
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

export const getDcimConsoleConnectionsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'connection_status?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'name__n?': 'string',
      'name__ic?': 'string',
      'name__nic?': 'string',
      'name__iew?': 'string',
      'name__niew?': 'string',
      'name__isw?': 'string',
      'name__nisw?': 'string',
      'name__ie?': 'string',
      'name__nie?': 'string',
      'connection_status__n?': 'string',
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

export const getDcimConsolePortTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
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
      'type__n?': 'string',
      'devicetype_id__n?': 'string',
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

export const postDcimConsolePortTemplatesIndexHandler = defineHandler({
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
      'description?': 'string',
      'connection_status?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'tag?': 'string',
      'type?': 'string',
      'cabled?': 'string',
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
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
      'connection_status__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'tag__n?': 'string',
      'type__n?': 'string',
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

export const postDcimConsolePortsIndexHandler = defineHandler({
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
      'type__n?': 'string',
      'devicetype_id__n?': 'string',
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

export const postDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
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
      'description?': 'string',
      'connection_status?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'tag?': 'string',
      'type?': 'string',
      'cabled?': 'string',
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
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
      'connection_status__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'tag__n?': 'string',
      'type__n?': 'string',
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

export const postDcimConsoleServerPortsIndexHandler = defineHandler({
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
      'devicetype_id__n?': 'string',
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

export const postDcimDeviceBayTemplatesIndexHandler = defineHandler({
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
      'description?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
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
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'tag__n?': 'string',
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

export const postDcimDeviceBaysIndexHandler = defineHandler({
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
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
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

export const postDcimDeviceRolesIndexHandler = defineHandler({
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
      'created?': 'string',
      'created__gte?': 'string',
      'created__lte?': 'string',
      'last_updated?': 'string',
      'last_updated__gte?': 'string',
      'last_updated__lte?': 'string',
      'q?': 'string',
      'manufacturer_id?': 'string',
      'manufacturer?': 'string',
      'console_ports?': 'string',
      'console_server_ports?': 'string',
      'power_ports?': 'string',
      'power_outlets?': 'string',
      'interfaces?': 'string',
      'pass_through_ports?': 'string',
      'device_bays?': 'string',
      'tag?': 'string',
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
      'slug__n?': 'string',
      'slug__ic?': 'string',
      'slug__nic?': 'string',
      'slug__iew?': 'string',
      'slug__niew?': 'string',
      'slug__isw?': 'string',
      'slug__nisw?': 'string',
      'slug__ie?': 'string',
      'slug__nie?': 'string',
      'part_number__n?': 'string',
      'part_number__ic?': 'string',
      'part_number__nic?': 'string',
      'part_number__iew?': 'string',
      'part_number__niew?': 'string',
      'part_number__isw?': 'string',
      'part_number__nisw?': 'string',
      'part_number__ie?': 'string',
      'part_number__nie?': 'string',
      'u_height__n?': 'string',
      'u_height__lte?': 'string',
      'u_height__lt?': 'string',
      'u_height__gte?': 'string',
      'u_height__gt?': 'string',
      'subdevice_role__n?': 'string',
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
      'tag__n?': 'string',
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

export const postDcimDeviceTypesIndexHandler = defineHandler({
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
      'name?': 'string',
      'asset_tag?': 'string',
      'face?': 'string',
      'position?': 'string',
      'vc_position?': 'string',
      'vc_priority?': 'string',
      'tenant_group_id?': 'string',
      'tenant_group?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'local_context_data?': 'string',
      'created?': 'string',
      'created__gte?': 'string',
      'created__lte?': 'string',
      'last_updated?': 'string',
      'last_updated__gte?': 'string',
      'last_updated__lte?': 'string',
      'q?': 'string',
      'manufacturer_id?': 'string',
      'manufacturer?': 'string',
      'device_type_id?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'platform_id?': 'string',
      'platform?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'rack_group_id?': 'string',
      'rack_id?': 'string',
      'cluster_id?': 'string',
      'model?': 'string',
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
      'device_bays?': 'string',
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
      'asset_tag__n?': 'string',
      'asset_tag__ic?': 'string',
      'asset_tag__nic?': 'string',
      'asset_tag__iew?': 'string',
      'asset_tag__niew?': 'string',
      'asset_tag__isw?': 'string',
      'asset_tag__nisw?': 'string',
      'asset_tag__ie?': 'string',
      'asset_tag__nie?': 'string',
      'face__n?': 'string',
      'position__n?': 'string',
      'position__lte?': 'string',
      'position__lt?': 'string',
      'position__gte?': 'string',
      'position__gt?': 'string',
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
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
      'device_type_id__n?': 'string',
      'role_id__n?': 'string',
      'role__n?': 'string',
      'platform_id__n?': 'string',
      'platform__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'rack_group_id__n?': 'string',
      'rack_id__n?': 'string',
      'cluster_id__n?': 'string',
      'model__n?': 'string',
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
      'virtual_chassis_id__n?': 'string',
      'tag__n?': 'string',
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

export const postDcimDevicesIndexHandler = defineHandler({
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

export const getDcimDevicesIdGraphsIndexHandler = defineHandler({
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
      'type__n?': 'string',
      'devicetype_id__n?': 'string',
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

export const postDcimFrontPortTemplatesIndexHandler = defineHandler({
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
      'type?': 'string',
      'description?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'tag__n?': 'string',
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

export const postDcimFrontPortsIndexHandler = defineHandler({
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

export const getDcimFrontPortsIdTraceIndexHandler = defineHandler({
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

export const getDcimInterfaceConnectionsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'connection_status?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'connection_status__n?': 'string',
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
      results: type(InterfaceConnectionSchema).array(),
    })['~standard'],
  },
})

export const getDcimInterfaceTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
      'mgmt_only?': 'string',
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
      'type__n?': 'string',
      'devicetype_id__n?': 'string',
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

export const postDcimInterfaceTemplatesIndexHandler = defineHandler({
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
      'connection_status?': 'string',
      'type?': 'string',
      'enabled?': 'string',
      'mtu?': 'string',
      'mgmt_only?': 'string',
      'mode?': 'string',
      'description?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
      'kind?': 'string',
      'lag_id?': 'string',
      'mac_address?': 'string',
      'vlan_id?': 'string',
      'vlan?': 'string',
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
      'connection_status__n?': 'string',
      'type__n?': 'string',
      'mtu__n?': 'string',
      'mtu__lte?': 'string',
      'mtu__lt?': 'string',
      'mtu__gte?': 'string',
      'mtu__gt?': 'string',
      'mode__n?': 'string',
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'tag__n?': 'string',
      'lag_id__n?': 'string',
      'mac_address__n?': 'string',
      'mac_address__ic?': 'string',
      'mac_address__nic?': 'string',
      'mac_address__iew?': 'string',
      'mac_address__niew?': 'string',
      'mac_address__isw?': 'string',
      'mac_address__nisw?': 'string',
      'mac_address__ie?': 'string',
      'mac_address__nie?': 'string',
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
      results: type(DeviceInterfaceSchema).array(),
    })['~standard'],
  },
})

export const postDcimInterfacesIndexHandler = defineHandler({
  json: { '~standard': WritableDeviceInterfaceSchema['~standard'] },
  response: { '~standard': DeviceInterfaceSchema['~standard'] },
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
  response: { '~standard': DeviceInterfaceSchema['~standard'] },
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
  json: { '~standard': WritableDeviceInterfaceSchema['~standard'] },
  response: { '~standard': DeviceInterfaceSchema['~standard'] },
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
  json: { '~standard': WritableDeviceInterfaceSchema['~standard'] },
  response: { '~standard': DeviceInterfaceSchema['~standard'] },
})

export const getDcimInterfacesIdGraphsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DeviceInterfaceSchema['~standard'] },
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
  response: { '~standard': DeviceInterfaceSchema['~standard'] },
})

export const getDcimInventoryItemsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'part_id?': 'string',
      'asset_tag?': 'string',
      'discovered?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'tag?': 'string',
      'parent_id?': 'string',
      'manufacturer_id?': 'string',
      'manufacturer?': 'string',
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
      'part_id__n?': 'string',
      'part_id__ic?': 'string',
      'part_id__nic?': 'string',
      'part_id__iew?': 'string',
      'part_id__niew?': 'string',
      'part_id__isw?': 'string',
      'part_id__nisw?': 'string',
      'part_id__ie?': 'string',
      'part_id__nie?': 'string',
      'asset_tag__n?': 'string',
      'asset_tag__ic?': 'string',
      'asset_tag__nic?': 'string',
      'asset_tag__iew?': 'string',
      'asset_tag__niew?': 'string',
      'asset_tag__isw?': 'string',
      'asset_tag__nisw?': 'string',
      'asset_tag__ie?': 'string',
      'asset_tag__nie?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'tag__n?': 'string',
      'parent_id__n?': 'string',
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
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

export const postDcimInventoryItemsIndexHandler = defineHandler({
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

export const getDcimManufacturersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'description?': 'string',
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
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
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

export const postDcimManufacturersIndexHandler = defineHandler({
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

export const getDcimPlatformsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'napalm_driver?': 'string',
      'description?': 'string',
      'q?': 'string',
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
      'slug__n?': 'string',
      'slug__ic?': 'string',
      'slug__nic?': 'string',
      'slug__iew?': 'string',
      'slug__niew?': 'string',
      'slug__isw?': 'string',
      'slug__nisw?': 'string',
      'slug__ie?': 'string',
      'slug__nie?': 'string',
      'napalm_driver__n?': 'string',
      'napalm_driver__ic?': 'string',
      'napalm_driver__nic?': 'string',
      'napalm_driver__iew?': 'string',
      'napalm_driver__niew?': 'string',
      'napalm_driver__isw?': 'string',
      'napalm_driver__nisw?': 'string',
      'napalm_driver__ie?': 'string',
      'napalm_driver__nie?': 'string',
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
      'manufacturer_id__n?': 'string',
      'manufacturer__n?': 'string',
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

export const postDcimPlatformsIndexHandler = defineHandler({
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

export const getDcimPowerConnectionsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'connection_status?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'name__n?': 'string',
      'name__ic?': 'string',
      'name__nic?': 'string',
      'name__iew?': 'string',
      'name__niew?': 'string',
      'name__isw?': 'string',
      'name__nisw?': 'string',
      'name__ie?': 'string',
      'name__nie?': 'string',
      'connection_status__n?': 'string',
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
      'power_panel_id?': 'string',
      'rack_id?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'power_panel_id__n?': 'string',
      'rack_id__n?': 'string',
      'tag__n?': 'string',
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

export const postDcimPowerFeedsIndexHandler = defineHandler({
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

export const getDcimPowerOutletTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
      'feed_leg?': 'string',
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
      'type__n?': 'string',
      'feed_leg__n?': 'string',
      'devicetype_id__n?': 'string',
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

export const postDcimPowerOutletTemplatesIndexHandler = defineHandler({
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
      'feed_leg?': 'string',
      'description?': 'string',
      'connection_status?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'tag?': 'string',
      'type?': 'string',
      'cabled?': 'string',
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
      'connection_status__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'tag__n?': 'string',
      'type__n?': 'string',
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

export const postDcimPowerOutletsIndexHandler = defineHandler({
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
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'rack_group_id?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'rack_group_id__n?': 'string',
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

export const postDcimPowerPanelsIndexHandler = defineHandler({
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
      'devicetype_id__n?': 'string',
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

export const postDcimPowerPortTemplatesIndexHandler = defineHandler({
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
      'maximum_draw?': 'string',
      'allocated_draw?': 'string',
      'description?': 'string',
      'connection_status?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'tag?': 'string',
      'type?': 'string',
      'cabled?': 'string',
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
      'connection_status__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'tag__n?': 'string',
      'type__n?': 'string',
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

export const postDcimPowerPortsIndexHandler = defineHandler({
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

export const getDcimRackGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'description?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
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
      'slug__n?': 'string',
      'slug__ic?': 'string',
      'slug__nic?': 'string',
      'slug__iew?': 'string',
      'slug__niew?': 'string',
      'slug__isw?': 'string',
      'slug__nisw?': 'string',
      'slug__ie?': 'string',
      'slug__nie?': 'string',
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'parent_id__n?': 'string',
      'parent__n?': 'string',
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
      results: type(RackGroupSchema).array(),
    })['~standard'],
  },
})

export const postDcimRackGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableRackGroupSchema['~standard'] },
  response: { '~standard': RackGroupSchema['~standard'] },
})

export const getDcimRackGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RackGroupSchema['~standard'] },
})

export const putDcimRackGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRackGroupSchema['~standard'] },
  response: { '~standard': RackGroupSchema['~standard'] },
})

export const deleteDcimRackGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDcimRackGroupsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableRackGroupSchema['~standard'] },
  response: { '~standard': RackGroupSchema['~standard'] },
})

export const getDcimRackReservationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'created?': 'string',
      'tenant_group_id?': 'string',
      'tenant_group?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'q?': 'string',
      'rack_id?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'group_id?': 'string',
      'group?': 'string',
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
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'rack_id__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'group_id__n?': 'string',
      'group__n?': 'string',
      'user_id__n?': 'string',
      'user__n?': 'string',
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

export const postDcimRackReservationsIndexHandler = defineHandler({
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
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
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

export const postDcimRackRolesIndexHandler = defineHandler({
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
      'type?': 'string',
      'width?': 'string',
      'u_height?': 'string',
      'desc_units?': 'string',
      'outer_width?': 'string',
      'outer_depth?': 'string',
      'outer_unit?': 'string',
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
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'group_id?': 'string',
      'group?': 'string',
      'status?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'serial?': 'string',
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
      'facility_id__n?': 'string',
      'facility_id__ic?': 'string',
      'facility_id__nic?': 'string',
      'facility_id__iew?': 'string',
      'facility_id__niew?': 'string',
      'facility_id__isw?': 'string',
      'facility_id__nisw?': 'string',
      'facility_id__ie?': 'string',
      'facility_id__nie?': 'string',
      'asset_tag__n?': 'string',
      'asset_tag__ic?': 'string',
      'asset_tag__nic?': 'string',
      'asset_tag__iew?': 'string',
      'asset_tag__niew?': 'string',
      'asset_tag__isw?': 'string',
      'asset_tag__nisw?': 'string',
      'asset_tag__ie?': 'string',
      'asset_tag__nie?': 'string',
      'type__n?': 'string',
      'width__n?': 'string',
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
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'group_id__n?': 'string',
      'group__n?': 'string',
      'status__n?': 'string',
      'role_id__n?': 'string',
      'role__n?': 'string',
      'tag__n?': 'string',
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

export const postDcimRacksIndexHandler = defineHandler({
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
      'positions?': 'string',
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
      'type__n?': 'string',
      'positions__n?': 'string',
      'positions__lte?': 'string',
      'positions__lt?': 'string',
      'positions__gte?': 'string',
      'positions__gt?': 'string',
      'devicetype_id__n?': 'string',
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

export const postDcimRearPortTemplatesIndexHandler = defineHandler({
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
      'type?': 'string',
      'positions?': 'string',
      'description?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'tag?': 'string',
      'cabled?': 'string',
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
      'type__n?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'tag__n?': 'string',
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

export const postDcimRearPortsIndexHandler = defineHandler({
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

export const getDcimRearPortsIdTraceIndexHandler = defineHandler({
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
      'q?': 'string',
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
      'slug__n?': 'string',
      'slug__ic?': 'string',
      'slug__nic?': 'string',
      'slug__iew?': 'string',
      'slug__niew?': 'string',
      'slug__isw?': 'string',
      'slug__nisw?': 'string',
      'slug__ie?': 'string',
      'slug__nie?': 'string',
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
      'parent_id__n?': 'string',
      'parent__n?': 'string',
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

export const postDcimRegionsIndexHandler = defineHandler({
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

export const getDcimSitesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'facility?': 'string',
      'asn?': 'string',
      'latitude?': 'string',
      'longitude?': 'string',
      'contact_name?': 'string',
      'contact_phone?': 'string',
      'contact_email?': 'string',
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
      'status?': 'string',
      'region_id?': 'string',
      'region?': 'string',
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
      'facility__n?': 'string',
      'facility__ic?': 'string',
      'facility__nic?': 'string',
      'facility__iew?': 'string',
      'facility__niew?': 'string',
      'facility__isw?': 'string',
      'facility__nisw?': 'string',
      'facility__ie?': 'string',
      'facility__nie?': 'string',
      'asn__n?': 'string',
      'asn__lte?': 'string',
      'asn__lt?': 'string',
      'asn__gte?': 'string',
      'asn__gt?': 'string',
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
      'contact_name__n?': 'string',
      'contact_name__ic?': 'string',
      'contact_name__nic?': 'string',
      'contact_name__iew?': 'string',
      'contact_name__niew?': 'string',
      'contact_name__isw?': 'string',
      'contact_name__nisw?': 'string',
      'contact_name__ie?': 'string',
      'contact_name__nie?': 'string',
      'contact_phone__n?': 'string',
      'contact_phone__ic?': 'string',
      'contact_phone__nic?': 'string',
      'contact_phone__iew?': 'string',
      'contact_phone__niew?': 'string',
      'contact_phone__isw?': 'string',
      'contact_phone__nisw?': 'string',
      'contact_phone__ie?': 'string',
      'contact_phone__nie?': 'string',
      'contact_email__n?': 'string',
      'contact_email__ic?': 'string',
      'contact_email__nic?': 'string',
      'contact_email__iew?': 'string',
      'contact_email__niew?': 'string',
      'contact_email__isw?': 'string',
      'contact_email__nisw?': 'string',
      'contact_email__ie?': 'string',
      'contact_email__nie?': 'string',
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'status__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'tag__n?': 'string',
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

export const postDcimSitesIndexHandler = defineHandler({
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

export const getDcimSitesIdGraphsIndexHandler = defineHandler({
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

export const getDcimVirtualChassisIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'domain?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
      'tag?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'tag__n?': 'string',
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

export const postDcimVirtualChassisIndexHandler = defineHandler({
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

export const getExtrasCustomFieldChoicesIndexHandler = defineHandler({})

export const getExtrasCustomFieldChoicesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getExtrasConfigContextsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'is_active?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'platform_id?': 'string',
      'platform?': 'string',
      'cluster_group_id?': 'string',
      'cluster_group?': 'string',
      'cluster_id?': 'string',
      'tenant_group_id?': 'string',
      'tenant_group?': 'string',
      'tenant_id?': 'string',
      'tenant?': 'string',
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
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'role_id__n?': 'string',
      'role__n?': 'string',
      'platform_id__n?': 'string',
      'platform__n?': 'string',
      'cluster_group_id__n?': 'string',
      'cluster_group__n?': 'string',
      'cluster_id__n?': 'string',
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'tag__n?': 'string',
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

export const postExtrasConfigContextsIndexHandler = defineHandler({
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

export const getExtrasExportTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'content_type?': 'string',
      'name?': 'string',
      'template_language?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'content_type__n?': 'string',
      'name__n?': 'string',
      'name__ic?': 'string',
      'name__nic?': 'string',
      'name__iew?': 'string',
      'name__niew?': 'string',
      'name__isw?': 'string',
      'name__nisw?': 'string',
      'name__ie?': 'string',
      'name__nie?': 'string',
      'template_language__n?': 'string',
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

export const postExtrasExportTemplatesIndexHandler = defineHandler({
  json: { '~standard': WritableExportTemplateSchema['~standard'] },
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
  json: { '~standard': WritableExportTemplateSchema['~standard'] },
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
  json: { '~standard': WritableExportTemplateSchema['~standard'] },
  response: { '~standard': ExportTemplateSchema['~standard'] },
})

export const getExtrasGraphsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'type?': 'string',
      'name?': 'string',
      'template_language?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'type__n?': 'string',
      'name__n?': 'string',
      'name__ic?': 'string',
      'name__nic?': 'string',
      'name__iew?': 'string',
      'name__niew?': 'string',
      'name__isw?': 'string',
      'name__nisw?': 'string',
      'name__ie?': 'string',
      'name__nie?': 'string',
      'template_language__n?': 'string',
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
      results: type(GraphSchema).array(),
    })['~standard'],
  },
})

export const postExtrasGraphsIndexHandler = defineHandler({
  json: { '~standard': GraphSchema['~standard'] },
  response: { '~standard': GraphSchema['~standard'] },
})

export const getExtrasGraphsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GraphSchema['~standard'] },
})

export const putExtrasGraphsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': GraphSchema['~standard'] },
  response: { '~standard': GraphSchema['~standard'] },
})

export const deleteExtrasGraphsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchExtrasGraphsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': GraphSchema['~standard'] },
  response: { '~standard': GraphSchema['~standard'] },
})

export const getExtrasImageAttachmentsIndexHandler = defineHandler({
  query: {
    '~standard': type({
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

export const postExtrasImageAttachmentsIndexHandler = defineHandler({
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

export const getExtrasObjectChangesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'user?': 'string',
      'user_name?': 'string',
      'request_id?': 'string',
      'action?': 'string',
      'changed_object_type?': 'string',
      'changed_object_id?': 'string',
      'object_repr?': 'string',
      'q?': 'string',
      'time?': 'string',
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
      'action__n?': 'string',
      'changed_object_type__n?': 'string',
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
      'color__n?': 'string',
      'color__ic?': 'string',
      'color__nic?': 'string',
      'color__iew?': 'string',
      'color__niew?': 'string',
      'color__isw?': 'string',
      'color__nisw?': 'string',
      'color__ie?': 'string',
      'color__nie?': 'string',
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

export const postExtrasTagsIndexHandler = defineHandler({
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

export const getIpamAggregatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'date_added?': 'string',
      'created?': 'string',
      'created__gte?': 'string',
      'created__lte?': 'string',
      'last_updated?': 'string',
      'last_updated__gte?': 'string',
      'last_updated__lte?': 'string',
      'q?': 'string',
      'family?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'prefix?': 'string',
      'rir_id?': 'string',
      'rir?': 'string',
      'tag?': 'string',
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
      'rir_id__n?': 'string',
      'rir__n?': 'string',
      'tag__n?': 'string',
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

export const postIpamAggregatesIndexHandler = defineHandler({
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

export const getIpamIpAddressesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'dns_name?': 'string',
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
      'device?': 'string',
      'device_id?': 'string',
      'virtual_machine_id?': 'string',
      'virtual_machine?': 'string',
      'interface?': 'string',
      'interface_id?': 'string',
      'assigned_to_interface?': 'string',
      'status?': 'string',
      'role?': 'string',
      'tag?': 'string',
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
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'vrf_id__n?': 'string',
      'vrf__n?': 'string',
      'virtual_machine_id__n?': 'string',
      'virtual_machine__n?': 'string',
      'interface__n?': 'string',
      'interface_id__n?': 'string',
      'status__n?': 'string',
      'role__n?': 'string',
      'tag__n?': 'string',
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

export const postIpamIpAddressesIndexHandler = defineHandler({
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

export const getIpamPrefixesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'is_pool?': 'string',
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
      'mask_length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vrf_id?': 'string',
      'vrf?': 'string',
      'region_id?': 'string',
      'region?': 'string',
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
      'tag?': 'string',
      'id__n?': 'string',
      'id__lte?': 'string',
      'id__lt?': 'string',
      'id__gte?': 'string',
      'id__gt?': 'string',
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'vrf_id__n?': 'string',
      'vrf__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'vlan_id__n?': 'string',
      'role_id__n?': 'string',
      'role__n?': 'string',
      'status__n?': 'string',
      'tag__n?': 'string',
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

export const postIpamPrefixesIndexHandler = defineHandler({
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
  response: { '~standard': type(AvailableIPSchema).array()['~standard'] },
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
  json: { '~standard': WritablePrefixSchema['~standard'] },
  response: { '~standard': type(AvailablePrefixSchema).array()['~standard'] },
})

export const getIpamRirsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'is_private?': 'string',
      'description?': 'string',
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
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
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

export const postIpamRirsIndexHandler = defineHandler({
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

export const postIpamRolesIndexHandler = defineHandler({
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

export const getIpamServicesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'protocol?': 'string',
      'port?': 'string',
      'created?': 'string',
      'created__gte?': 'string',
      'created__lte?': 'string',
      'last_updated?': 'string',
      'last_updated__gte?': 'string',
      'last_updated__lte?': 'string',
      'q?': 'string',
      'device_id?': 'string',
      'device?': 'string',
      'virtual_machine_id?': 'string',
      'virtual_machine?': 'string',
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
      'protocol__n?': 'string',
      'port__n?': 'string',
      'port__lte?': 'string',
      'port__lt?': 'string',
      'port__gte?': 'string',
      'port__gt?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'virtual_machine_id__n?': 'string',
      'virtual_machine__n?': 'string',
      'tag__n?': 'string',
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

export const postIpamServicesIndexHandler = defineHandler({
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
      'description?': 'string',
      'q?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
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
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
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

export const postIpamVlanGroupsIndexHandler = defineHandler({
  json: { '~standard': WritableVLANGroupSchema['~standard'] },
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
  json: { '~standard': WritableVLANGroupSchema['~standard'] },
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
  json: { '~standard': WritableVLANGroupSchema['~standard'] },
  response: { '~standard': VLANGroupSchema['~standard'] },
})

export const getIpamVlansIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'vid?': 'string',
      'name?': 'string',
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
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'group_id?': 'string',
      'group?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'status?': 'string',
      'tag?': 'string',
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
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'group_id__n?': 'string',
      'group__n?': 'string',
      'role_id__n?': 'string',
      'role__n?': 'string',
      'status__n?': 'string',
      'tag__n?': 'string',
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

export const postIpamVlansIndexHandler = defineHandler({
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
      'rd__n?': 'string',
      'rd__ic?': 'string',
      'rd__nic?': 'string',
      'rd__iew?': 'string',
      'rd__niew?': 'string',
      'rd__isw?': 'string',
      'rd__nisw?': 'string',
      'rd__ie?': 'string',
      'rd__nie?': 'string',
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'tag__n?': 'string',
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

export const postIpamVrfsIndexHandler = defineHandler({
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

export const getSecretsGenerateRsaKeyPairIndexHandler = defineHandler({})

export const postSecretsGetSessionKeyIndexHandler = defineHandler({})

export const getSecretsSecretRolesIndexHandler = defineHandler({
  query: {
    '~standard': type({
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
      results: type(SecretRoleSchema).array(),
    })['~standard'],
  },
})

export const postSecretsSecretRolesIndexHandler = defineHandler({
  json: { '~standard': SecretRoleSchema['~standard'] },
  response: { '~standard': SecretRoleSchema['~standard'] },
})

export const getSecretsSecretRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SecretRoleSchema['~standard'] },
})

export const putSecretsSecretRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SecretRoleSchema['~standard'] },
  response: { '~standard': SecretRoleSchema['~standard'] },
})

export const deleteSecretsSecretRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchSecretsSecretRolesIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SecretRoleSchema['~standard'] },
  response: { '~standard': SecretRoleSchema['~standard'] },
})

export const getSecretsSecretsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'created?': 'string',
      'created__gte?': 'string',
      'created__lte?': 'string',
      'last_updated?': 'string',
      'last_updated__gte?': 'string',
      'last_updated__lte?': 'string',
      'q?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'device_id?': 'string',
      'device?': 'string',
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
      'role_id__n?': 'string',
      'role__n?': 'string',
      'device_id__n?': 'string',
      'device__n?': 'string',
      'tag__n?': 'string',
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
      results: type(SecretSchema).array(),
    })['~standard'],
  },
})

export const postSecretsSecretsIndexHandler = defineHandler({
  json: { '~standard': WritableSecretSchema['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const getSecretsSecretsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SecretSchema['~standard'] },
})

export const putSecretsSecretsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableSecretSchema['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const deleteSecretsSecretsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchSecretsSecretsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WritableSecretSchema['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const getTenancyTenantGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'description?': 'string',
      'q?': 'string',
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
      'slug__n?': 'string',
      'slug__ic?': 'string',
      'slug__nic?': 'string',
      'slug__iew?': 'string',
      'slug__niew?': 'string',
      'slug__isw?': 'string',
      'slug__nisw?': 'string',
      'slug__ie?': 'string',
      'slug__nie?': 'string',
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
      'parent_id__n?': 'string',
      'parent__n?': 'string',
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

export const postTenancyTenantGroupsIndexHandler = defineHandler({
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
      'created?': 'string',
      'created__gte?': 'string',
      'created__lte?': 'string',
      'last_updated?': 'string',
      'last_updated__gte?': 'string',
      'last_updated__lte?': 'string',
      'q?': 'string',
      'group_id?': 'string',
      'group?': 'string',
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
      'group_id__n?': 'string',
      'group__n?': 'string',
      'tag__n?': 'string',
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

export const postTenancyTenantsIndexHandler = defineHandler({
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

export const getVirtualizationClusterGroupsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'description?': 'string',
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
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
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

export const postVirtualizationClusterGroupsIndexHandler = defineHandler({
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
      'description__n?': 'string',
      'description__ic?': 'string',
      'description__nic?': 'string',
      'description__iew?': 'string',
      'description__niew?': 'string',
      'description__isw?': 'string',
      'description__nisw?': 'string',
      'description__ie?': 'string',
      'description__nie?': 'string',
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

export const postVirtualizationClusterTypesIndexHandler = defineHandler({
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
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'group_id?': 'string',
      'group?': 'string',
      'type_id?': 'string',
      'type?': 'string',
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
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
      'group_id__n?': 'string',
      'group__n?': 'string',
      'type_id__n?': 'string',
      'type__n?': 'string',
      'tag__n?': 'string',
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

export const postVirtualizationClustersIndexHandler = defineHandler({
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
      'q?': 'string',
      'virtual_machine_id?': 'string',
      'virtual_machine?': 'string',
      'mac_address?': 'string',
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
      'mtu__n?': 'string',
      'mtu__lte?': 'string',
      'mtu__lt?': 'string',
      'mtu__gte?': 'string',
      'mtu__gt?': 'string',
      'virtual_machine_id__n?': 'string',
      'virtual_machine__n?': 'string',
      'mac_address__n?': 'string',
      'mac_address__ic?': 'string',
      'mac_address__nic?': 'string',
      'mac_address__iew?': 'string',
      'mac_address__niew?': 'string',
      'mac_address__isw?': 'string',
      'mac_address__nisw?': 'string',
      'mac_address__ie?': 'string',
      'mac_address__nie?': 'string',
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
      results: type(VirtualMachineInterfaceSchema).array(),
    })['~standard'],
  },
})

export const postVirtualizationInterfacesIndexHandler = defineHandler({
  json: { '~standard': WritableVirtualMachineInterfaceSchema['~standard'] },
  response: { '~standard': VirtualMachineInterfaceSchema['~standard'] },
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
  response: { '~standard': VirtualMachineInterfaceSchema['~standard'] },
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
  json: { '~standard': WritableVirtualMachineInterfaceSchema['~standard'] },
  response: { '~standard': VirtualMachineInterfaceSchema['~standard'] },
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
  json: { '~standard': WritableVirtualMachineInterfaceSchema['~standard'] },
  response: { '~standard': VirtualMachineInterfaceSchema['~standard'] },
})

export const getVirtualizationVirtualMachinesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'cluster?': 'string',
      'vcpus?': 'string',
      'memory?': 'string',
      'disk?': 'string',
      'local_context_data?': 'string',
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
      'status?': 'string',
      'cluster_group_id?': 'string',
      'cluster_group?': 'string',
      'cluster_type_id?': 'string',
      'cluster_type?': 'string',
      'cluster_id?': 'string',
      'region_id?': 'string',
      'region?': 'string',
      'site_id?': 'string',
      'site?': 'string',
      'role_id?': 'string',
      'role?': 'string',
      'platform_id?': 'string',
      'platform?': 'string',
      'mac_address?': 'string',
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
      'tenant_group_id__n?': 'string',
      'tenant_group__n?': 'string',
      'tenant_id__n?': 'string',
      'tenant__n?': 'string',
      'status__n?': 'string',
      'cluster_group_id__n?': 'string',
      'cluster_group__n?': 'string',
      'cluster_type_id__n?': 'string',
      'cluster_type__n?': 'string',
      'cluster_id__n?': 'string',
      'region_id__n?': 'string',
      'region__n?': 'string',
      'site_id__n?': 'string',
      'site__n?': 'string',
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
      'tag__n?': 'string',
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

export const postVirtualizationVirtualMachinesIndexHandler = defineHandler({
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
