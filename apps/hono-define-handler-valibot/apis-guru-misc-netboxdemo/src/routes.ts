import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NestedRIRSchema = v.object({
  aggregate_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRIR = v.InferOutput<typeof NestedRIRSchema>

export const AggregateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  date_added: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  family: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['IPv4', 'IPv6']),
        value: v.union([v.literal(4), v.literal(6)]),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prefix: v.string(),
  rir: NestedRIRSchema,
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type Aggregate = v.InferOutput<typeof AggregateSchema>

export const NestedVRFSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rd: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
      v.description('Unique route distinguisher (as defined in RFC 4364)'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedVRF = v.InferOutput<typeof NestedVRFSchema>

export const AvailableIPSchema = v.partial(
  v.object({
    address: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    family: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    vrf: NestedVRFSchema,
  }),
)

export type AvailableIP = v.InferOutput<typeof AvailableIPSchema>

export const AvailablePrefixSchema = v.partial(
  v.object({
    family: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    prefix: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    vrf: NestedVRFSchema,
  }),
)

export type AvailablePrefix = v.InferOutput<typeof AvailablePrefixSchema>

export const CableSchema = v.object({
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  length: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)))),
  length_unit: v.optional(
    v.object({
      label: v.picklist(['Meters', 'Centimeters', 'Feet', 'Inches']),
      value: v.picklist(['m', 'cm', 'ft', 'in']),
    }),
  ),
  status: v.optional(
    v.object({
      label: v.picklist(['Connected', 'Planned', 'Decommissioning']),
      value: v.picklist(['connected', 'planned', 'decommissioning']),
    }),
  ),
  termination_a: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  termination_a_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  termination_a_type: v.string(),
  termination_b: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  termination_b_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  termination_b_type: v.string(),
  type: v.optional(
    v.picklist([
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
    ]),
  ),
})

export type Cable = v.InferOutput<typeof CableSchema>

export const NestedProviderSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedProvider = v.InferOutput<typeof NestedProviderSchema>

export const NestedTenantSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedTenant = v.InferOutput<typeof NestedTenantSchema>

export const NestedDeviceSchema = v.partial(
  v.object({
    display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
)

export type NestedDevice = v.InferOutput<typeof NestedDeviceSchema>

export const NestedInterfaceSchema = v.object({
  cable: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  device: v.optional(NestedDeviceSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedInterface = v.InferOutput<typeof NestedInterfaceSchema>

export const NestedSiteSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedSite = v.InferOutput<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = v.object({
  connected_endpoint: NestedInterfaceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  port_speed: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  site: NestedSiteSchema,
  upstream_speed: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('Upstream speed, if different from port speed'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
})

export type CircuitCircuitTermination = v.InferOutput<typeof CircuitCircuitTerminationSchema>

export const NestedCircuitTypeSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedCircuitType = v.InferOutput<typeof NestedCircuitTypeSchema>

export const CircuitSchema = v.object({
  cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  comments: v.optional(v.string()),
  commit_rate: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  install_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  provider: NestedProviderSchema,
  status: v.optional(
    v.object({
      label: v.picklist([
        'Planned',
        'Provisioning',
        'Active',
        'Offline',
        'Deprovisioning',
        'Decommissioned',
      ]),
      value: v.picklist([
        'planned',
        'provisioning',
        'active',
        'offline',
        'deprovisioning',
        'decommissioned',
      ]),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  termination_a: v.optional(CircuitCircuitTerminationSchema),
  termination_z: v.optional(CircuitCircuitTerminationSchema),
  type: NestedCircuitTypeSchema,
})

export type Circuit = v.InferOutput<typeof CircuitSchema>

export const NestedCableSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    label: v.pipe(v.string(), v.maxCodePoints(100)),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
)

export type NestedCable = v.InferOutput<typeof NestedCableSchema>

export const NestedCircuitSchema = v.object({
  cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedCircuit = v.InferOutput<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = v.object({
  cable: v.optional(NestedCableSchema),
  circuit: NestedCircuitSchema,
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  port_speed: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  pp_info: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  site: NestedSiteSchema,
  term_side: v.picklist(['A', 'Z']),
  upstream_speed: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('Upstream speed, if different from port speed'),
    ),
  ),
  xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
})

export type CircuitTermination = v.InferOutput<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type CircuitType = v.InferOutput<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedClusterGroup = v.InferOutput<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedClusterType = v.InferOutput<typeof NestedClusterTypeSchema>

export const ClusterSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  group: v.optional(NestedClusterGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  site: v.optional(NestedSiteSchema),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  type: NestedClusterTypeSchema,
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const ClusterGroupSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type ClusterGroup = v.InferOutput<typeof ClusterGroupSchema>

export const ClusterTypeSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type ClusterType = v.InferOutput<typeof ClusterTypeSchema>

export const NestedClusterSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type NestedCluster = v.InferOutput<typeof NestedClusterSchema>

export const NestedPlatformSchema = v.object({
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type NestedPlatform = v.InferOutput<typeof NestedPlatformSchema>

export const NestedRegionSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRegion = v.InferOutput<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = v.object({
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type NestedDeviceRole = v.InferOutput<typeof NestedDeviceRoleSchema>

export const NestedTenantGroupSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tenant_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedTenantGroup = v.InferOutput<typeof NestedTenantGroupSchema>

export const ConfigContextSchema = v.object({
  cluster_groups: v.optional(
    v.pipe(
      v.array(NestedClusterGroupSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  clusters: v.optional(
    v.pipe(
      v.array(NestedClusterSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  data: v.string(),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_active: v.optional(v.boolean()),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  platforms: v.optional(
    v.pipe(
      v.array(NestedPlatformSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  regions: v.optional(
    v.pipe(
      v.array(NestedRegionSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.array(NestedDeviceRoleSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  sites: v.optional(
    v.pipe(
      v.array(NestedSiteSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/))),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tenant_groups: v.optional(
    v.pipe(
      v.array(NestedTenantGroupSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tenants: v.optional(
    v.pipe(
      v.array(NestedTenantSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type ConfigContext = v.InferOutput<typeof ConfigContextSchema>

export const ConsolePortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsolePort = v.InferOutput<typeof ConsolePortSchema>

export const NestedManufacturerSchema = v.object({
  devicetype_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedManufacturer = v.InferOutput<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = v.object({
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(NestedManufacturerSchema),
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedDeviceType = v.InferOutput<typeof NestedDeviceTypeSchema>

export const ConsolePortTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsolePortTemplate = v.InferOutput<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsoleServerPort = v.InferOutput<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsoleServerPortTemplate = v.InferOutput<typeof ConsoleServerPortTemplateSchema>

export const NestedIPAddressSchema = v.object({
  address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedIPAddress = v.InferOutput<typeof NestedIPAddressSchema>

export const NestedRackSchema = v.object({
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRack = v.InferOutput<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  master: NestedDeviceSchema,
  member_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedVirtualChassis = v.InferOutput<typeof NestedVirtualChassisSchema>

export const DeviceSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this device'),
    ),
  ),
  cluster: v.optional(NestedClusterSchema),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  face: v.optional(
    v.object({ label: v.picklist(['Front', 'Rear']), value: v.picklist(['front', 'rear']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.string())),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  parent_device: v.optional(NestedDeviceSchema),
  platform: v.optional(NestedPlatformSchema),
  position: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('The lowest-numbered unit occupied by the device'),
    ),
  ),
  primary_ip: v.optional(NestedIPAddressSchema),
  primary_ip4: v.optional(NestedIPAddressSchema),
  primary_ip6: v.optional(NestedIPAddressSchema),
  rack: v.optional(NestedRackSchema),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  site: NestedSiteSchema,
  status: v.optional(
    v.object({
      label: v.picklist([
        'Offline',
        'Active',
        'Planned',
        'Staged',
        'Failed',
        'Inventory',
        'Decommissioning',
      ]),
      value: v.picklist([
        'offline',
        'active',
        'planned',
        'staged',
        'failed',
        'inventory',
        'decommissioning',
      ]),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vc_position: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  vc_priority: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  virtual_chassis: v.optional(NestedVirtualChassisSchema),
})

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceBaySchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  installed_device: v.optional(NestedDeviceSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type DeviceBay = v.InferOutput<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type DeviceBayTemplate = v.InferOutput<typeof DeviceBayTemplateSchema>

export const NestedVLANSchema = v.object({
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
})

export type NestedVLAN = v.InferOutput<typeof NestedVLANSchema>

export const DeviceInterfaceSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  count_ipaddresses: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  lag: v.optional(NestedInterfaceSchema),
  mac_address: v.optional(v.nullable(v.string())),
  mgmt_only: v.optional(
    v.pipe(v.boolean(), v.description('This interface is used only for out-of-band management')),
  ),
  mode: v.optional(
    v.object({
      label: v.picklist(['Access', 'Tagged', 'Tagged (All)']),
      value: v.picklist(['access', 'tagged', 'tagged-all']),
    }),
  ),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(NestedVLANSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.object({
    label: v.picklist([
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
    ]),
    value: v.picklist([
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
    ]),
  }),
  untagged_vlan: v.optional(NestedVLANSchema),
})

export type DeviceInterface = v.InferOutput<typeof DeviceInterfaceSchema>

export const DeviceNAPALMSchema = v.object({ method: v.record(v.string(), v.string()) })

export type DeviceNAPALM = v.InferOutput<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vm_role: v.optional(
    v.pipe(v.boolean(), v.description('Virtual machines may be assigned to this role')),
  ),
})

export type DeviceRole = v.InferOutput<typeof DeviceRoleSchema>

export const DeviceTypeSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  front_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_full_depth: v.optional(
    v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: NestedManufacturerSchema,
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  part_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Discrete part number (optional)'),
    ),
  ),
  rear_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  subdevice_role: v.optional(
    v.object({ label: v.picklist(['Parent', 'Child']), value: v.picklist(['parent', 'child']) }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  u_height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this device'),
    ),
  ),
  cluster: v.optional(NestedClusterSchema),
  comments: v.optional(v.string()),
  config_context: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  face: v.optional(
    v.object({ label: v.picklist(['Front', 'Rear']), value: v.picklist(['front', 'rear']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.string())),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  parent_device: v.optional(NestedDeviceSchema),
  platform: v.optional(NestedPlatformSchema),
  position: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('The lowest-numbered unit occupied by the device'),
    ),
  ),
  primary_ip: v.optional(NestedIPAddressSchema),
  primary_ip4: v.optional(NestedIPAddressSchema),
  primary_ip6: v.optional(NestedIPAddressSchema),
  rack: v.optional(NestedRackSchema),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  site: NestedSiteSchema,
  status: v.optional(
    v.object({
      label: v.picklist([
        'Offline',
        'Active',
        'Planned',
        'Staged',
        'Failed',
        'Inventory',
        'Decommissioning',
      ]),
      value: v.picklist([
        'offline',
        'active',
        'planned',
        'staged',
        'failed',
        'inventory',
        'decommissioning',
      ]),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vc_position: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  vc_priority: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  virtual_chassis: v.optional(NestedVirtualChassisSchema),
})

export type DeviceWithConfigContext = v.InferOutput<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = v.object({
  content_type: v.string(),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  file_extension: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(15)),
      v.description('Extension to append to the rendered filename'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mime_type: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Defaults to <code>text/plain</code>'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  template_code: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    ),
  ),
  template_language: v.optional(
    v.object({ label: v.picklist(['Django', 'Jinja2']), value: v.picklist(['django', 'jinja2']) }),
    { label: 'Jinja2', value: 'jinja2' },
  ),
})

export type ExportTemplate = v.InferOutput<typeof ExportTemplateSchema>

export const FrontPortRearPortSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type FrontPortRearPort = v.InferOutput<typeof FrontPortRearPortSchema>

export const FrontPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  rear_port: FrontPortRearPortSchema,
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.object({
    label: v.picklist([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: v.picklist([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type FrontPort = v.InferOutput<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRearPortTemplate = v.InferOutput<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  rear_port: NestedRearPortTemplateSchema,
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
  type: v.object({
    label: v.picklist([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: v.picklist([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type FrontPortTemplate = v.InferOutput<typeof FrontPortTemplateSchema>

export const GraphSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  link: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  source: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  template_language: v.optional(v.picklist(['django', 'jinja2'])),
  type: v.string(),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type Graph = v.InferOutput<typeof GraphSchema>

export const NestedVirtualMachineSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedVirtualMachine = v.InferOutput<typeof NestedVirtualMachineSchema>

export const IPAddressInterfaceSchema = v.object({
  device: v.optional(NestedDeviceSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  virtual_machine: v.optional(NestedVirtualMachineSchema),
})

export type IPAddressInterface = v.InferOutput<typeof IPAddressInterfaceSchema>

export const IPAddressSchema = v.object({
  address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  dns_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9A-Za-z._-]+$/), v.maxCodePoints(255)),
      v.description('Hostname or FQDN (not case-sensitive)'),
    ),
  ),
  family: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['IPv4', 'IPv6']),
        value: v.union([v.literal(4), v.literal(6)]),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  interface: v.optional(IPAddressInterfaceSchema),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  nat_inside: v.optional(NestedIPAddressSchema),
  nat_outside: v.optional(NestedIPAddressSchema),
  role: v.optional(
    v.object({
      label: v.picklist([
        'Loopback',
        'Secondary',
        'Anycast',
        'VIP',
        'VRRP',
        'HSRP',
        'GLBP',
        'CARP',
      ]),
      value: v.picklist([
        'loopback',
        'secondary',
        'anycast',
        'vip',
        'vrrp',
        'hsrp',
        'glbp',
        'carp',
      ]),
    }),
  ),
  status: v.optional(
    v.object({
      label: v.picklist(['Active', 'Reserved', 'Deprecated', 'DHCP']),
      value: v.picklist(['active', 'reserved', 'deprecated', 'dhcp']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vrf: v.optional(NestedVRFSchema),
})

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const ImageAttachmentSchema = v.object({
  content_type: v.string(),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  image_height: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
  image_width: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  parent: v.optional(v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true }))),
})

export type ImageAttachment = v.InferOutput<typeof ImageAttachmentSchema>

export const InterfaceConnectionSchema = v.object({
  connection_status: v.optional(
    v.object({
      label: v.picklist(['Not Connected', 'Connected']),
      value: v.nullable(v.union([v.literal(false), v.literal(true)])),
    }),
  ),
  interface_a: v.optional(NestedInterfaceSchema),
  interface_b: NestedInterfaceSchema,
})

export type InterfaceConnection = v.InferOutput<typeof InterfaceConnectionSchema>

export const InterfaceTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mgmt_only: v.optional(v.boolean()),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  type: v.object({
    label: v.picklist([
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
    ]),
    value: v.picklist([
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
    ]),
  }),
})

export type InterfaceTemplate = v.InferOutput<typeof InterfaceTemplateSchema>

export const InventoryItemSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this item'),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  discovered: v.optional(
    v.pipe(v.boolean(), v.description('This item was automatically discovered')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(NestedManufacturerSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  part_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Manufacturer-assigned part identifier'),
    ),
  ),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type InventoryItem = v.InferOutput<typeof InventoryItemSchema>

export const ManufacturerSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  devicetype_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  inventoryitem_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  platform_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type Manufacturer = v.InferOutput<typeof ManufacturerSchema>

export const NestedPowerPanelSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedPowerPanel = v.InferOutput<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = v.object({
  cable: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  device: v.optional(NestedDeviceSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedPowerPort = v.InferOutput<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedPowerPortTemplate = v.InferOutput<typeof NestedPowerPortTemplateSchema>

export const NestedRackGroupSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRackGroup = v.InferOutput<typeof NestedRackGroupSchema>

export const NestedRackRoleSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRackRole = v.InferOutput<typeof NestedRackRoleSchema>

export const NestedRoleSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type NestedRole = v.InferOutput<typeof NestedRoleSchema>

export const NestedSecretRoleSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  secret_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedSecretRole = v.InferOutput<typeof NestedSecretRoleSchema>

export const NestedUserSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  username: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  ),
})

export type NestedUser = v.InferOutput<typeof NestedUserSchema>

export const NestedVLANGroupSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type NestedVLANGroup = v.InferOutput<typeof NestedVLANGroupSchema>

export const ObjectChangeSchema = v.object({
  action: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Created', 'Updated', 'Deleted']),
        value: v.picklist(['create', 'update', 'delete']),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  changed_object: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nSerialize a nested representation of the changed object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  changed_object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  changed_object_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  object_data: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  request_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  user: v.optional(NestedUserSchema),
  user_name: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
})

export type ObjectChange = v.InferOutput<typeof ObjectChangeSchema>

export const PlatformSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(NestedManufacturerSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  napalm_args: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Additional arguments to pass when initiating the NAPALM driver (JSON format)'),
    ),
  ),
  napalm_driver: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('The name of the NAPALM driver to use when interacting with devices'),
    ),
  ),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type Platform = v.InferOutput<typeof PlatformSchema>

export const PowerFeedSchema = v.object({
  amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  max_utilization: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum permissible draw (percentage)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  phase: v.optional(
    v.object({
      label: v.picklist(['Single phase', 'Three-phase']),
      value: v.picklist(['single-phase', 'three-phase']),
    }),
    { label: 'Single phase', value: 'single-phase' },
  ),
  power_panel: NestedPowerPanelSchema,
  rack: v.optional(NestedRackSchema),
  status: v.optional(
    v.object({
      label: v.picklist(['Offline', 'Active', 'Planned', 'Failed']),
      value: v.picklist(['offline', 'active', 'planned', 'failed']),
    }),
    { label: 'Active', value: 'active' },
  ),
  supply: v.optional(
    v.object({ label: v.picklist(['AC', 'DC']), value: v.picklist(['ac', 'dc']) }),
    { label: 'AC', value: 'ac' },
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.object({
      label: v.picklist(['Primary', 'Redundant']),
      value: v.picklist(['primary', 'redundant']),
    }),
    { label: 'Primary', value: 'primary' },
  ),
  voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
})

export type PowerFeed = v.InferOutput<typeof PowerFeedSchema>

export const PowerOutletSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  feed_leg: v.optional(
    v.object({ label: v.picklist(['A', 'B', 'C']), value: v.picklist(['A', 'B', 'C']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  power_port: v.optional(NestedPowerPortSchema),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.object({
      label: v.picklist([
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
      ]),
      value: v.picklist([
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
      ]),
    }),
  ),
})

export type PowerOutlet = v.InferOutput<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  feed_leg: v.optional(
    v.object({ label: v.picklist(['A', 'B', 'C']), value: v.picklist(['A', 'B', 'C']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  power_port: v.optional(NestedPowerPortTemplateSchema),
  type: v.optional(
    v.object({
      label: v.picklist([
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
      ]),
      value: v.picklist([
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
      ]),
    }),
  ),
})

export type PowerOutletTemplate = v.InferOutput<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  rack_group: v.optional(NestedRackGroupSchema),
  site: NestedSiteSchema,
})

export type PowerPanel = v.InferOutput<typeof PowerPanelSchema>

export const PowerPortSchema = v.object({
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.object({
      label: v.picklist([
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
      ]),
      value: v.picklist([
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
      ]),
    }),
  ),
})

export type PowerPort = v.InferOutput<typeof PowerPortSchema>

export const PowerPortTemplateSchema = v.object({
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.object({
      label: v.picklist([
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
      ]),
      value: v.picklist([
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
      ]),
    }),
  ),
})

export type PowerPortTemplate = v.InferOutput<typeof PowerPortTemplateSchema>

export const PrefixSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  family: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['IPv4', 'IPv6']),
        value: v.union([v.literal(4), v.literal(6)]),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_pool: v.optional(
    v.pipe(v.boolean(), v.description('All IP addresses within this prefix are considered usable')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prefix: v.pipe(v.string(), v.description('IPv4 or IPv6 network with mask')),
  role: v.optional(NestedRoleSchema),
  site: v.optional(NestedSiteSchema),
  status: v.optional(
    v.object({
      label: v.picklist(['Container', 'Active', 'Reserved', 'Deprecated']),
      value: v.picklist(['container', 'active', 'reserved', 'deprecated']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vlan: v.optional(NestedVLANSchema),
  vrf: v.optional(NestedVRFSchema),
})

export type Prefix = v.InferOutput<typeof PrefixSchema>

export const ProviderSchema = v.object({
  account: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
  admin_contact: v.optional(v.string()),
  asn: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
      v.description('32-bit autonomous system number'),
    ),
  ),
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  noc_contact: v.optional(v.string()),
  portal_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type Provider = v.InferOutput<typeof ProviderSchema>

export const RIRSchema = v.object({
  aggregate_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_private: v.optional(
    v.pipe(v.boolean(), v.description('IP space managed by this RIR is considered private')),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type RIR = v.InferOutput<typeof RIRSchema>

export const RackSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this rack'),
    ),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  desc_units: v.optional(v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom'))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  facility_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('Locally-assigned identifier'),
    ),
  ),
  group: v.optional(NestedRackGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  outer_depth: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Outer dimension of rack (depth)'),
    ),
  ),
  outer_unit: v.optional(
    v.object({ label: v.picklist(['Millimeters', 'Inches']), value: v.picklist(['mm', 'in']) }),
  ),
  outer_width: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Outer dimension of rack (width)'),
    ),
  ),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  role: v.optional(NestedRackRoleSchema),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  site: NestedSiteSchema,
  status: v.optional(
    v.object({
      label: v.picklist(['Reserved', 'Available', 'Planned', 'Active', 'Deprecated']),
      value: v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  type: v.optional(
    v.object({
      label: v.picklist([
        '2-post frame',
        '4-post frame',
        '4-post cabinet',
        'Wall-mounted frame',
        'Wall-mounted cabinet',
      ]),
      value: v.picklist([
        '2-post-frame',
        '4-post-frame',
        '4-post-cabinet',
        'wall-frame',
        'wall-cabinet',
      ]),
    }),
  ),
  u_height: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Height in rack units'),
    ),
  ),
  width: v.optional(
    v.object({
      label: v.picklist(['10 inches', '19 inches', '21 inches', '23 inches']),
      value: v.union([v.literal(10), v.literal(19), v.literal(21), v.literal(23)]),
    }),
  ),
})

export type Rack = v.InferOutput<typeof RackSchema>

export const RackGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(NestedRackGroupSchema),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site: NestedSiteSchema,
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type RackGroup = v.InferOutput<typeof RackGroupSchema>

export const RackReservationSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack: NestedRackSchema,
  tenant: v.optional(NestedTenantSchema),
  units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  user: NestedUserSchema,
})

export type RackReservation = v.InferOutput<typeof RackReservationSchema>

export const RackRoleSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type RackRole = v.InferOutput<typeof RackRoleSchema>

export const RackUnitSchema = v.partial(
  v.object({
    device: NestedDeviceSchema,
    face: v.pipe(
      v.object({ label: v.picklist(['Front', 'Rear']), value: v.picklist(['front', 'rear']) }),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  }),
)

export type RackUnit = v.InferOutput<typeof RackUnitSchema>

export const RearPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.object({
    label: v.picklist([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: v.picklist([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type RearPort = v.InferOutput<typeof RearPortSchema>

export const RearPortTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
  type: v.object({
    label: v.picklist([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: v.picklist([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type RearPortTemplate = v.InferOutput<typeof RearPortTemplateSchema>

export const RegionSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(NestedRegionSchema),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type Region = v.InferOutput<typeof RegionSchema>

export const RoleSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type Role = v.InferOutput<typeof RoleSchema>

export const SecretSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device: NestedDeviceSchema,
  hash: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  plaintext: v.pipe(v.string(), v.minCodePoints(1)),
  role: NestedSecretRoleSchema,
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type Secret = v.InferOutput<typeof SecretSchema>

export const SecretRoleSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  secret_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type SecretRole = v.InferOutput<typeof SecretRoleSchema>

export const ServiceSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.optional(NestedDeviceSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddresses: v.optional(
    v.pipe(
      v.array(NestedIPAddressSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  protocol: v.optional(
    v.object({ label: v.picklist(['TCP', 'UDP']), value: v.picklist(['tcp', 'udp']) }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  virtual_machine: v.optional(NestedVirtualMachineSchema),
})

export type Service = v.InferOutput<typeof ServiceSchema>

export const SiteSchema = v.object({
  asn: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
      v.description('32-bit autonomous system number'),
    ),
  ),
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  contact_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
  contact_name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  contact_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  facility: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Local facility ID or description'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  latitude: v.optional(v.pipe(v.nullable(v.string()), v.description('GPS coordinate (latitude)'))),
  longitude: v.optional(
    v.pipe(v.nullable(v.string()), v.description('GPS coordinate (longitude)')),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  region: v.optional(NestedRegionSchema),
  shipping_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  status: v.optional(
    v.object({
      label: v.picklist(['Active', 'Planned', 'Retired']),
      value: v.picklist(['active', 'planned', 'retired']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  time_zone: v.optional(v.string()),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type Site = v.InferOutput<typeof SiteSchema>

export const TagSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tagged_items: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type Tag = v.InferOutput<typeof TagSchema>

export const TenantSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  group: v.optional(NestedTenantGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  vrf_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type Tenant = v.InferOutput<typeof TenantSchema>

export const TenantGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(NestedTenantGroupSchema),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tenant_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type TenantGroup = v.InferOutput<typeof TenantGroupSchema>

export const VLANSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(NestedVLANGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  role: v.optional(NestedRoleSchema),
  site: v.optional(NestedSiteSchema),
  status: v.optional(
    v.object({
      label: v.picklist(['Active', 'Reserved', 'Deprecated']),
      value: v.picklist(['active', 'reserved', 'deprecated']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
})

export type VLAN = v.InferOutput<typeof VLANSchema>

export const VLANGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  site: v.optional(NestedSiteSchema),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type VLANGroup = v.InferOutput<typeof VLANGroupSchema>

export const VRFSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enforce_unique: v.optional(
    v.pipe(v.boolean(), v.description('Prevent duplicate prefixes/IP addresses within this VRF')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rd: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
      v.description('Unique route distinguisher (as defined in RFC 4364)'),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
})

export type VRF = v.InferOutput<typeof VRFSchema>

export const VirtualChassisSchema = v.object({
  domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  master: NestedDeviceSchema,
  member_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type VirtualChassis = v.InferOutput<typeof VirtualChassisSchema>

export const VirtualMachineInterfaceSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mac_address: v.optional(v.nullable(v.string())),
  mode: v.optional(
    v.object({
      label: v.picklist(['Access', 'Tagged', 'Tagged (All)']),
      value: v.picklist(['access', 'tagged', 'tagged-all']),
    }),
  ),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(NestedVLANSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(v.object({ label: v.literal('Virtual'), value: v.literal('virtual') }), {
    label: 'Virtual',
    value: 'virtual',
  }),
  untagged_vlan: v.optional(NestedVLANSchema),
  virtual_machine: NestedVirtualMachineSchema,
})

export type VirtualMachineInterface = v.InferOutput<typeof VirtualMachineInterfaceSchema>

export const VirtualMachineWithConfigContextSchema = v.object({
  cluster: NestedClusterSchema,
  comments: v.optional(v.string()),
  config_context: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  disk: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.string())),
  memory: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  platform: v.optional(NestedPlatformSchema),
  primary_ip: v.optional(NestedIPAddressSchema),
  primary_ip4: v.optional(NestedIPAddressSchema),
  primary_ip6: v.optional(NestedIPAddressSchema),
  role: v.optional(NestedDeviceRoleSchema),
  site: v.optional(NestedSiteSchema),
  status: v.optional(
    v.object({
      label: v.picklist(['Offline', 'Active', 'Planned', 'Staged', 'Failed', 'Decommissioning']),
      value: v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vcpus: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)))),
})

export type VirtualMachineWithConfigContext = v.InferOutput<
  typeof VirtualMachineWithConfigContextSchema
>

export const WritableAggregateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  date_added: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prefix: v.string(),
  rir: v.pipe(v.number(), v.integer()),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type WritableAggregate = v.InferOutput<typeof WritableAggregateSchema>

export const WritableAvailableIPSchema = v.partial(
  v.object({
    address: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    family: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  }),
)

export type WritableAvailableIP = v.InferOutput<typeof WritableAvailableIPSchema>

export const WritableCableSchema = v.object({
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  length: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)))),
  length_unit: v.optional(v.picklist(['m', 'cm', 'ft', 'in'])),
  status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
  termination_a: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  termination_a_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  termination_a_type: v.string(),
  termination_b: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  termination_b_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  termination_b_type: v.string(),
  type: v.optional(
    v.picklist([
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
    ]),
  ),
})

export type WritableCable = v.InferOutput<typeof WritableCableSchema>

export const WritableCircuitSchema = v.object({
  cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  comments: v.optional(v.string()),
  commit_rate: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  install_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  provider: v.pipe(v.number(), v.integer()),
  status: v.optional(
    v.picklist([
      'planned',
      'provisioning',
      'active',
      'offline',
      'deprovisioning',
      'decommissioned',
    ]),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  termination_a: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  termination_z: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.pipe(v.number(), v.integer()),
})

export type WritableCircuit = v.InferOutput<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = v.object({
  cable: v.optional(NestedCableSchema),
  circuit: v.pipe(v.number(), v.integer()),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  port_speed: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  pp_info: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  site: v.pipe(v.number(), v.integer()),
  term_side: v.picklist(['A', 'Z']),
  upstream_speed: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('Upstream speed, if different from port speed'),
    ),
  ),
  xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
})

export type WritableCircuitTermination = v.InferOutput<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.pipe(v.number(), v.integer()),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type WritableCluster = v.InferOutput<typeof WritableClusterSchema>

export const WritableConfigContextSchema = v.object({
  cluster_groups: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  clusters: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  data: v.string(),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_active: v.optional(v.boolean()),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  platforms: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  regions: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  sites: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/))),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tenant_groups: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tenants: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type WritableConfigContext = v.InferOutput<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.pipe(
      v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
      v.description('Physical port type'),
    ),
  ),
})

export type WritableConsolePort = v.InferOutput<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.picklist([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'other',
    ]),
  ),
})

export type WritableConsolePortTemplate = v.InferOutput<typeof WritableConsolePortTemplateSchema>

export const WritableConsoleServerPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.pipe(
      v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
      v.description('Physical port type'),
    ),
  ),
})

export type WritableConsoleServerPort = v.InferOutput<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.picklist([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'other',
    ]),
  ),
})

export type WritableConsoleServerPortTemplate = v.InferOutput<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableDeviceBaySchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type WritableDeviceBay = v.InferOutput<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type WritableDeviceBayTemplate = v.InferOutput<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceInterfaceSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  count_ipaddresses: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  lag: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  mac_address: v.optional(v.nullable(v.string())),
  mgmt_only: v.optional(
    v.pipe(v.boolean(), v.description('This interface is used only for out-of-band management')),
  ),
  mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.picklist([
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
  ]),
  untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableDeviceInterface = v.InferOutput<typeof WritableDeviceInterfaceSchema>

export const WritableDeviceTypeSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  front_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_full_depth: v.optional(
    v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: v.pipe(v.number(), v.integer()),
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  part_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Discrete part number (optional)'),
    ),
  ),
  rear_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  subdevice_role: v.optional(
    v.pipe(
      v.picklist(['parent', 'child']),
      v.description(
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
      ),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  u_height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type WritableDeviceType = v.InferOutput<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this device'),
    ),
  ),
  cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  comments: v.optional(v.string()),
  config_context: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_role: v.pipe(v.number(), v.integer()),
  device_type: v.pipe(v.number(), v.integer()),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  face: v.optional(v.picklist(['front', 'rear'])),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.string())),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  parent_device: v.optional(NestedDeviceSchema),
  platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  position: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('The lowest-numbered unit occupied by the device'),
    ),
  ),
  primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  site: v.pipe(v.number(), v.integer()),
  status: v.optional(
    v.picklist([
      'offline',
      'active',
      'planned',
      'staged',
      'failed',
      'inventory',
      'decommissioning',
    ]),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vc_position: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  vc_priority: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  virtual_chassis: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableDeviceWithConfigContext = v.InferOutput<
  typeof WritableDeviceWithConfigContextSchema
>

export const WritableExportTemplateSchema = v.object({
  content_type: v.string(),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  file_extension: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(15)),
      v.description('Extension to append to the rendered filename'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mime_type: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Defaults to <code>text/plain</code>'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  template_code: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    ),
  ),
  template_language: v.optional(v.picklist(['django', 'jinja2'])),
})

export type WritableExportTemplate = v.InferOutput<typeof WritableExportTemplateSchema>

export const WritableFrontPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  rear_port: v.pipe(v.number(), v.integer()),
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.picklist([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableFrontPort = v.InferOutput<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  rear_port: v.pipe(v.number(), v.integer()),
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
  type: v.picklist([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableFrontPortTemplate = v.InferOutput<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = v.object({
  address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  dns_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9A-Za-z._-]+$/), v.maxCodePoints(255)),
      v.description('Hostname or FQDN (not case-sensitive)'),
    ),
  ),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  interface: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  nat_inside: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The IP for which this address is the "outside" IP'),
    ),
  ),
  nat_outside: v.pipe(v.number(), v.integer()),
  role: v.optional(
    v.pipe(
      v.picklist(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
      v.description('The functional role of this IP'),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'reserved', 'deprecated', 'dhcp']),
      v.description('The operational status of this IP'),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableIPAddress = v.InferOutput<typeof WritableIPAddressSchema>

export const WritableInterfaceTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mgmt_only: v.optional(v.boolean()),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  type: v.picklist([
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
  ]),
})

export type WritableInterfaceTemplate = v.InferOutput<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this item'),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  discovered: v.optional(
    v.pipe(v.boolean(), v.description('This item was automatically discovered')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  part_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Manufacturer-assigned part identifier'),
    ),
  ),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type WritableInventoryItem = v.InferOutput<typeof WritableInventoryItemSchema>

export const WritablePlatformSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Optionally limit this platform to devices of a certain manufacturer'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  napalm_args: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Additional arguments to pass when initiating the NAPALM driver (JSON format)'),
    ),
  ),
  napalm_driver: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('The name of the NAPALM driver to use when interacting with devices'),
    ),
  ),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type WritablePlatform = v.InferOutput<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = v.object({
  amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  max_utilization: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum permissible draw (percentage)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  phase: v.optional(v.picklist(['single-phase', 'three-phase'])),
  power_panel: v.pipe(v.number(), v.integer()),
  rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.optional(v.picklist(['offline', 'active', 'planned', 'failed'])),
  supply: v.optional(v.picklist(['ac', 'dc'])),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(v.picklist(['primary', 'redundant'])),
  voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
})

export type WritablePowerFeed = v.InferOutput<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  feed_leg: v.optional(
    v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Physical port type'),
    ),
  ),
})

export type WritablePowerOutlet = v.InferOutput<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  feed_leg: v.optional(
    v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.optional(
    v.picklist([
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
    ]),
  ),
})

export type WritablePowerOutletTemplate = v.InferOutput<typeof WritablePowerOutletTemplateSchema>

export const WritablePowerPanelSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  rack_group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site: v.pipe(v.number(), v.integer()),
})

export type WritablePowerPanel = v.InferOutput<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = v.object({
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Physical port type'),
    ),
  ),
})

export type WritablePowerPort = v.InferOutput<typeof WritablePowerPortSchema>

export const WritablePowerPortTemplateSchema = v.object({
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.picklist([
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
    ]),
  ),
})

export type WritablePowerPortTemplate = v.InferOutput<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_pool: v.optional(
    v.pipe(v.boolean(), v.description('All IP addresses within this prefix are considered usable')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prefix: v.pipe(v.string(), v.description('IPv4 or IPv6 network with mask')),
  role: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The primary function of this prefix'),
    ),
  ),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.optional(
    v.pipe(
      v.picklist(['container', 'active', 'reserved', 'deprecated']),
      v.description('Operational status of this prefix'),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritablePrefix = v.InferOutput<typeof WritablePrefixSchema>

export const WritableRackSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this rack'),
    ),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  desc_units: v.optional(v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom'))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  facility_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('Locally-assigned identifier'),
    ),
  ),
  group: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Assigned group')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  outer_depth: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Outer dimension of rack (depth)'),
    ),
  ),
  outer_unit: v.optional(v.picklist(['mm', 'in'])),
  outer_width: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Outer dimension of rack (width)'),
    ),
  ),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  role: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Functional role')),
  ),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  site: v.pipe(v.number(), v.integer()),
  status: v.optional(v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated'])),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.optional(
    v.picklist(['2-post-frame', '4-post-frame', '4-post-cabinet', 'wall-frame', 'wall-cabinet']),
  ),
  u_height: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Height in rack units'),
    ),
  ),
  width: v.optional(
    v.pipe(
      v.union([v.literal(10), v.literal(19), v.literal(21), v.literal(23)]),
      v.description('Rail-to-rail width'),
    ),
  ),
})

export type WritableRack = v.InferOutput<typeof WritableRackSchema>

export const WritableRackGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site: v.pipe(v.number(), v.integer()),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type WritableRackGroup = v.InferOutput<typeof WritableRackGroupSchema>

export const WritableRackReservationSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack: v.pipe(v.number(), v.integer()),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  user: v.pipe(v.number(), v.integer()),
})

export type WritableRackReservation = v.InferOutput<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.picklist([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableRearPort = v.InferOutput<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
  type: v.picklist([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableRearPortTemplate = v.InferOutput<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type WritableRegion = v.InferOutput<typeof WritableRegionSchema>

export const WritableSecretSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device: v.pipe(v.number(), v.integer()),
  hash: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  plaintext: v.pipe(v.string(), v.minCodePoints(1)),
  role: v.pipe(v.number(), v.integer()),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type WritableSecret = v.InferOutput<typeof WritableSecretSchema>

export const WritableServiceSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddresses: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  protocol: v.picklist(['tcp', 'udp']),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableService = v.InferOutput<typeof WritableServiceSchema>

export const WritableSiteSchema = v.object({
  asn: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
      v.description('32-bit autonomous system number'),
    ),
  ),
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  contact_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
  contact_name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  contact_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  facility: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Local facility ID or description'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  latitude: v.optional(v.pipe(v.nullable(v.string()), v.description('GPS coordinate (latitude)'))),
  longitude: v.optional(
    v.pipe(v.nullable(v.string()), v.description('GPS coordinate (longitude)')),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  region: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  shipping_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  status: v.optional(v.picklist(['active', 'planned', 'retired'])),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  time_zone: v.optional(v.string()),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type WritableSite = v.InferOutput<typeof WritableSiteSchema>

export const WritableTenantSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  vrf_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type WritableTenant = v.InferOutput<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tenant_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type WritableTenantGroup = v.InferOutput<typeof WritableTenantGroupSchema>

export const WritableVLANSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.optional(v.picklist(['active', 'reserved', 'deprecated'])),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
})

export type WritableVLAN = v.InferOutput<typeof WritableVLANSchema>

export const WritableVLANGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type WritableVLANGroup = v.InferOutput<typeof WritableVLANGroupSchema>

export const WritableVRFSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enforce_unique: v.optional(
    v.pipe(v.boolean(), v.description('Prevent duplicate prefixes/IP addresses within this VRF')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rd: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
      v.description('Unique route distinguisher (as defined in RFC 4364)'),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableVRF = v.InferOutput<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = v.object({
  domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  master: v.pipe(v.number(), v.integer()),
  member_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type WritableVirtualChassis = v.InferOutput<typeof WritableVirtualChassisSchema>

export const WritableVirtualMachineInterfaceSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mac_address: v.optional(v.nullable(v.string())),
  mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.picklist([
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
  ]),
  untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableVirtualMachineInterface = v.InferOutput<
  typeof WritableVirtualMachineInterfaceSchema
>

export const WritableVirtualMachineWithConfigContextSchema = v.object({
  cluster: v.pipe(v.number(), v.integer()),
  comments: v.optional(v.string()),
  config_context: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  disk: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.string())),
  memory: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  status: v.optional(
    v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vcpus: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)))),
})

export type WritableVirtualMachineWithConfigContext = v.InferOutput<
  typeof WritableVirtualMachineWithConfigContextSchema
>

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
  query: v.partial(
    v.object({
      term_side: v.string(),
      port_speed: v.string(),
      upstream_speed: v.string(),
      xconnect_id: v.string(),
      q: v.string(),
      circuit_id: v.string(),
      site_id: v.string(),
      site: v.string(),
      term_side__n: v.string(),
      port_speed__n: v.string(),
      port_speed__lte: v.string(),
      port_speed__lt: v.string(),
      port_speed__gte: v.string(),
      port_speed__gt: v.string(),
      upstream_speed__n: v.string(),
      upstream_speed__lte: v.string(),
      upstream_speed__lt: v.string(),
      upstream_speed__gte: v.string(),
      upstream_speed__gt: v.string(),
      xconnect_id__n: v.string(),
      xconnect_id__ic: v.string(),
      xconnect_id__nic: v.string(),
      xconnect_id__iew: v.string(),
      xconnect_id__niew: v.string(),
      xconnect_id__isw: v.string(),
      xconnect_id__nisw: v.string(),
      xconnect_id__ie: v.string(),
      xconnect_id__nie: v.string(),
      circuit_id__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CircuitTerminationSchema),
  }),
})

export const postCircuitsCircuitTerminationsIndexHandler = defineHandler({
  json: WritableCircuitTerminationSchema,
  response: CircuitTerminationSchema,
})

export const getCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CircuitTerminationSchema,
})

export const putCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableCircuitTerminationSchema,
  response: CircuitTerminationSchema,
})

export const deleteCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableCircuitTerminationSchema,
  response: CircuitTerminationSchema,
})

export const getCircuitsCircuitTypesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      q: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CircuitTypeSchema),
  }),
})

export const postCircuitsCircuitTypesIndexHandler = defineHandler({
  json: CircuitTypeSchema,
  response: CircuitTypeSchema,
})

export const getCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CircuitTypeSchema,
})

export const putCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CircuitTypeSchema,
  response: CircuitTypeSchema,
})

export const deleteCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CircuitTypeSchema,
  response: CircuitTypeSchema,
})

export const getCircuitsCircuitsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      cid: v.string(),
      install_date: v.string(),
      commit_rate: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      provider_id: v.string(),
      provider: v.string(),
      type_id: v.string(),
      type: v.string(),
      status: v.string(),
      site_id: v.string(),
      site: v.string(),
      region_id: v.string(),
      region: v.string(),
      tag: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      cid__n: v.string(),
      cid__ic: v.string(),
      cid__nic: v.string(),
      cid__iew: v.string(),
      cid__niew: v.string(),
      cid__isw: v.string(),
      cid__nisw: v.string(),
      cid__ie: v.string(),
      cid__nie: v.string(),
      install_date__n: v.string(),
      install_date__lte: v.string(),
      install_date__lt: v.string(),
      install_date__gte: v.string(),
      install_date__gt: v.string(),
      commit_rate__n: v.string(),
      commit_rate__lte: v.string(),
      commit_rate__lt: v.string(),
      commit_rate__gte: v.string(),
      commit_rate__gt: v.string(),
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      provider_id__n: v.string(),
      provider__n: v.string(),
      type_id__n: v.string(),
      type__n: v.string(),
      status__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CircuitSchema),
  }),
})

export const postCircuitsCircuitsIndexHandler = defineHandler({
  json: WritableCircuitSchema,
  response: CircuitSchema,
})

export const getCircuitsCircuitsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CircuitSchema,
})

export const putCircuitsCircuitsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableCircuitSchema,
  response: CircuitSchema,
})

export const deleteCircuitsCircuitsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchCircuitsCircuitsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableCircuitSchema,
  response: CircuitSchema,
})

export const getCircuitsProvidersIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      asn: v.string(),
      account: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      asn__n: v.string(),
      asn__lte: v.string(),
      asn__lt: v.string(),
      asn__gte: v.string(),
      asn__gt: v.string(),
      account__n: v.string(),
      account__ic: v.string(),
      account__nic: v.string(),
      account__iew: v.string(),
      account__niew: v.string(),
      account__isw: v.string(),
      account__nisw: v.string(),
      account__ie: v.string(),
      account__nie: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ProviderSchema),
  }),
})

export const postCircuitsProvidersIndexHandler = defineHandler({
  json: ProviderSchema,
  response: ProviderSchema,
})

export const getCircuitsProvidersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ProviderSchema,
})

export const putCircuitsProvidersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ProviderSchema,
  response: ProviderSchema,
})

export const deleteCircuitsProvidersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchCircuitsProvidersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ProviderSchema,
  response: ProviderSchema,
})

export const getCircuitsProvidersIdGraphsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ProviderSchema,
})

export const getDcimCablesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      label: v.string(),
      length: v.string(),
      length_unit: v.string(),
      q: v.string(),
      type: v.string(),
      status: v.string(),
      color: v.string(),
      device_id: v.string(),
      device: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      site_id: v.string(),
      site: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      length__n: v.string(),
      length__lte: v.string(),
      length__lt: v.string(),
      length__gte: v.string(),
      length__gt: v.string(),
      length_unit__n: v.string(),
      type__n: v.string(),
      status__n: v.string(),
      color__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CableSchema),
  }),
})

export const postDcimCablesIndexHandler = defineHandler({
  json: WritableCableSchema,
  response: CableSchema,
})

export const getDcimCablesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CableSchema,
})

export const putDcimCablesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableCableSchema,
  response: CableSchema,
})

export const deleteDcimCablesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimCablesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableCableSchema,
  response: CableSchema,
})

export const getDcimConnectedDeviceIndexHandler = defineHandler({
  query: v.object({ peer_device: v.string(), peer_interface: v.string() }),
  response: DeviceSchema,
})

export const getDcimConsoleConnectionsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      connection_status: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      name__n: v.string(),
      name__ic: v.string(),
      name__nic: v.string(),
      name__iew: v.string(),
      name__niew: v.string(),
      name__isw: v.string(),
      name__nisw: v.string(),
      name__ie: v.string(),
      name__nie: v.string(),
      connection_status__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConsolePortSchema),
  }),
})

export const getDcimConsolePortTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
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
      type__n: v.string(),
      devicetype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConsolePortTemplateSchema),
  }),
})

export const postDcimConsolePortTemplatesIndexHandler = defineHandler({
  json: WritableConsolePortTemplateSchema,
  response: ConsolePortTemplateSchema,
})

export const getDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConsolePortTemplateSchema,
})

export const putDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableConsolePortTemplateSchema,
  response: ConsolePortTemplateSchema,
})

export const deleteDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableConsolePortTemplateSchema,
  response: ConsolePortTemplateSchema,
})

export const getDcimConsolePortsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      connection_status: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      tag: v.string(),
      type: v.string(),
      cabled: v.string(),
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
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      connection_status__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      tag__n: v.string(),
      type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConsolePortSchema),
  }),
})

export const postDcimConsolePortsIndexHandler = defineHandler({
  json: WritableConsolePortSchema,
  response: ConsolePortSchema,
})

export const getDcimConsolePortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConsolePortSchema,
})

export const putDcimConsolePortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableConsolePortSchema,
  response: ConsolePortSchema,
})

export const deleteDcimConsolePortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimConsolePortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableConsolePortSchema,
  response: ConsolePortSchema,
})

export const getDcimConsolePortsIdTraceIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConsolePortSchema,
})

export const getDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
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
      type__n: v.string(),
      devicetype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConsoleServerPortTemplateSchema),
  }),
})

export const postDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  json: WritableConsoleServerPortTemplateSchema,
  response: ConsoleServerPortTemplateSchema,
})

export const getDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConsoleServerPortTemplateSchema,
})

export const putDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableConsoleServerPortTemplateSchema,
  response: ConsoleServerPortTemplateSchema,
})

export const deleteDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableConsoleServerPortTemplateSchema,
  response: ConsoleServerPortTemplateSchema,
})

export const getDcimConsoleServerPortsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      connection_status: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      tag: v.string(),
      type: v.string(),
      cabled: v.string(),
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
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      connection_status__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      tag__n: v.string(),
      type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConsoleServerPortSchema),
  }),
})

export const postDcimConsoleServerPortsIndexHandler = defineHandler({
  json: WritableConsoleServerPortSchema,
  response: ConsoleServerPortSchema,
})

export const getDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConsoleServerPortSchema,
})

export const putDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableConsoleServerPortSchema,
  response: ConsoleServerPortSchema,
})

export const deleteDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableConsoleServerPortSchema,
  response: ConsoleServerPortSchema,
})

export const getDcimConsoleServerPortsIdTraceIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConsoleServerPortSchema,
})

export const getDcimDeviceBayTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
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
      devicetype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceBayTemplateSchema),
  }),
})

export const postDcimDeviceBayTemplatesIndexHandler = defineHandler({
  json: WritableDeviceBayTemplateSchema,
  response: DeviceBayTemplateSchema,
})

export const getDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DeviceBayTemplateSchema,
})

export const putDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableDeviceBayTemplateSchema,
  response: DeviceBayTemplateSchema,
})

export const deleteDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableDeviceBayTemplateSchema,
  response: DeviceBayTemplateSchema,
})

export const getDcimDeviceBaysIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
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
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceBaySchema),
  }),
})

export const postDcimDeviceBaysIndexHandler = defineHandler({
  json: WritableDeviceBaySchema,
  response: DeviceBaySchema,
})

export const getDcimDeviceBaysIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DeviceBaySchema,
})

export const putDcimDeviceBaysIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableDeviceBaySchema,
  response: DeviceBaySchema,
})

export const deleteDcimDeviceBaysIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimDeviceBaysIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableDeviceBaySchema,
  response: DeviceBaySchema,
})

export const getDcimDeviceRolesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      color: v.string(),
      vm_role: v.string(),
      q: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceRoleSchema),
  }),
})

export const postDcimDeviceRolesIndexHandler = defineHandler({
  json: DeviceRoleSchema,
  response: DeviceRoleSchema,
})

export const getDcimDeviceRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DeviceRoleSchema,
})

export const putDcimDeviceRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DeviceRoleSchema,
  response: DeviceRoleSchema,
})

export const deleteDcimDeviceRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimDeviceRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DeviceRoleSchema,
  response: DeviceRoleSchema,
})

export const getDcimDeviceTypesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      model: v.string(),
      slug: v.string(),
      part_number: v.string(),
      u_height: v.string(),
      is_full_depth: v.string(),
      subdevice_role: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      manufacturer_id: v.string(),
      manufacturer: v.string(),
      console_ports: v.string(),
      console_server_ports: v.string(),
      power_ports: v.string(),
      power_outlets: v.string(),
      interfaces: v.string(),
      pass_through_ports: v.string(),
      device_bays: v.string(),
      tag: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      model__n: v.string(),
      model__ic: v.string(),
      model__nic: v.string(),
      model__iew: v.string(),
      model__niew: v.string(),
      model__isw: v.string(),
      model__nisw: v.string(),
      model__ie: v.string(),
      model__nie: v.string(),
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      part_number__n: v.string(),
      part_number__ic: v.string(),
      part_number__nic: v.string(),
      part_number__iew: v.string(),
      part_number__niew: v.string(),
      part_number__isw: v.string(),
      part_number__nisw: v.string(),
      part_number__ie: v.string(),
      part_number__nie: v.string(),
      u_height__n: v.string(),
      u_height__lte: v.string(),
      u_height__lt: v.string(),
      u_height__gte: v.string(),
      u_height__gt: v.string(),
      subdevice_role__n: v.string(),
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceTypeSchema),
  }),
})

export const postDcimDeviceTypesIndexHandler = defineHandler({
  json: WritableDeviceTypeSchema,
  response: DeviceTypeSchema,
})

export const getDcimDeviceTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DeviceTypeSchema,
})

export const putDcimDeviceTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableDeviceTypeSchema,
  response: DeviceTypeSchema,
})

export const deleteDcimDeviceTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimDeviceTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableDeviceTypeSchema,
  response: DeviceTypeSchema,
})

export const getDcimDevicesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      asset_tag: v.string(),
      face: v.string(),
      position: v.string(),
      vc_position: v.string(),
      vc_priority: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      local_context_data: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      manufacturer_id: v.string(),
      manufacturer: v.string(),
      device_type_id: v.string(),
      role_id: v.string(),
      role: v.string(),
      platform_id: v.string(),
      platform: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      rack_group_id: v.string(),
      rack_id: v.string(),
      cluster_id: v.string(),
      model: v.string(),
      status: v.string(),
      is_full_depth: v.string(),
      mac_address: v.string(),
      serial: v.string(),
      has_primary_ip: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis_member: v.string(),
      console_ports: v.string(),
      console_server_ports: v.string(),
      power_ports: v.string(),
      power_outlets: v.string(),
      interfaces: v.string(),
      pass_through_ports: v.string(),
      device_bays: v.string(),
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
      asset_tag__n: v.string(),
      asset_tag__ic: v.string(),
      asset_tag__nic: v.string(),
      asset_tag__iew: v.string(),
      asset_tag__niew: v.string(),
      asset_tag__isw: v.string(),
      asset_tag__nisw: v.string(),
      asset_tag__ie: v.string(),
      asset_tag__nie: v.string(),
      face__n: v.string(),
      position__n: v.string(),
      position__lte: v.string(),
      position__lt: v.string(),
      position__gte: v.string(),
      position__gt: v.string(),
      vc_position__n: v.string(),
      vc_position__lte: v.string(),
      vc_position__lt: v.string(),
      vc_position__gte: v.string(),
      vc_position__gt: v.string(),
      vc_priority__n: v.string(),
      vc_priority__lte: v.string(),
      vc_priority__lt: v.string(),
      vc_priority__gte: v.string(),
      vc_priority__gt: v.string(),
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
      device_type_id__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      platform_id__n: v.string(),
      platform__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      rack_group_id__n: v.string(),
      rack_id__n: v.string(),
      cluster_id__n: v.string(),
      model__n: v.string(),
      status__n: v.string(),
      mac_address__n: v.string(),
      mac_address__ic: v.string(),
      mac_address__nic: v.string(),
      mac_address__iew: v.string(),
      mac_address__niew: v.string(),
      mac_address__isw: v.string(),
      mac_address__nisw: v.string(),
      mac_address__ie: v.string(),
      mac_address__nie: v.string(),
      virtual_chassis_id__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceWithConfigContextSchema),
  }),
})

export const postDcimDevicesIndexHandler = defineHandler({
  json: WritableDeviceWithConfigContextSchema,
  response: DeviceWithConfigContextSchema,
})

export const getDcimDevicesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DeviceWithConfigContextSchema,
})

export const putDcimDevicesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableDeviceWithConfigContextSchema,
  response: DeviceWithConfigContextSchema,
})

export const deleteDcimDevicesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimDevicesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableDeviceWithConfigContextSchema,
  response: DeviceWithConfigContextSchema,
})

export const getDcimDevicesIdGraphsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DeviceWithConfigContextSchema,
})

export const getDcimDevicesIdNapalmIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ method: v.string() }),
  response: DeviceNAPALMSchema,
})

export const getDcimFrontPortTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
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
      type__n: v.string(),
      devicetype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(FrontPortTemplateSchema),
  }),
})

export const postDcimFrontPortTemplatesIndexHandler = defineHandler({
  json: WritableFrontPortTemplateSchema,
  response: FrontPortTemplateSchema,
})

export const getDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: FrontPortTemplateSchema,
})

export const putDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableFrontPortTemplateSchema,
  response: FrontPortTemplateSchema,
})

export const deleteDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableFrontPortTemplateSchema,
  response: FrontPortTemplateSchema,
})

export const getDcimFrontPortsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      description: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      tag: v.string(),
      cabled: v.string(),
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
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(FrontPortSchema),
  }),
})

export const postDcimFrontPortsIndexHandler = defineHandler({
  json: WritableFrontPortSchema,
  response: FrontPortSchema,
})

export const getDcimFrontPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: FrontPortSchema,
})

export const putDcimFrontPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableFrontPortSchema,
  response: FrontPortSchema,
})

export const deleteDcimFrontPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimFrontPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableFrontPortSchema,
  response: FrontPortSchema,
})

export const getDcimFrontPortsIdTraceIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: FrontPortSchema,
})

export const getDcimInterfaceConnectionsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      connection_status: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      connection_status__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(InterfaceConnectionSchema),
  }),
})

export const getDcimInterfaceTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      mgmt_only: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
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
      type__n: v.string(),
      devicetype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(InterfaceTemplateSchema),
  }),
})

export const postDcimInterfaceTemplatesIndexHandler = defineHandler({
  json: WritableInterfaceTemplateSchema,
  response: InterfaceTemplateSchema,
})

export const getDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: InterfaceTemplateSchema,
})

export const putDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableInterfaceTemplateSchema,
  response: InterfaceTemplateSchema,
})

export const deleteDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableInterfaceTemplateSchema,
  response: InterfaceTemplateSchema,
})

export const getDcimInterfacesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      connection_status: v.string(),
      type: v.string(),
      enabled: v.string(),
      mtu: v.string(),
      mgmt_only: v.string(),
      mode: v.string(),
      description: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      tag: v.string(),
      cabled: v.string(),
      kind: v.string(),
      lag_id: v.string(),
      mac_address: v.string(),
      vlan_id: v.string(),
      vlan: v.string(),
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
      connection_status__n: v.string(),
      type__n: v.string(),
      mtu__n: v.string(),
      mtu__lte: v.string(),
      mtu__lt: v.string(),
      mtu__gte: v.string(),
      mtu__gt: v.string(),
      mode__n: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      tag__n: v.string(),
      lag_id__n: v.string(),
      mac_address__n: v.string(),
      mac_address__ic: v.string(),
      mac_address__nic: v.string(),
      mac_address__iew: v.string(),
      mac_address__niew: v.string(),
      mac_address__isw: v.string(),
      mac_address__nisw: v.string(),
      mac_address__ie: v.string(),
      mac_address__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceInterfaceSchema),
  }),
})

export const postDcimInterfacesIndexHandler = defineHandler({
  json: WritableDeviceInterfaceSchema,
  response: DeviceInterfaceSchema,
})

export const getDcimInterfacesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DeviceInterfaceSchema,
})

export const putDcimInterfacesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableDeviceInterfaceSchema,
  response: DeviceInterfaceSchema,
})

export const deleteDcimInterfacesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimInterfacesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableDeviceInterfaceSchema,
  response: DeviceInterfaceSchema,
})

export const getDcimInterfacesIdGraphsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DeviceInterfaceSchema,
})

export const getDcimInterfacesIdTraceIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DeviceInterfaceSchema,
})

export const getDcimInventoryItemsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      part_id: v.string(),
      asset_tag: v.string(),
      discovered: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      tag: v.string(),
      parent_id: v.string(),
      manufacturer_id: v.string(),
      manufacturer: v.string(),
      serial: v.string(),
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
      part_id__n: v.string(),
      part_id__ic: v.string(),
      part_id__nic: v.string(),
      part_id__iew: v.string(),
      part_id__niew: v.string(),
      part_id__isw: v.string(),
      part_id__nisw: v.string(),
      part_id__ie: v.string(),
      part_id__nie: v.string(),
      asset_tag__n: v.string(),
      asset_tag__ic: v.string(),
      asset_tag__nic: v.string(),
      asset_tag__iew: v.string(),
      asset_tag__niew: v.string(),
      asset_tag__isw: v.string(),
      asset_tag__nisw: v.string(),
      asset_tag__ie: v.string(),
      asset_tag__nie: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      tag__n: v.string(),
      parent_id__n: v.string(),
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(InventoryItemSchema),
  }),
})

export const postDcimInventoryItemsIndexHandler = defineHandler({
  json: WritableInventoryItemSchema,
  response: InventoryItemSchema,
})

export const getDcimInventoryItemsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: InventoryItemSchema,
})

export const putDcimInventoryItemsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableInventoryItemSchema,
  response: InventoryItemSchema,
})

export const deleteDcimInventoryItemsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimInventoryItemsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableInventoryItemSchema,
  response: InventoryItemSchema,
})

export const getDcimManufacturersIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      q: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ManufacturerSchema),
  }),
})

export const postDcimManufacturersIndexHandler = defineHandler({
  json: ManufacturerSchema,
  response: ManufacturerSchema,
})

export const getDcimManufacturersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ManufacturerSchema,
})

export const putDcimManufacturersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ManufacturerSchema,
  response: ManufacturerSchema,
})

export const deleteDcimManufacturersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimManufacturersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ManufacturerSchema,
  response: ManufacturerSchema,
})

export const getDcimPlatformsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      napalm_driver: v.string(),
      description: v.string(),
      q: v.string(),
      manufacturer_id: v.string(),
      manufacturer: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      napalm_driver__n: v.string(),
      napalm_driver__ic: v.string(),
      napalm_driver__nic: v.string(),
      napalm_driver__iew: v.string(),
      napalm_driver__niew: v.string(),
      napalm_driver__isw: v.string(),
      napalm_driver__nisw: v.string(),
      napalm_driver__ie: v.string(),
      napalm_driver__nie: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PlatformSchema),
  }),
})

export const postDcimPlatformsIndexHandler = defineHandler({
  json: WritablePlatformSchema,
  response: PlatformSchema,
})

export const getDcimPlatformsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PlatformSchema,
})

export const putDcimPlatformsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePlatformSchema,
  response: PlatformSchema,
})

export const deleteDcimPlatformsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimPlatformsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePlatformSchema,
  response: PlatformSchema,
})

export const getDcimPowerConnectionsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      connection_status: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      name__n: v.string(),
      name__ic: v.string(),
      name__nic: v.string(),
      name__iew: v.string(),
      name__niew: v.string(),
      name__isw: v.string(),
      name__nisw: v.string(),
      name__ie: v.string(),
      name__nie: v.string(),
      connection_status__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerPortSchema),
  }),
})

export const getDcimPowerFeedsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      status: v.string(),
      type: v.string(),
      supply: v.string(),
      phase: v.string(),
      voltage: v.string(),
      amperage: v.string(),
      max_utilization: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      power_panel_id: v.string(),
      rack_id: v.string(),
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
      status__n: v.string(),
      type__n: v.string(),
      supply__n: v.string(),
      phase__n: v.string(),
      voltage__n: v.string(),
      voltage__lte: v.string(),
      voltage__lt: v.string(),
      voltage__gte: v.string(),
      voltage__gt: v.string(),
      amperage__n: v.string(),
      amperage__lte: v.string(),
      amperage__lt: v.string(),
      amperage__gte: v.string(),
      amperage__gt: v.string(),
      max_utilization__n: v.string(),
      max_utilization__lte: v.string(),
      max_utilization__lt: v.string(),
      max_utilization__gte: v.string(),
      max_utilization__gt: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      power_panel_id__n: v.string(),
      rack_id__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerFeedSchema),
  }),
})

export const postDcimPowerFeedsIndexHandler = defineHandler({
  json: WritablePowerFeedSchema,
  response: PowerFeedSchema,
})

export const getDcimPowerFeedsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PowerFeedSchema,
})

export const putDcimPowerFeedsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerFeedSchema,
  response: PowerFeedSchema,
})

export const deleteDcimPowerFeedsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimPowerFeedsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerFeedSchema,
  response: PowerFeedSchema,
})

export const getDcimPowerOutletTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      feed_leg: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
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
      type__n: v.string(),
      feed_leg__n: v.string(),
      devicetype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerOutletTemplateSchema),
  }),
})

export const postDcimPowerOutletTemplatesIndexHandler = defineHandler({
  json: WritablePowerOutletTemplateSchema,
  response: PowerOutletTemplateSchema,
})

export const getDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PowerOutletTemplateSchema,
})

export const putDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerOutletTemplateSchema,
  response: PowerOutletTemplateSchema,
})

export const deleteDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerOutletTemplateSchema,
  response: PowerOutletTemplateSchema,
})

export const getDcimPowerOutletsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      feed_leg: v.string(),
      description: v.string(),
      connection_status: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      tag: v.string(),
      type: v.string(),
      cabled: v.string(),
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
      feed_leg__n: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      connection_status__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      tag__n: v.string(),
      type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerOutletSchema),
  }),
})

export const postDcimPowerOutletsIndexHandler = defineHandler({
  json: WritablePowerOutletSchema,
  response: PowerOutletSchema,
})

export const getDcimPowerOutletsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PowerOutletSchema,
})

export const putDcimPowerOutletsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerOutletSchema,
  response: PowerOutletSchema,
})

export const deleteDcimPowerOutletsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimPowerOutletsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerOutletSchema,
  response: PowerOutletSchema,
})

export const getDcimPowerOutletsIdTraceIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PowerOutletSchema,
})

export const getDcimPowerPanelsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      rack_group_id: v.string(),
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
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      rack_group_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerPanelSchema),
  }),
})

export const postDcimPowerPanelsIndexHandler = defineHandler({
  json: WritablePowerPanelSchema,
  response: PowerPanelSchema,
})

export const getDcimPowerPanelsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PowerPanelSchema,
})

export const putDcimPowerPanelsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerPanelSchema,
  response: PowerPanelSchema,
})

export const deleteDcimPowerPanelsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimPowerPanelsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerPanelSchema,
  response: PowerPanelSchema,
})

export const getDcimPowerPortTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      maximum_draw: v.string(),
      allocated_draw: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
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
      type__n: v.string(),
      maximum_draw__n: v.string(),
      maximum_draw__lte: v.string(),
      maximum_draw__lt: v.string(),
      maximum_draw__gte: v.string(),
      maximum_draw__gt: v.string(),
      allocated_draw__n: v.string(),
      allocated_draw__lte: v.string(),
      allocated_draw__lt: v.string(),
      allocated_draw__gte: v.string(),
      allocated_draw__gt: v.string(),
      devicetype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerPortTemplateSchema),
  }),
})

export const postDcimPowerPortTemplatesIndexHandler = defineHandler({
  json: WritablePowerPortTemplateSchema,
  response: PowerPortTemplateSchema,
})

export const getDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PowerPortTemplateSchema,
})

export const putDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerPortTemplateSchema,
  response: PowerPortTemplateSchema,
})

export const deleteDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerPortTemplateSchema,
  response: PowerPortTemplateSchema,
})

export const getDcimPowerPortsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      maximum_draw: v.string(),
      allocated_draw: v.string(),
      description: v.string(),
      connection_status: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      tag: v.string(),
      type: v.string(),
      cabled: v.string(),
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
      maximum_draw__n: v.string(),
      maximum_draw__lte: v.string(),
      maximum_draw__lt: v.string(),
      maximum_draw__gte: v.string(),
      maximum_draw__gt: v.string(),
      allocated_draw__n: v.string(),
      allocated_draw__lte: v.string(),
      allocated_draw__lt: v.string(),
      allocated_draw__gte: v.string(),
      allocated_draw__gt: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      connection_status__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      tag__n: v.string(),
      type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerPortSchema),
  }),
})

export const postDcimPowerPortsIndexHandler = defineHandler({
  json: WritablePowerPortSchema,
  response: PowerPortSchema,
})

export const getDcimPowerPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PowerPortSchema,
})

export const putDcimPowerPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerPortSchema,
  response: PowerPortSchema,
})

export const deleteDcimPowerPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimPowerPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePowerPortSchema,
  response: PowerPortSchema,
})

export const getDcimPowerPortsIdTraceIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PowerPortSchema,
})

export const getDcimRackGroupsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      parent_id: v.string(),
      parent: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      parent_id__n: v.string(),
      parent__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RackGroupSchema),
  }),
})

export const postDcimRackGroupsIndexHandler = defineHandler({
  json: WritableRackGroupSchema,
  response: RackGroupSchema,
})

export const getDcimRackGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RackGroupSchema,
})

export const putDcimRackGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRackGroupSchema,
  response: RackGroupSchema,
})

export const deleteDcimRackGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimRackGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRackGroupSchema,
  response: RackGroupSchema,
})

export const getDcimRackReservationsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      created: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      q: v.string(),
      rack_id: v.string(),
      site_id: v.string(),
      site: v.string(),
      group_id: v.string(),
      group: v.string(),
      user_id: v.string(),
      user: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      created__n: v.string(),
      created__lte: v.string(),
      created__lt: v.string(),
      created__gte: v.string(),
      created__gt: v.string(),
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      rack_id__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      group_id__n: v.string(),
      group__n: v.string(),
      user_id__n: v.string(),
      user__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RackReservationSchema),
  }),
})

export const postDcimRackReservationsIndexHandler = defineHandler({
  json: WritableRackReservationSchema,
  response: RackReservationSchema,
})

export const getDcimRackReservationsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RackReservationSchema,
})

export const putDcimRackReservationsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRackReservationSchema,
  response: RackReservationSchema,
})

export const deleteDcimRackReservationsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimRackReservationsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRackReservationSchema,
  response: RackReservationSchema,
})

export const getDcimRackRolesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      color: v.string(),
      q: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RackRoleSchema),
  }),
})

export const postDcimRackRolesIndexHandler = defineHandler({
  json: RackRoleSchema,
  response: RackRoleSchema,
})

export const getDcimRackRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RackRoleSchema,
})

export const putDcimRackRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RackRoleSchema,
  response: RackRoleSchema,
})

export const deleteDcimRackRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimRackRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RackRoleSchema,
  response: RackRoleSchema,
})

export const getDcimRacksIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      facility_id: v.string(),
      asset_tag: v.string(),
      type: v.string(),
      width: v.string(),
      u_height: v.string(),
      desc_units: v.string(),
      outer_width: v.string(),
      outer_depth: v.string(),
      outer_unit: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      group_id: v.string(),
      group: v.string(),
      status: v.string(),
      role_id: v.string(),
      role: v.string(),
      serial: v.string(),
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
      facility_id__n: v.string(),
      facility_id__ic: v.string(),
      facility_id__nic: v.string(),
      facility_id__iew: v.string(),
      facility_id__niew: v.string(),
      facility_id__isw: v.string(),
      facility_id__nisw: v.string(),
      facility_id__ie: v.string(),
      facility_id__nie: v.string(),
      asset_tag__n: v.string(),
      asset_tag__ic: v.string(),
      asset_tag__nic: v.string(),
      asset_tag__iew: v.string(),
      asset_tag__niew: v.string(),
      asset_tag__isw: v.string(),
      asset_tag__nisw: v.string(),
      asset_tag__ie: v.string(),
      asset_tag__nie: v.string(),
      type__n: v.string(),
      width__n: v.string(),
      u_height__n: v.string(),
      u_height__lte: v.string(),
      u_height__lt: v.string(),
      u_height__gte: v.string(),
      u_height__gt: v.string(),
      outer_width__n: v.string(),
      outer_width__lte: v.string(),
      outer_width__lt: v.string(),
      outer_width__gte: v.string(),
      outer_width__gt: v.string(),
      outer_depth__n: v.string(),
      outer_depth__lte: v.string(),
      outer_depth__lt: v.string(),
      outer_depth__gte: v.string(),
      outer_depth__gt: v.string(),
      outer_unit__n: v.string(),
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      group_id__n: v.string(),
      group__n: v.string(),
      status__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RackSchema),
  }),
})

export const postDcimRacksIndexHandler = defineHandler({
  json: WritableRackSchema,
  response: RackSchema,
})

export const getDcimRacksIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RackSchema,
})

export const putDcimRacksIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRackSchema,
  response: RackSchema,
})

export const deleteDcimRacksIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimRacksIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRackSchema,
  response: RackSchema,
})

export const getDcimRacksIdElevationIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    q: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    face: v.optional(v.picklist(['front', 'rear']), 'front'),
    render: v.optional(v.picklist(['json', 'svg']), 'json'),
    unit_width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '220',
      ),
      v.metadata({ default: 220 }),
    ),
    unit_height: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '22',
      ),
      v.metadata({ default: 22 }),
    ),
    legend_width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    exclude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    expand_devices: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    include_images: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(RackUnitSchema),
})

export const getDcimRearPortTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      positions: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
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
      type__n: v.string(),
      positions__n: v.string(),
      positions__lte: v.string(),
      positions__lt: v.string(),
      positions__gte: v.string(),
      positions__gt: v.string(),
      devicetype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RearPortTemplateSchema),
  }),
})

export const postDcimRearPortTemplatesIndexHandler = defineHandler({
  json: WritableRearPortTemplateSchema,
  response: RearPortTemplateSchema,
})

export const getDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RearPortTemplateSchema,
})

export const putDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRearPortTemplateSchema,
  response: RearPortTemplateSchema,
})

export const deleteDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRearPortTemplateSchema,
  response: RearPortTemplateSchema,
})

export const getDcimRearPortsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      positions: v.string(),
      description: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      device_id: v.string(),
      device: v.string(),
      tag: v.string(),
      cabled: v.string(),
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
      type__n: v.string(),
      positions__n: v.string(),
      positions__lte: v.string(),
      positions__lt: v.string(),
      positions__gte: v.string(),
      positions__gt: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RearPortSchema),
  }),
})

export const postDcimRearPortsIndexHandler = defineHandler({
  json: WritableRearPortSchema,
  response: RearPortSchema,
})

export const getDcimRearPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RearPortSchema,
})

export const putDcimRearPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRearPortSchema,
  response: RearPortSchema,
})

export const deleteDcimRearPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimRearPortsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRearPortSchema,
  response: RearPortSchema,
})

export const getDcimRearPortsIdTraceIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RearPortSchema,
})

export const getDcimRegionsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      q: v.string(),
      parent_id: v.string(),
      parent: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      parent_id__n: v.string(),
      parent__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RegionSchema),
  }),
})

export const postDcimRegionsIndexHandler = defineHandler({
  json: WritableRegionSchema,
  response: RegionSchema,
})

export const getDcimRegionsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RegionSchema,
})

export const putDcimRegionsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRegionSchema,
  response: RegionSchema,
})

export const deleteDcimRegionsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimRegionsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableRegionSchema,
  response: RegionSchema,
})

export const getDcimSitesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      facility: v.string(),
      asn: v.string(),
      latitude: v.string(),
      longitude: v.string(),
      contact_name: v.string(),
      contact_phone: v.string(),
      contact_email: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      status: v.string(),
      region_id: v.string(),
      region: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      facility__n: v.string(),
      facility__ic: v.string(),
      facility__nic: v.string(),
      facility__iew: v.string(),
      facility__niew: v.string(),
      facility__isw: v.string(),
      facility__nisw: v.string(),
      facility__ie: v.string(),
      facility__nie: v.string(),
      asn__n: v.string(),
      asn__lte: v.string(),
      asn__lt: v.string(),
      asn__gte: v.string(),
      asn__gt: v.string(),
      latitude__n: v.string(),
      latitude__lte: v.string(),
      latitude__lt: v.string(),
      latitude__gte: v.string(),
      latitude__gt: v.string(),
      longitude__n: v.string(),
      longitude__lte: v.string(),
      longitude__lt: v.string(),
      longitude__gte: v.string(),
      longitude__gt: v.string(),
      contact_name__n: v.string(),
      contact_name__ic: v.string(),
      contact_name__nic: v.string(),
      contact_name__iew: v.string(),
      contact_name__niew: v.string(),
      contact_name__isw: v.string(),
      contact_name__nisw: v.string(),
      contact_name__ie: v.string(),
      contact_name__nie: v.string(),
      contact_phone__n: v.string(),
      contact_phone__ic: v.string(),
      contact_phone__nic: v.string(),
      contact_phone__iew: v.string(),
      contact_phone__niew: v.string(),
      contact_phone__isw: v.string(),
      contact_phone__nisw: v.string(),
      contact_phone__ie: v.string(),
      contact_phone__nie: v.string(),
      contact_email__n: v.string(),
      contact_email__ic: v.string(),
      contact_email__nic: v.string(),
      contact_email__iew: v.string(),
      contact_email__niew: v.string(),
      contact_email__isw: v.string(),
      contact_email__nisw: v.string(),
      contact_email__ie: v.string(),
      contact_email__nie: v.string(),
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      status__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(SiteSchema),
  }),
})

export const postDcimSitesIndexHandler = defineHandler({
  json: WritableSiteSchema,
  response: SiteSchema,
})

export const getDcimSitesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SiteSchema,
})

export const putDcimSitesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableSiteSchema,
  response: SiteSchema,
})

export const deleteDcimSitesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimSitesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableSiteSchema,
  response: SiteSchema,
})

export const getDcimSitesIdGraphsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SiteSchema,
})

export const getDcimVirtualChassisIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      domain: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      tag: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      domain__n: v.string(),
      domain__ic: v.string(),
      domain__nic: v.string(),
      domain__iew: v.string(),
      domain__niew: v.string(),
      domain__isw: v.string(),
      domain__nisw: v.string(),
      domain__ie: v.string(),
      domain__nie: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VirtualChassisSchema),
  }),
})

export const postDcimVirtualChassisIndexHandler = defineHandler({
  json: WritableVirtualChassisSchema,
  response: VirtualChassisSchema,
})

export const getDcimVirtualChassisIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: VirtualChassisSchema,
})

export const putDcimVirtualChassisIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVirtualChassisSchema,
  response: VirtualChassisSchema,
})

export const deleteDcimVirtualChassisIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDcimVirtualChassisIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVirtualChassisSchema,
  response: VirtualChassisSchema,
})

export const getExtrasCustomFieldChoicesIndexHandler = defineHandler({})

export const getExtrasCustomFieldChoicesIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getExtrasConfigContextsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      is_active: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      role_id: v.string(),
      role: v.string(),
      platform_id: v.string(),
      platform: v.string(),
      cluster_group_id: v.string(),
      cluster_group: v.string(),
      cluster_id: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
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
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      platform_id__n: v.string(),
      platform__n: v.string(),
      cluster_group_id__n: v.string(),
      cluster_group__n: v.string(),
      cluster_id__n: v.string(),
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConfigContextSchema),
  }),
})

export const postExtrasConfigContextsIndexHandler = defineHandler({
  json: WritableConfigContextSchema,
  response: ConfigContextSchema,
})

export const getExtrasConfigContextsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConfigContextSchema,
})

export const putExtrasConfigContextsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableConfigContextSchema,
  response: ConfigContextSchema,
})

export const deleteExtrasConfigContextsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchExtrasConfigContextsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableConfigContextSchema,
  response: ConfigContextSchema,
})

export const getExtrasExportTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      content_type: v.string(),
      name: v.string(),
      template_language: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      content_type__n: v.string(),
      name__n: v.string(),
      name__ic: v.string(),
      name__nic: v.string(),
      name__iew: v.string(),
      name__niew: v.string(),
      name__isw: v.string(),
      name__nisw: v.string(),
      name__ie: v.string(),
      name__nie: v.string(),
      template_language__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ExportTemplateSchema),
  }),
})

export const postExtrasExportTemplatesIndexHandler = defineHandler({
  json: WritableExportTemplateSchema,
  response: ExportTemplateSchema,
})

export const getExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ExportTemplateSchema,
})

export const putExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableExportTemplateSchema,
  response: ExportTemplateSchema,
})

export const deleteExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableExportTemplateSchema,
  response: ExportTemplateSchema,
})

export const getExtrasGraphsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      type: v.string(),
      name: v.string(),
      template_language: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      type__n: v.string(),
      name__n: v.string(),
      name__ic: v.string(),
      name__nic: v.string(),
      name__iew: v.string(),
      name__niew: v.string(),
      name__isw: v.string(),
      name__nisw: v.string(),
      name__ie: v.string(),
      name__nie: v.string(),
      template_language__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(GraphSchema),
  }),
})

export const postExtrasGraphsIndexHandler = defineHandler({
  json: GraphSchema,
  response: GraphSchema,
})

export const getExtrasGraphsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: GraphSchema,
})

export const putExtrasGraphsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: GraphSchema,
  response: GraphSchema,
})

export const deleteExtrasGraphsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchExtrasGraphsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: GraphSchema,
  response: GraphSchema,
})

export const getExtrasImageAttachmentsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ImageAttachmentSchema),
  }),
})

export const postExtrasImageAttachmentsIndexHandler = defineHandler({
  json: ImageAttachmentSchema,
  response: ImageAttachmentSchema,
})

export const getExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ImageAttachmentSchema,
})

export const putExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ImageAttachmentSchema,
  response: ImageAttachmentSchema,
})

export const deleteExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ImageAttachmentSchema,
  response: ImageAttachmentSchema,
})

export const getExtrasObjectChangesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      user: v.string(),
      user_name: v.string(),
      request_id: v.string(),
      action: v.string(),
      changed_object_type: v.string(),
      changed_object_id: v.string(),
      object_repr: v.string(),
      q: v.string(),
      time: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      user__n: v.string(),
      user_name__n: v.string(),
      user_name__ic: v.string(),
      user_name__nic: v.string(),
      user_name__iew: v.string(),
      user_name__niew: v.string(),
      user_name__isw: v.string(),
      user_name__nisw: v.string(),
      user_name__ie: v.string(),
      user_name__nie: v.string(),
      action__n: v.string(),
      changed_object_type__n: v.string(),
      changed_object_id__n: v.string(),
      changed_object_id__lte: v.string(),
      changed_object_id__lt: v.string(),
      changed_object_id__gte: v.string(),
      changed_object_id__gt: v.string(),
      object_repr__n: v.string(),
      object_repr__ic: v.string(),
      object_repr__nic: v.string(),
      object_repr__iew: v.string(),
      object_repr__niew: v.string(),
      object_repr__isw: v.string(),
      object_repr__nisw: v.string(),
      object_repr__ie: v.string(),
      object_repr__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ObjectChangeSchema),
  }),
})

export const getExtrasObjectChangesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ObjectChangeSchema,
})

export const getExtrasReportsIndexHandler = defineHandler({})

export const getExtrasReportsIdIndexHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postExtrasReportsIdRunIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getExtrasScriptsIndexHandler = defineHandler({})

export const getExtrasScriptsIdIndexHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getExtrasTagsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      color: v.string(),
      q: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(TagSchema),
  }),
})

export const postExtrasTagsIndexHandler = defineHandler({ json: TagSchema, response: TagSchema })

export const getExtrasTagsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TagSchema,
})

export const putExtrasTagsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: TagSchema,
  response: TagSchema,
})

export const deleteExtrasTagsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchExtrasTagsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: TagSchema,
  response: TagSchema,
})

export const getIpamAggregatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      date_added: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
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
      tag: v.string(),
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
      rir_id__n: v.string(),
      rir__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(AggregateSchema),
  }),
})

export const postIpamAggregatesIndexHandler = defineHandler({
  json: WritableAggregateSchema,
  response: AggregateSchema,
})

export const getIpamAggregatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AggregateSchema,
})

export const putIpamAggregatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableAggregateSchema,
  response: AggregateSchema,
})

export const deleteIpamAggregatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchIpamAggregatesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableAggregateSchema,
  response: AggregateSchema,
})

export const getIpamIpAddressesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      dns_name: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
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
      device: v.string(),
      device_id: v.string(),
      virtual_machine_id: v.string(),
      virtual_machine: v.string(),
      interface: v.string(),
      interface_id: v.string(),
      assigned_to_interface: v.string(),
      status: v.string(),
      role: v.string(),
      tag: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      vrf_id__n: v.string(),
      vrf__n: v.string(),
      virtual_machine_id__n: v.string(),
      virtual_machine__n: v.string(),
      interface__n: v.string(),
      interface_id__n: v.string(),
      status__n: v.string(),
      role__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(IPAddressSchema),
  }),
})

export const postIpamIpAddressesIndexHandler = defineHandler({
  json: WritableIPAddressSchema,
  response: IPAddressSchema,
})

export const getIpamIpAddressesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: IPAddressSchema,
})

export const putIpamIpAddressesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableIPAddressSchema,
  response: IPAddressSchema,
})

export const deleteIpamIpAddressesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchIpamIpAddressesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableIPAddressSchema,
  response: IPAddressSchema,
})

export const getIpamPrefixesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      is_pool: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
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
      region_id: v.string(),
      region: v.string(),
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
      tag: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      vrf_id__n: v.string(),
      vrf__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      vlan_id__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      status__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PrefixSchema),
  }),
})

export const postIpamPrefixesIndexHandler = defineHandler({
  json: WritablePrefixSchema,
  response: PrefixSchema,
})

export const getIpamPrefixesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PrefixSchema,
})

export const putIpamPrefixesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePrefixSchema,
  response: PrefixSchema,
})

export const deleteIpamPrefixesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchIpamPrefixesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePrefixSchema,
  response: PrefixSchema,
})

export const getIpamPrefixesIdAvailableIpsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(AvailableIPSchema),
})

export const postIpamPrefixesIdAvailableIpsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableAvailableIPSchema,
  response: v.array(AvailableIPSchema),
})

export const getIpamPrefixesIdAvailablePrefixesIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(AvailablePrefixSchema),
})

export const postIpamPrefixesIdAvailablePrefixesIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritablePrefixSchema,
  response: v.array(AvailablePrefixSchema),
})

export const getIpamRirsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      is_private: v.string(),
      description: v.string(),
      q: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RIRSchema),
  }),
})

export const postIpamRirsIndexHandler = defineHandler({ json: RIRSchema, response: RIRSchema })

export const getIpamRirsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RIRSchema,
})

export const putIpamRirsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RIRSchema,
  response: RIRSchema,
})

export const deleteIpamRirsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchIpamRirsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RIRSchema,
  response: RIRSchema,
})

export const getIpamRolesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      q: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RoleSchema),
  }),
})

export const postIpamRolesIndexHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

export const getIpamRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RoleSchema,
})

export const putIpamRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RoleSchema,
  response: RoleSchema,
})

export const deleteIpamRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchIpamRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RoleSchema,
  response: RoleSchema,
})

export const getIpamServicesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      protocol: v.string(),
      port: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_machine_id: v.string(),
      virtual_machine: v.string(),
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
      protocol__n: v.string(),
      port__n: v.string(),
      port__lte: v.string(),
      port__lt: v.string(),
      port__gte: v.string(),
      port__gt: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_machine_id__n: v.string(),
      virtual_machine__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ServiceSchema),
  }),
})

export const postIpamServicesIndexHandler = defineHandler({
  json: WritableServiceSchema,
  response: ServiceSchema,
})

export const getIpamServicesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ServiceSchema,
})

export const putIpamServicesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableServiceSchema,
  response: ServiceSchema,
})

export const deleteIpamServicesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchIpamServicesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableServiceSchema,
  response: ServiceSchema,
})

export const getIpamVlanGroupsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VLANGroupSchema),
  }),
})

export const postIpamVlanGroupsIndexHandler = defineHandler({
  json: WritableVLANGroupSchema,
  response: VLANGroupSchema,
})

export const getIpamVlanGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: VLANGroupSchema,
})

export const putIpamVlanGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVLANGroupSchema,
  response: VLANGroupSchema,
})

export const deleteIpamVlanGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchIpamVlanGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVLANGroupSchema,
  response: VLANGroupSchema,
})

export const getIpamVlansIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      vid: v.string(),
      name: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      group_id: v.string(),
      group: v.string(),
      role_id: v.string(),
      role: v.string(),
      status: v.string(),
      tag: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      group_id__n: v.string(),
      group__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      status__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VLANSchema),
  }),
})

export const postIpamVlansIndexHandler = defineHandler({
  json: WritableVLANSchema,
  response: VLANSchema,
})

export const getIpamVlansIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: VLANSchema,
})

export const putIpamVlansIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVLANSchema,
  response: VLANSchema,
})

export const deleteIpamVlansIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchIpamVlansIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVLANSchema,
  response: VLANSchema,
})

export const getIpamVrfsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      rd: v.string(),
      enforce_unique: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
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
      rd__n: v.string(),
      rd__ic: v.string(),
      rd__nic: v.string(),
      rd__iew: v.string(),
      rd__niew: v.string(),
      rd__isw: v.string(),
      rd__nisw: v.string(),
      rd__ie: v.string(),
      rd__nie: v.string(),
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VRFSchema),
  }),
})

export const postIpamVrfsIndexHandler = defineHandler({
  json: WritableVRFSchema,
  response: VRFSchema,
})

export const getIpamVrfsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: VRFSchema,
})

export const putIpamVrfsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVRFSchema,
  response: VRFSchema,
})

export const deleteIpamVrfsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchIpamVrfsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVRFSchema,
  response: VRFSchema,
})

export const getSecretsGenerateRsaKeyPairIndexHandler = defineHandler({})

export const postSecretsGetSessionKeyIndexHandler = defineHandler({})

export const getSecretsSecretRolesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      q: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(SecretRoleSchema),
  }),
})

export const postSecretsSecretRolesIndexHandler = defineHandler({
  json: SecretRoleSchema,
  response: SecretRoleSchema,
})

export const getSecretsSecretRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SecretRoleSchema,
})

export const putSecretsSecretRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SecretRoleSchema,
  response: SecretRoleSchema,
})

export const deleteSecretsSecretRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchSecretsSecretRolesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SecretRoleSchema,
  response: SecretRoleSchema,
})

export const getSecretsSecretsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      role_id: v.string(),
      role: v.string(),
      device_id: v.string(),
      device: v.string(),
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
      role_id__n: v.string(),
      role__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(SecretSchema),
  }),
})

export const postSecretsSecretsIndexHandler = defineHandler({
  json: WritableSecretSchema,
  response: SecretSchema,
})

export const getSecretsSecretsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SecretSchema,
})

export const putSecretsSecretsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableSecretSchema,
  response: SecretSchema,
})

export const deleteSecretsSecretsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchSecretsSecretsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableSecretSchema,
  response: SecretSchema,
})

export const getTenancyTenantGroupsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      q: v.string(),
      parent_id: v.string(),
      parent: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
      parent_id__n: v.string(),
      parent__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(TenantGroupSchema),
  }),
})

export const postTenancyTenantGroupsIndexHandler = defineHandler({
  json: WritableTenantGroupSchema,
  response: TenantGroupSchema,
})

export const getTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TenantGroupSchema,
})

export const putTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableTenantGroupSchema,
  response: TenantGroupSchema,
})

export const deleteTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableTenantGroupSchema,
  response: TenantGroupSchema,
})

export const getTenancyTenantsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      group_id: v.string(),
      group: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      group_id__n: v.string(),
      group__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(TenantSchema),
  }),
})

export const postTenancyTenantsIndexHandler = defineHandler({
  json: WritableTenantSchema,
  response: TenantSchema,
})

export const getTenancyTenantsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TenantSchema,
})

export const putTenancyTenantsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableTenantSchema,
  response: TenantSchema,
})

export const deleteTenancyTenantsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchTenancyTenantsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableTenantSchema,
  response: TenantSchema,
})

export const getVirtualizationClusterGroupsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      q: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ClusterGroupSchema),
  }),
})

export const postVirtualizationClusterGroupsIndexHandler = defineHandler({
  json: ClusterGroupSchema,
  response: ClusterGroupSchema,
})

export const getVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ClusterGroupSchema,
})

export const putVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ClusterGroupSchema,
  response: ClusterGroupSchema,
})

export const deleteVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ClusterGroupSchema,
  response: ClusterGroupSchema,
})

export const getVirtualizationClusterTypesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      q: v.string(),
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
      slug__n: v.string(),
      slug__ic: v.string(),
      slug__nic: v.string(),
      slug__iew: v.string(),
      slug__niew: v.string(),
      slug__isw: v.string(),
      slug__nisw: v.string(),
      slug__ie: v.string(),
      slug__nie: v.string(),
      description__n: v.string(),
      description__ic: v.string(),
      description__nic: v.string(),
      description__iew: v.string(),
      description__niew: v.string(),
      description__isw: v.string(),
      description__nisw: v.string(),
      description__ie: v.string(),
      description__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ClusterTypeSchema),
  }),
})

export const postVirtualizationClusterTypesIndexHandler = defineHandler({
  json: ClusterTypeSchema,
  response: ClusterTypeSchema,
})

export const getVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ClusterTypeSchema,
})

export const putVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ClusterTypeSchema,
  response: ClusterTypeSchema,
})

export const deleteVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ClusterTypeSchema,
  response: ClusterTypeSchema,
})

export const getVirtualizationClustersIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      group_id: v.string(),
      group: v.string(),
      type_id: v.string(),
      type: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      group_id__n: v.string(),
      group__n: v.string(),
      type_id__n: v.string(),
      type__n: v.string(),
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ClusterSchema),
  }),
})

export const postVirtualizationClustersIndexHandler = defineHandler({
  json: WritableClusterSchema,
  response: ClusterSchema,
})

export const getVirtualizationClustersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ClusterSchema,
})

export const putVirtualizationClustersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableClusterSchema,
  response: ClusterSchema,
})

export const deleteVirtualizationClustersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchVirtualizationClustersIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableClusterSchema,
  response: ClusterSchema,
})

export const getVirtualizationInterfacesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      enabled: v.string(),
      mtu: v.string(),
      q: v.string(),
      virtual_machine_id: v.string(),
      virtual_machine: v.string(),
      mac_address: v.string(),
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
      mtu__n: v.string(),
      mtu__lte: v.string(),
      mtu__lt: v.string(),
      mtu__gte: v.string(),
      mtu__gt: v.string(),
      virtual_machine_id__n: v.string(),
      virtual_machine__n: v.string(),
      mac_address__n: v.string(),
      mac_address__ic: v.string(),
      mac_address__nic: v.string(),
      mac_address__iew: v.string(),
      mac_address__niew: v.string(),
      mac_address__isw: v.string(),
      mac_address__nisw: v.string(),
      mac_address__ie: v.string(),
      mac_address__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VirtualMachineInterfaceSchema),
  }),
})

export const postVirtualizationInterfacesIndexHandler = defineHandler({
  json: WritableVirtualMachineInterfaceSchema,
  response: VirtualMachineInterfaceSchema,
})

export const getVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: VirtualMachineInterfaceSchema,
})

export const putVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVirtualMachineInterfaceSchema,
  response: VirtualMachineInterfaceSchema,
})

export const deleteVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVirtualMachineInterfaceSchema,
  response: VirtualMachineInterfaceSchema,
})

export const getVirtualizationVirtualMachinesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      cluster: v.string(),
      vcpus: v.string(),
      memory: v.string(),
      disk: v.string(),
      local_context_data: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      last_updated: v.string(),
      last_updated__gte: v.string(),
      last_updated__lte: v.string(),
      q: v.string(),
      status: v.string(),
      cluster_group_id: v.string(),
      cluster_group: v.string(),
      cluster_type_id: v.string(),
      cluster_type: v.string(),
      cluster_id: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_id: v.string(),
      site: v.string(),
      role_id: v.string(),
      role: v.string(),
      platform_id: v.string(),
      platform: v.string(),
      mac_address: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      status__n: v.string(),
      cluster_group_id__n: v.string(),
      cluster_group__n: v.string(),
      cluster_type_id__n: v.string(),
      cluster_type__n: v.string(),
      cluster_id__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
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
      tag__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VirtualMachineWithConfigContextSchema),
  }),
})

export const postVirtualizationVirtualMachinesIndexHandler = defineHandler({
  json: WritableVirtualMachineWithConfigContextSchema,
  response: VirtualMachineWithConfigContextSchema,
})

export const getVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: VirtualMachineWithConfigContextSchema,
})

export const putVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVirtualMachineWithConfigContextSchema,
  response: VirtualMachineWithConfigContextSchema,
})

export const deleteVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WritableVirtualMachineWithConfigContextSchema,
  response: VirtualMachineWithConfigContextSchema,
})
