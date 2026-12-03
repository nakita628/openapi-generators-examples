import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NestedTagSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedTag = v.InferOutput<typeof NestedTagSchema>

export const NestedTenantSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedTenant = v.InferOutput<typeof NestedTenantSchema>

export const ASNSchema = v.object({
  asn: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
    v.description('32-bit autonomous system number'),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  provider_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  rir: v.pipe(v.number(), v.integer()),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ASN = v.InferOutput<typeof ASNSchema>

export const NestedRIRSchema = v.object({
  aggregate_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRIR = v.InferOutput<typeof NestedRIRSchema>

export const AggregateSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prefix: v.string(),
  rir: NestedRIRSchema,
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type Aggregate = v.InferOutput<typeof AggregateSchema>

export const NestedVRFSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    rd: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
        v.description('Unique route distinguisher (as defined in RFC 4364)'),
      ),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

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

export const NestedVLANGroupSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type NestedVLANGroup = v.InferOutput<typeof NestedVLANGroupSchema>

export const AvailableVLANSchema = v.partial(
  v.object({
    group: NestedVLANGroupSchema,
    vid: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  }),
)

export type AvailableVLAN = v.InferOutput<typeof AvailableVLANSchema>

export const GenericObjectSchema = v.object({
  object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  object_id: v.pipe(v.number(), v.integer()),
  object_type: v.string(),
})

export type GenericObject = v.InferOutput<typeof GenericObjectSchema>

export const CableSchema = v.object({
  a_terminations: v.optional(v.array(GenericObjectSchema)),
  b_terminations: v.optional(v.array(GenericObjectSchema)),
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  length: v.optional(v.nullable(v.number())),
  length_unit: v.optional(
    v.object({
      label: v.picklist(['Kilometers', 'Meters', 'Centimeters', 'Miles', 'Feet', 'Inches']),
      value: v.picklist(['km', 'm', 'cm', 'mi', 'ft', 'in']),
    }),
  ),
  status: v.optional(
    v.object({
      label: v.picklist(['Connected', 'Planned', 'Decommissioning']),
      value: v.picklist(['connected', 'planned', 'decommissioning']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  type: v.optional(
    v.picklist([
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
    ]),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type Cable = v.InferOutput<typeof CableSchema>

export const CableTerminationSchema = v.object({
  cable: v.pipe(v.number(), v.integer()),
  cable_end: v.picklist(['A', 'B']),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  termination: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  termination_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
  termination_type: v.string(),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type CableTermination = v.InferOutput<typeof CableTerminationSchema>

export const NestedProviderSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedProvider = v.InferOutput<typeof NestedProviderSchema>

export const NestedProviderNetworkSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedProviderNetwork = v.InferOutput<typeof NestedProviderNetworkSchema>

export const NestedSiteSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedSite = v.InferOutput<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  port_speed: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  provider_network: NestedProviderNetworkSchema,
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
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedCircuitType = v.InferOutput<typeof NestedCircuitTypeSchema>

export const CircuitSchema = v.object({
  cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  comments: v.optional(v.string()),
  commit_rate: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  termination_a: v.optional(CircuitCircuitTerminationSchema),
  termination_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  termination_z: v.optional(CircuitCircuitTerminationSchema),
  type: NestedCircuitTypeSchema,
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type Circuit = v.InferOutput<typeof CircuitSchema>

export const NestedCableSchema = v.partial(
  v.object({
    display: v.pipe(v.string(), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    label: v.pipe(v.string(), v.maxCodePoints(100)),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
)

export type NestedCable = v.InferOutput<typeof NestedCableSchema>

export const NestedCircuitSchema = v.object({
  cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedCircuit = v.InferOutput<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  circuit: NestedCircuitSchema,
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  port_speed: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  pp_info: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  provider_network: v.optional(NestedProviderNetworkSchema),
  site: v.optional(NestedSiteSchema),
  tags: v.optional(v.array(NestedTagSchema)),
  term_side: v.picklist(['A', 'Z']),
  upstream_speed: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('Upstream speed, if different from port speed'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
})

export type CircuitTermination = v.InferOutput<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type CircuitType = v.InferOutput<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedClusterGroup = v.InferOutput<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedClusterType = v.InferOutput<typeof NestedClusterTypeSchema>

export const ClusterSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(NestedClusterGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  site: v.optional(NestedSiteSchema),
  status: v.optional(
    v.object({
      label: v.picklist(['Planned', 'Staging', 'Active', 'Decommissioning', 'Offline']),
      value: v.picklist(['planned', 'staging', 'active', 'decommissioning', 'offline']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  type: NestedClusterTypeSchema,
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const ClusterGroupSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ClusterGroup = v.InferOutput<typeof ClusterGroupSchema>

export const ClusterTypeSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ClusterType = v.InferOutput<typeof ClusterTypeSchema>

export const ModuleNestedModuleBaySchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ModuleNestedModuleBay = v.InferOutput<typeof ModuleNestedModuleBaySchema>

export const ComponentNestedModuleSchema = v.nullable(
  v.object({
    device: v.pipe(v.number(), v.integer()),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    module_bay: v.optional(ModuleNestedModuleBaySchema),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type ComponentNestedModule = v.InferOutput<typeof ComponentNestedModuleSchema>

export const NestedClusterSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    virtualmachine_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
  }),
)

export type NestedCluster = v.InferOutput<typeof NestedClusterSchema>

export const NestedManufacturerSchema = v.object({
  devicetype_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedManufacturer = v.InferOutput<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = v.object({
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(NestedManufacturerSchema),
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedDeviceType = v.InferOutput<typeof NestedDeviceTypeSchema>

export const NestedLocationSchema = v.nullable(
  v.object({
    _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedLocation = v.InferOutput<typeof NestedLocationSchema>

export const NestedPlatformSchema = v.nullable(
  v.object({
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    virtualmachine_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
  }),
)

export type NestedPlatform = v.InferOutput<typeof NestedPlatformSchema>

export const NestedRegionSchema = v.nullable(
  v.object({
    _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedRegion = v.InferOutput<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = v.object({
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type NestedDeviceRole = v.InferOutput<typeof NestedDeviceRoleSchema>

export const NestedSiteGroupSchema = v.nullable(
  v.object({
    _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedSiteGroup = v.InferOutput<typeof NestedSiteGroupSchema>

export const NestedTenantGroupSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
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
  cluster_types: v.optional(
    v.pipe(
      v.array(NestedClusterTypeSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  clusters: v.optional(
    v.pipe(
      v.array(NestedClusterSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  data: v.object({}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_types: v.optional(
    v.pipe(
      v.array(NestedDeviceTypeSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_active: v.optional(v.boolean()),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  locations: v.optional(
    v.pipe(
      v.array(NestedLocationSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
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
  site_groups: v.optional(
    v.pipe(
      v.array(NestedSiteGroupSchema),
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
      v.array(v.pipe(v.string(), v.regex(/^[-\w]+$/))),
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
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type ConfigContext = v.InferOutput<typeof ConfigContextSchema>

export const NestedDeviceSchema = v.partial(
  v.object({
    display: v.pipe(v.string(), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
)

export type NestedDevice = v.InferOutput<typeof NestedDeviceSchema>

export const ConsolePortSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  module: v.optional(ComponentNestedModuleSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  speed: v.optional(
    v.nullable(
      v.object({
        label: v.picklist([
          '1200 bps',
          '2400 bps',
          '4800 bps',
          '9600 bps',
          '19.2 kbps',
          '38.4 kbps',
          '57.6 kbps',
          '115.2 kbps',
        ]),
        value: v.union([
          v.literal(1200),
          v.literal(2400),
          v.literal(4800),
          v.literal(9600),
          v.literal(19200),
          v.literal(38400),
          v.literal(57600),
          v.literal(115200),
        ]),
      }),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'Mini-DIN 8',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'USB Micro AB',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'mini-din-8',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'other',
      ]),
    }),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ConsolePort = v.InferOutput<typeof ConsolePortSchema>

export const NestedModuleTypeSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    manufacturer: v.optional(NestedManufacturerSchema),
    model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedModuleType = v.InferOutput<typeof NestedModuleTypeSchema>

export const ConsolePortTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(NestedDeviceTypeSchema),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_type: v.optional(NestedModuleTypeSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'Mini-DIN 8',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'USB Micro AB',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'mini-din-8',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'other',
      ]),
    }),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ConsolePortTemplate = v.InferOutput<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  module: v.optional(ComponentNestedModuleSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  speed: v.optional(
    v.nullable(
      v.object({
        label: v.picklist([
          '1200 bps',
          '2400 bps',
          '4800 bps',
          '9600 bps',
          '19.2 kbps',
          '38.4 kbps',
          '57.6 kbps',
          '115.2 kbps',
        ]),
        value: v.union([
          v.literal(1200),
          v.literal(2400),
          v.literal(4800),
          v.literal(9600),
          v.literal(19200),
          v.literal(38400),
          v.literal(57600),
          v.literal(115200),
        ]),
      }),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'Mini-DIN 8',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'USB Micro AB',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'mini-din-8',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'other',
      ]),
    }),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ConsoleServerPort = v.InferOutput<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(NestedDeviceTypeSchema),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_type: v.optional(NestedModuleTypeSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'Mini-DIN 8',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'USB Micro AB',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'mini-din-8',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'other',
      ]),
    }),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ConsoleServerPortTemplate = v.InferOutput<typeof ConsoleServerPortTemplateSchema>

export const NestedContactGroupSchema = v.nullable(
  v.object({
    _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    contact_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedContactGroup = v.InferOutput<typeof NestedContactGroupSchema>

export const ContactSchema = v.object({
  address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
  group: v.optional(NestedContactGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  phone: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  tags: v.optional(v.array(NestedTagSchema)),
  title: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type Contact = v.InferOutput<typeof ContactSchema>

export const NestedContactSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedContact = v.InferOutput<typeof NestedContactSchema>

export const NestedContactRoleSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedContactRole = v.InferOutput<typeof NestedContactRoleSchema>

export const ContactAssignmentSchema = v.object({
  contact: NestedContactSchema,
  content_type: v.string(),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
  priority: v.optional(
    v.object({
      label: v.picklist(['Primary', 'Secondary', 'Tertiary', 'Inactive']),
      value: v.picklist(['primary', 'secondary', 'tertiary', 'inactive']),
    }),
  ),
  role: v.optional(NestedContactRoleSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ContactAssignment = v.InferOutput<typeof ContactAssignmentSchema>

export const ContactGroupSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  contact_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(NestedContactGroupSchema),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ContactGroup = v.InferOutput<typeof ContactGroupSchema>

export const ContactRoleSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ContactRole = v.InferOutput<typeof ContactRoleSchema>

export const ContentTypeSchema = v.object({
  app_label: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const CustomFieldSchema = v.object({
  choices: v.optional(
    v.pipe(
      v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)))),
      v.description('Comma-separated list of available choices (for selection fields)'),
    ),
  ),
  content_types: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  data_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  default: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description(
        'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
      ),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  filter_logic: v.optional(
    v.object({
      label: v.picklist(['Disabled', 'Loose', 'Exact']),
      value: v.picklist(['disabled', 'loose', 'exact']),
    }),
  ),
  group_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Custom fields within the same group will be displayed together'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        "Name of the field as displayed to users (if not provided, the field's name will be used)",
      ),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('Internal field name'),
  ),
  object_type: v.optional(v.string()),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If true, this field is required when creating new objects or editing an existing object.',
      ),
    ),
  ),
  search_weight: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      v.description(
        'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
      ),
    ),
  ),
  type: v.object({
    label: v.picklist([
      'Text',
      'Text (long)',
      'Integer',
      'Decimal',
      'Boolean (true/false)',
      'Date',
      'URL',
      'JSON',
      'Selection',
      'Multiple selection',
      'Object',
      'Multiple objects',
    ]),
    value: v.picklist([
      'text',
      'longtext',
      'integer',
      'decimal',
      'boolean',
      'date',
      'url',
      'json',
      'select',
      'multiselect',
      'object',
      'multiobject',
    ]),
  }),
  ui_visibility: v.optional(
    v.object({
      label: v.picklist(['Read/Write', 'Read-only', 'Hidden']),
      value: v.picklist(['read-write', 'read-only', 'hidden']),
    }),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  validation_maximum: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Maximum allowed value (for numeric fields)'),
    ),
  ),
  validation_minimum: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Minimum allowed value (for numeric fields)'),
    ),
  ),
  validation_regex: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(500)),
      v.description(
        'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
      ),
    ),
  ),
  weight: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      v.description('Fields with higher weights appear lower in a form.'),
    ),
  ),
})

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const CustomLinkSchema = v.object({
  button_class: v.optional(
    v.pipe(
      v.picklist([
        'outline-dark',
        'blue',
        'indigo',
        'purple',
        'pink',
        'red',
        'orange',
        'yellow',
        'green',
        'teal',
        'cyan',
        'gray',
        'black',
        'white',
        'ghost-dark',
      ]),
      v.description('The class of the first link in a group will be used for the dropdown button'),
    ),
  ),
  content_types: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enabled: v.optional(v.boolean()),
  group_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Links with the same group will appear as a dropdown menu'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_text: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Jinja2 template code for link text'),
  ),
  link_url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Jinja2 template code for link URL'),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  new_window: v.optional(v.pipe(v.boolean(), v.description('Force link to open in a new window'))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type CustomLink = v.InferOutput<typeof CustomLinkSchema>

export const NestedIPAddressSchema = v.object({
  address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  family: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedIPAddress = v.InferOutput<typeof NestedIPAddressSchema>

export const NestedRackSchema = v.nullable(
  v.object({
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedRack = v.InferOutput<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    master: NestedDeviceSchema,
    member_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedVirtualChassis = v.InferOutput<typeof NestedVirtualChassisSchema>

export const DeviceSchema = v.object({
  airflow: v.optional(
    v.object({
      label: v.picklist([
        'Front to rear',
        'Rear to front',
        'Left to right',
        'Right to left',
        'Side to rear',
        'Passive',
        'Mixed',
      ]),
      value: v.picklist([
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ]),
    }),
  ),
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
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  face: v.optional(
    v.object({ label: v.picklist(['Front', 'Rear']), value: v.picklist(['front', 'rear']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.object({}))),
  location: v.optional(NestedLocationSchema),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  parent_device: v.optional(NestedDeviceSchema),
  platform: v.optional(NestedPlatformSchema),
  position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0.5)))),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  installed_device: v.optional(NestedDeviceSchema),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type DeviceBay = v.InferOutput<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: NestedDeviceTypeSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type DeviceBayTemplate = v.InferOutput<typeof DeviceBayTemplateSchema>

export const DeviceNAPALMSchema = v.object({ method: v.object({}) })

export type DeviceNAPALM = v.InferOutput<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vm_role: v.optional(
    v.pipe(v.boolean(), v.description('Virtual machines may be assigned to this role')),
  ),
})

export type DeviceRole = v.InferOutput<typeof DeviceRoleSchema>

export const DeviceTypeSchema = v.object({
  airflow: v.optional(
    v.object({
      label: v.picklist([
        'Front to rear',
        'Rear to front',
        'Left to right',
        'Right to left',
        'Side to rear',
        'Passive',
        'Mixed',
      ]),
      value: v.picklist([
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ]),
    }),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  front_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_full_depth: v.optional(
    v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: NestedManufacturerSchema,
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  part_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Discrete part number (optional)'),
    ),
  ),
  rear_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  subdevice_role: v.optional(
    v.object({ label: v.picklist(['Parent', 'Child']), value: v.picklist(['parent', 'child']) }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  u_height: v.optional(v.pipe(v.number(), v.minValue(0)), 1),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.nullable(v.number())),
  weight_unit: v.optional(
    v.object({
      label: v.picklist(['Kilograms', 'Grams', 'Pounds', 'Ounces']),
      value: v.picklist(['kg', 'g', 'lb', 'oz']),
    }),
  ),
})

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = v.object({
  airflow: v.optional(
    v.object({
      label: v.picklist([
        'Front to rear',
        'Rear to front',
        'Left to right',
        'Right to left',
        'Side to rear',
        'Passive',
        'Mixed',
      ]),
      value: v.picklist([
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ]),
    }),
  ),
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this device'),
    ),
  ),
  cluster: v.optional(NestedClusterSchema),
  comments: v.optional(v.string()),
  config_context: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  face: v.optional(
    v.object({ label: v.picklist(['Front', 'Rear']), value: v.picklist(['front', 'rear']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.object({}))),
  location: v.optional(NestedLocationSchema),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  parent_device: v.optional(NestedDeviceSchema),
  platform: v.optional(NestedPlatformSchema),
  position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0.5)))),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
  as_attachment: v.optional(v.pipe(v.boolean(), v.description('Download file as attachment'))),
  content_types: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  file_extension: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(15)),
      v.description('Extension to append to the rendered filename'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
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
      'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ExportTemplate = v.InferOutput<typeof ExportTemplateSchema>

export const FHRPGroupSchema = v.object({
  auth_key: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
  auth_type: v.optional(v.picklist(['plaintext', 'md5'])),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ip_addresses: v.optional(v.pipe(v.array(NestedIPAddressSchema), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  protocol: v.picklist(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type FHRPGroup = v.InferOutput<typeof FHRPGroupSchema>

export const NestedFHRPGroupSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  protocol: v.picklist(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedFHRPGroup = v.InferOutput<typeof NestedFHRPGroupSchema>

export const FHRPGroupAssignmentSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: NestedFHRPGroupSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  interface: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  interface_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
  interface_type: v.string(),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  priority: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type FHRPGroupAssignment = v.InferOutput<typeof FHRPGroupAssignmentSchema>

export const FrontPortRearPortSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type FrontPortRearPort = v.InferOutput<typeof FrontPortRearPortSchema>

export const FrontPortSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  module: v.optional(ComponentNestedModuleSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  rear_port: FrontPortRearPortSchema,
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.object({
    label: v.picklist([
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
    ]),
    value: v.picklist([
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
    ]),
  }),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type FrontPort = v.InferOutput<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRearPortTemplate = v.InferOutput<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = v.object({
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(NestedDeviceTypeSchema),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_type: v.optional(NestedModuleTypeSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  rear_port: NestedRearPortTemplateSchema,
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
  type: v.object({
    label: v.picklist([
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
    ]),
    value: v.picklist([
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
    ]),
  }),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type FrontPortTemplate = v.InferOutput<typeof FrontPortTemplateSchema>

export const GroupSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  user_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type Group = v.InferOutput<typeof GroupSchema>

export const IPAddressSchema = v.object({
  address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  assigned_object_id: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
  ),
  assigned_object_type: v.optional(v.nullable(v.string())),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  dns_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/),
        v.maxCodePoints(255),
      ),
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
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  nat_inside: v.optional(NestedIPAddressSchema),
  nat_outside: v.optional(v.pipe(v.array(NestedIPAddressSchema), v.metadata({ readOnly: true }))),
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
      label: v.picklist(['Active', 'Reserved', 'Deprecated', 'DHCP', 'SLAAC']),
      value: v.picklist(['active', 'reserved', 'deprecated', 'dhcp', 'slaac']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vrf: v.optional(NestedVRFSchema),
})

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const IPNetworkSchema = v.partial(v.object({}))

export type IPNetwork = v.InferOutput<typeof IPNetworkSchema>

export const NestedRoleSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedRole = v.InferOutput<typeof NestedRoleSchema>

export const IPRangeSchema = v.object({
  children: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  end_address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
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
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  role: v.optional(NestedRoleSchema),
  size: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  start_address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  status: v.optional(
    v.object({
      label: v.picklist(['Active', 'Reserved', 'Deprecated']),
      value: v.picklist(['active', 'reserved', 'deprecated']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vrf: v.optional(NestedVRFSchema),
})

export type IPRange = v.InferOutput<typeof IPRangeSchema>

export const ImageAttachmentSchema = v.object({
  content_type: v.string(),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  image_height: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
  image_width: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
  parent: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ImageAttachment = v.InferOutput<typeof ImageAttachmentSchema>

export const NestedInterfaceSchema = v.nullable(
  v.object({
    _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    cable: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    device: v.optional(NestedDeviceSchema),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedInterface = v.InferOutput<typeof NestedInterfaceSchema>

export const NestedL2VPNSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  identifier: v.optional(
    v.nullable(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9223372036854776000),
        v.maxValue(9223372036854776000),
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  type: v.picklist([
    'vpws',
    'vpls',
    'vxlan',
    'vxlan-evpn',
    'mpls-evpn',
    'pbb-evpn',
    'epl',
    'evpl',
    'ep-lan',
    'evp-lan',
    'ep-tree',
    'evp-tree',
  ]),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedL2VPN = v.InferOutput<typeof NestedL2VPNSchema>

export const NestedL2VPNTerminationSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  l2vpn: NestedL2VPNSchema,
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedL2VPNTermination = v.InferOutput<typeof NestedL2VPNTerminationSchema>

export const NestedVLANSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
  }),
)

export type NestedVLAN = v.InferOutput<typeof NestedVLANSchema>

export const NestedVirtualDeviceContextSchema = v.object({
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  identifier: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Numeric identifier unique to the parent device'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedVirtualDeviceContext = v.InferOutput<typeof NestedVirtualDeviceContextSchema>

export const NestedWirelessLANSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ssid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedWirelessLAN = v.InferOutput<typeof NestedWirelessLANSchema>

export const NestedWirelessLinkSchema = v.partial(
  v.object({
    display: v.pipe(v.string(), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ssid: v.pipe(v.string(), v.maxCodePoints(32)),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
)

export type NestedWirelessLink = v.InferOutput<typeof NestedWirelessLinkSchema>

export const InterfaceSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  bridge: v.optional(NestedInterfaceSchema),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  count_fhrp_groups: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  count_ipaddresses: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  duplex: v.optional(
    v.object({
      label: v.picklist(['Half', 'Full', 'Auto']),
      value: v.picklist(['half', 'full', 'auto']),
    }),
  ),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  l2vpn_termination: v.optional(NestedL2VPNTerminationSchema),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  lag: v.optional(NestedInterfaceSchema),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mac_address: v.optional(v.nullable(v.string())),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  mgmt_only: v.optional(
    v.pipe(v.boolean(), v.description('This interface is used only for out-of-band management')),
  ),
  mode: v.optional(
    v.object({
      label: v.picklist(['Access', 'Tagged', 'Tagged (All)']),
      value: v.picklist(['access', 'tagged', 'tagged-all']),
    }),
  ),
  module: v.optional(ComponentNestedModuleSchema),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  parent: v.optional(NestedInterfaceSchema),
  poe_mode: v.optional(
    v.object({ label: v.picklist(['PD', 'PSE']), value: v.picklist(['pd', 'pse']) }),
  ),
  poe_type: v.optional(
    v.object({
      label: v.picklist([
        '802.3af (Type 1)',
        '802.3at (Type 2)',
        '802.3az (Type 2)',
        '802.3bt (Type 3)',
        '802.3bt (Type 4)',
        'Passive 24V (2-pair)',
        'Passive 24V (4-pair)',
        'Passive 48V (2-pair)',
        'Passive 48V (4-pair)',
      ]),
      value: v.picklist([
        'type1-ieee802.3af',
        'type2-ieee802.3at',
        'type2-ieee802.3az',
        'type3-ieee802.3bt',
        'type4-ieee802.3bt',
        'passive-24v-2pair',
        'passive-24v-4pair',
        'passive-48v-2pair',
        'passive-48v-4pair',
      ]),
    }),
  ),
  rf_channel: v.optional(
    v.object({
      label: v.picklist([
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
      ]),
      value: v.picklist([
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
      ]),
    }),
  ),
  rf_channel_frequency: v.optional(v.nullable(v.number())),
  rf_channel_width: v.optional(v.nullable(v.number())),
  rf_role: v.optional(
    v.object({
      label: v.picklist(['Access point', 'Station']),
      value: v.picklist(['ap', 'station']),
    }),
  ),
  speed: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(NestedVLANSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tx_power: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127)))),
  type: v.object({
    label: v.picklist([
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
    ]),
    value: v.picklist([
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
    ]),
  }),
  untagged_vlan: v.optional(NestedVLANSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vdcs: v.optional(
    v.pipe(
      v.array(NestedVirtualDeviceContextSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  vrf: v.optional(NestedVRFSchema),
  wireless_lans: v.optional(
    v.pipe(
      v.array(NestedWirelessLANSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  wireless_link: v.optional(NestedWirelessLinkSchema),
  wwn: v.optional(v.pipe(v.nullable(v.string()), v.description('64-bit World Wide Name'))),
})

export type Interface = v.InferOutput<typeof InterfaceSchema>

export const InterfaceTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(NestedDeviceTypeSchema),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  mgmt_only: v.optional(v.boolean()),
  module_type: v.optional(NestedModuleTypeSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  poe_mode: v.optional(
    v.object({ label: v.picklist(['PD', 'PSE']), value: v.picklist(['pd', 'pse']) }),
  ),
  poe_type: v.optional(
    v.object({
      label: v.picklist([
        '802.3af (Type 1)',
        '802.3at (Type 2)',
        '802.3az (Type 2)',
        '802.3bt (Type 3)',
        '802.3bt (Type 4)',
        'Passive 24V (2-pair)',
        'Passive 24V (4-pair)',
        'Passive 48V (2-pair)',
        'Passive 48V (4-pair)',
      ]),
      value: v.picklist([
        'type1-ieee802.3af',
        'type2-ieee802.3at',
        'type2-ieee802.3az',
        'type3-ieee802.3bt',
        'type4-ieee802.3bt',
        'passive-24v-2pair',
        'passive-24v-4pair',
        'passive-48v-2pair',
        'passive-48v-4pair',
      ]),
    }),
  ),
  type: v.object({
    label: v.picklist([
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
    ]),
    value: v.picklist([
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
    ]),
  }),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type InterfaceTemplate = v.InferOutput<typeof InterfaceTemplateSchema>

export const NestedInventoryItemRoleSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    inventoryitem_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedInventoryItemRole = v.InferOutput<typeof NestedInventoryItemRoleSchema>

export const InventoryItemSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this item'),
    ),
  ),
  component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  component_id: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
  ),
  component_type: v.optional(v.nullable(v.string())),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  discovered: v.optional(
    v.pipe(v.boolean(), v.description('This item was automatically discovered')),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: v.optional(NestedManufacturerSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  part_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Manufacturer-assigned part identifier'),
    ),
  ),
  role: v.optional(NestedInventoryItemRoleSchema),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type InventoryItem = v.InferOutput<typeof InventoryItemSchema>

export const InventoryItemRoleSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  inventoryitem_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type InventoryItemRole = v.InferOutput<typeof InventoryItemRoleSchema>

export const InventoryItemTemplateSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  component_id: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
  ),
  component_type: v.optional(v.nullable(v.string())),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: NestedDeviceTypeSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: v.optional(NestedManufacturerSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  part_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Manufacturer-assigned part identifier'),
    ),
  ),
  role: v.optional(NestedInventoryItemRoleSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type InventoryItemTemplate = v.InferOutput<typeof InventoryItemTemplateSchema>

export const NestedUserSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  username: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  ),
})

export type NestedUser = v.InferOutput<typeof NestedUserSchema>

export const JobResultSchema = v.object({
  completed: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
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
  data: v.optional(v.nullable(v.object({}))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  interval: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('Recurrence interval (in minutes)'),
    ),
  ),
  job_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  obj_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  scheduled: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  started: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Pending', 'Scheduled', 'Running', 'Completed', 'Errored', 'Failed']),
        value: v.picklist(['pending', 'scheduled', 'running', 'completed', 'errored', 'failed']),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  user: v.optional(NestedUserSchema),
})

export type JobResult = v.InferOutput<typeof JobResultSchema>

export const JournalEntrySchema = v.object({
  assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  assigned_object_id: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(0),
    v.maxValue(9223372036854776000),
  ),
  assigned_object_type: v.string(),
  comments: v.pipe(v.string(), v.minCodePoints(1)),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  custom_fields: v.optional(v.object({}), {}),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  kind: v.optional(
    v.object({
      label: v.picklist(['Info', 'Success', 'Warning', 'Danger']),
      value: v.picklist(['info', 'success', 'warning', 'danger']),
    }),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type JournalEntry = v.InferOutput<typeof JournalEntrySchema>

export const NestedRouteTargetSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(21)),
    v.description('Route target value (formatted in accordance with RFC 4360)'),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRouteTarget = v.InferOutput<typeof NestedRouteTargetSchema>

export const L2VPNSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  export_targets: v.optional(
    v.pipe(
      v.array(NestedRouteTargetSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  identifier: v.optional(
    v.nullable(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9223372036854776000),
        v.maxValue(9223372036854776000),
      ),
    ),
  ),
  import_targets: v.optional(
    v.pipe(
      v.array(NestedRouteTargetSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  type: v.optional(
    v.object({
      label: v.picklist([
        'VPWS',
        'VPLS',
        'VXLAN',
        'VXLAN-EVPN',
        'MPLS EVPN',
        'PBB EVPN',
        'EPL',
        'EVPL',
        'Ethernet Private LAN',
        'Ethernet Virtual Private LAN',
        'Ethernet Private Tree',
        'Ethernet Virtual Private Tree',
      ]),
      value: v.picklist([
        'vpws',
        'vpls',
        'vxlan',
        'vxlan-evpn',
        'mpls-evpn',
        'pbb-evpn',
        'epl',
        'evpl',
        'ep-lan',
        'evp-lan',
        'ep-tree',
        'evp-tree',
      ]),
    }),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type L2VPN = v.InferOutput<typeof L2VPNSchema>

export const L2VPNTerminationSchema = v.object({
  assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  assigned_object_id: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(0),
    v.maxValue(9223372036854776000),
  ),
  assigned_object_type: v.string(),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  l2vpn: NestedL2VPNSchema,
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type L2VPNTermination = v.InferOutput<typeof L2VPNTerminationSchema>

export const LocationSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(NestedLocationSchema),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site: NestedSiteSchema,
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  status: v.optional(
    v.object({
      label: v.picklist(['Planned', 'Staging', 'Active', 'Decommissioning', 'Retired']),
      value: v.picklist(['planned', 'staging', 'active', 'decommissioning', 'retired']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type Location = v.InferOutput<typeof LocationSchema>

export const ManufacturerSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  devicetype_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  inventoryitem_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  platform_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type Manufacturer = v.InferOutput<typeof ManufacturerSchema>

export const NestedModuleSchema = v.partial(
  v.object({
    device: NestedDeviceSchema,
    display: v.pipe(v.string(), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    module_bay: ModuleNestedModuleBaySchema,
    module_type: NestedModuleTypeSchema,
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
)

export type NestedModule = v.InferOutput<typeof NestedModuleSchema>

export const NestedModuleBaySchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  module: v.optional(NestedModuleSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedModuleBay = v.InferOutput<typeof NestedModuleBaySchema>

export const ModuleSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this device'),
    ),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_bay: NestedModuleBaySchema,
  module_type: NestedModuleTypeSchema,
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  status: v.optional(
    v.object({
      label: v.picklist(['Offline', 'Active', 'Planned', 'Staged', 'Failed', 'Decommissioning']),
      value: v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type Module = v.InferOutput<typeof ModuleSchema>

export const ModuleBayNestedModuleSchema = v.nullable(
  v.partial(
    v.object({
      display: v.pipe(v.string(), v.metadata({ readOnly: true })),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      serial: v.pipe(v.string(), v.maxCodePoints(50)),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
)

export type ModuleBayNestedModule = v.InferOutput<typeof ModuleBayNestedModuleSchema>

export const ModuleBaySchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  installed_module: v.optional(ModuleBayNestedModuleSchema),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  position: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(30)),
      v.description('Identifier to reference when renaming installed components'),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ModuleBay = v.InferOutput<typeof ModuleBaySchema>

export const ModuleBayTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: NestedDeviceTypeSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  position: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(30)),
      v.description('Identifier to reference when renaming installed components'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ModuleBayTemplate = v.InferOutput<typeof ModuleBayTemplateSchema>

export const ModuleTypeSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: NestedManufacturerSchema,
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  part_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Discrete part number (optional)'),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.nullable(v.number())),
  weight_unit: v.optional(
    v.object({
      label: v.picklist(['Kilograms', 'Grams', 'Pounds', 'Ounces']),
      value: v.picklist(['kg', 'g', 'lb', 'oz']),
    }),
  ),
})

export type ModuleType = v.InferOutput<typeof ModuleTypeSchema>

export const NestedASNSchema = v.object({
  asn: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
    v.description('32-bit autonomous system number'),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedASN = v.InferOutput<typeof NestedASNSchema>

export const NestedGroupSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedGroup = v.InferOutput<typeof NestedGroupSchema>

export const NestedPowerPanelSchema = v.object({
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedPowerPanel = v.InferOutput<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = v.nullable(
  v.object({
    _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    cable: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    device: v.optional(NestedDeviceSchema),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedPowerPort = v.InferOutput<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
      ),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedPowerPortTemplate = v.InferOutput<typeof NestedPowerPortTemplateSchema>

export const NestedRackRoleSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedRackRole = v.InferOutput<typeof NestedRackRoleSchema>

export const NestedVirtualMachineSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
)

export type NestedVirtualMachine = v.InferOutput<typeof NestedVirtualMachineSchema>

export const NestedVMInterfaceSchema = v.nullable(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    virtual_machine: v.optional(NestedVirtualMachineSchema),
  }),
)

export type NestedVMInterface = v.InferOutput<typeof NestedVMInterfaceSchema>

export const NestedWirelessLANGroupSchema = v.nullable(
  v.object({
    _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    wirelesslan_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
  }),
)

export type NestedWirelessLANGroup = v.InferOutput<typeof NestedWirelessLANGroupSchema>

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
      v.object({}),
      v.description('\nSerialize a nested representation of the changed object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  changed_object_id: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(0),
    v.maxValue(9223372036854776000),
  ),
  changed_object_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  postchange_data: v.optional(v.pipe(v.nullable(v.object({})), v.metadata({ readOnly: true }))),
  prechange_data: v.optional(v.pipe(v.nullable(v.object({})), v.metadata({ readOnly: true }))),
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
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  user: v.optional(NestedUserSchema),
  user_name: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
})

export type ObjectChange = v.InferOutput<typeof ObjectChangeSchema>

export const ObjectPermissionSchema = v.object({
  actions: v.pipe(
    v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30))),
    v.description('The list of actions granted by this permission'),
  ),
  constraints: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description('Queryset filter matching the applicable objects of the selected type(s)'),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enabled: v.optional(v.boolean()),
  groups: v.optional(
    v.pipe(
      v.array(NestedGroupSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  object_types: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  users: v.optional(
    v.pipe(
      v.array(NestedUserSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
})

export type ObjectPermission = v.InferOutput<typeof ObjectPermissionSchema>

export const PlatformSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: v.optional(NestedManufacturerSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  napalm_args: v.optional(
    v.pipe(
      v.nullable(v.object({})),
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
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type Platform = v.InferOutput<typeof PlatformSchema>

export const PowerFeedSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  max_utilization: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum permissible draw (percentage)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.optional(
    v.object({
      label: v.picklist(['Primary', 'Redundant']),
      value: v.picklist(['primary', 'redundant']),
    }),
    { label: 'Primary', value: 'primary' },
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
})

export type PowerFeed = v.InferOutput<typeof PowerFeedSchema>

export const PowerOutletSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  feed_leg: v.optional(
    v.object({ label: v.picklist(['A', 'B', 'C']), value: v.picklist(['A', 'B', 'C']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  module: v.optional(ComponentNestedModuleSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  power_port: v.optional(NestedPowerPortSchema),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.optional(
    v.object({
      label: v.picklist([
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
      ]),
      value: v.picklist([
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
      ]),
    }),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type PowerOutlet = v.InferOutput<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(NestedDeviceTypeSchema),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  feed_leg: v.optional(
    v.object({ label: v.picklist(['A', 'B', 'C']), value: v.picklist(['A', 'B', 'C']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_type: v.optional(NestedModuleTypeSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  power_port: v.optional(NestedPowerPortTemplateSchema),
  type: v.optional(
    v.object({
      label: v.picklist([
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
      ]),
      value: v.picklist([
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
      ]),
    }),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type PowerOutletTemplate = v.InferOutput<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  location: v.optional(NestedLocationSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  site: NestedSiteSchema,
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type PowerPanel = v.InferOutput<typeof PowerPanelSchema>

export const PowerPortSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  module: v.optional(ComponentNestedModuleSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.optional(
    v.object({
      label: v.picklist([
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
      ]),
      value: v.picklist([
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
      ]),
    }),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type PowerPort = v.InferOutput<typeof PowerPortSchema>

export const PowerPortTemplateSchema = v.object({
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(NestedDeviceTypeSchema),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  module_type: v.optional(NestedModuleTypeSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  type: v.optional(
    v.object({
      label: v.picklist([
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
      ]),
      value: v.picklist([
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
      ]),
    }),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type PowerPortTemplate = v.InferOutput<typeof PowerPortTemplateSchema>

export const PrefixSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  children: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  mark_utilized: v.optional(v.pipe(v.boolean(), v.description('Treat as 100% utilized'))),
  prefix: v.pipe(v.string(), v.description('IPv4 or IPv6 network with mask')),
  role: v.optional(NestedRoleSchema),
  site: v.optional(NestedSiteSchema),
  status: v.optional(
    v.object({
      label: v.picklist(['Container', 'Active', 'Reserved', 'Deprecated']),
      value: v.picklist(['container', 'active', 'reserved', 'deprecated']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan: v.optional(NestedVLANSchema),
  vrf: v.optional(NestedVRFSchema),
})

export type Prefix = v.InferOutput<typeof PrefixSchema>

export const PrefixLengthSchema = v.object({ prefix_length: v.pipe(v.number(), v.integer()) })

export type PrefixLength = v.InferOutput<typeof PrefixLengthSchema>

export const ProviderSchema = v.object({
  account: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
  asns: v.optional(
    v.pipe(
      v.array(NestedASNSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type Provider = v.InferOutput<typeof ProviderSchema>

export const ProviderNetworkSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  provider: NestedProviderSchema,
  service_id: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ProviderNetwork = v.InferOutput<typeof ProviderNetworkSchema>

export const RIRSchema = v.object({
  aggregate_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_private: v.optional(
    v.pipe(v.boolean(), v.description('IP space managed by this RIR is considered private')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  desc_units: v.optional(v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom'))),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  facility_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  location: v.optional(NestedLocationSchema),
  max_weight: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('Maximum load capacity for the rack'),
    ),
  ),
  mounting_depth: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description(
        'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  type: v.optional(
    v.object({
      label: v.picklist([
        '2-post frame',
        '4-post frame',
        '4-post cabinet',
        'Wall-mounted frame',
        'Wall-mounted frame (vertical)',
        'Wall-mounted cabinet',
        'Wall-mounted cabinet (vertical)',
      ]),
      value: v.picklist([
        '2-post-frame',
        '4-post-frame',
        '4-post-cabinet',
        'wall-frame',
        'wall-frame-vertical',
        'wall-cabinet',
        'wall-cabinet-vertical',
      ]),
    }),
  ),
  u_height: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Height in rack units'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.nullable(v.number())),
  weight_unit: v.optional(
    v.object({
      label: v.picklist(['Kilograms', 'Grams', 'Pounds', 'Ounces']),
      value: v.picklist(['kg', 'g', 'lb', 'oz']),
    }),
  ),
  width: v.optional(
    v.object({
      label: v.picklist(['10 inches', '19 inches', '21 inches', '23 inches']),
      value: v.union([v.literal(10), v.literal(19), v.literal(21), v.literal(23)]),
    }),
  ),
})

export type Rack = v.InferOutput<typeof RackSchema>

export const RackReservationSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  rack: NestedRackSchema,
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  user: NestedUserSchema,
})

export type RackReservation = v.InferOutput<typeof RackReservationSchema>

export const RackRoleSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type RackRole = v.InferOutput<typeof RackRoleSchema>

export const RackUnitSchema = v.partial(
  v.object({
    device: NestedDeviceSchema,
    display: v.pipe(v.string(), v.metadata({ readOnly: true })),
    face: v.pipe(
      v.object({ label: v.picklist(['Front', 'Rear']), value: v.picklist(['front', 'rear']) }),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(v.number(), v.metadata({ readOnly: true })),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    occupied: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type RackUnit = v.InferOutput<typeof RackUnitSchema>

export const RearPortSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  module: v.optional(ComponentNestedModuleSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.object({
    label: v.picklist([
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
    ]),
    value: v.picklist([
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
    ]),
  }),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type RearPort = v.InferOutput<typeof RearPortSchema>

export const RearPortTemplateSchema = v.object({
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(NestedDeviceTypeSchema),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_type: v.optional(NestedModuleTypeSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
  type: v.object({
    label: v.picklist([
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
    ]),
    value: v.picklist([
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
    ]),
  }),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type RearPortTemplate = v.InferOutput<typeof RearPortTemplateSchema>

export const RegionSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(NestedRegionSchema),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type Region = v.InferOutput<typeof RegionSchema>

export const RoleSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type Role = v.InferOutput<typeof RoleSchema>

export const RouteTargetSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(21)),
    v.description('Route target value (formatted in accordance with RFC 4360)'),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type RouteTarget = v.InferOutput<typeof RouteTargetSchema>

export const SavedFilterSchema = v.object({
  content_types: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parameters: v.object({}),
  shared: v.optional(v.boolean()),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  user: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type SavedFilter = v.InferOutput<typeof SavedFilterSchema>

export const ServiceSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.optional(NestedDeviceSchema),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddresses: v.optional(
    v.pipe(
      v.array(NestedIPAddressSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  ports: v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
  protocol: v.optional(
    v.object({
      label: v.picklist(['TCP', 'UDP', 'SCTP']),
      value: v.picklist(['tcp', 'udp', 'sctp']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtual_machine: v.optional(NestedVirtualMachineSchema),
})

export type Service = v.InferOutput<typeof ServiceSchema>

export const ServiceTemplateSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  ports: v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
  protocol: v.optional(
    v.object({
      label: v.picklist(['TCP', 'UDP', 'SCTP']),
      value: v.picklist(['tcp', 'udp', 'sctp']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type ServiceTemplate = v.InferOutput<typeof ServiceTemplateSchema>

export const SiteSchema = v.object({
  asns: v.optional(
    v.pipe(
      v.array(NestedASNSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  facility: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Local facility ID or description'),
    ),
  ),
  group: v.optional(NestedSiteGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  latitude: v.optional(v.pipe(v.nullable(v.number()), v.description('GPS coordinate (latitude)'))),
  longitude: v.optional(
    v.pipe(v.nullable(v.number()), v.description('GPS coordinate (longitude)')),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  region: v.optional(NestedRegionSchema),
  shipping_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  status: v.optional(
    v.object({
      label: v.picklist(['Planned', 'Staging', 'Active', 'Decommissioning', 'Retired']),
      value: v.picklist(['planned', 'staging', 'active', 'decommissioning', 'retired']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  time_zone: v.optional(v.nullable(v.string())),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type Site = v.InferOutput<typeof SiteSchema>

export const SiteGroupSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(NestedSiteGroupSchema),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type SiteGroup = v.InferOutput<typeof SiteGroupSchema>

export const TagSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  tagged_items: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(NestedTenantGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  vrf_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type Tenant = v.InferOutput<typeof TenantSchema>

export const TenantGroupSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(NestedTenantGroupSchema),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type TenantGroup = v.InferOutput<typeof TenantGroupSchema>

export const TokenSchema = v.object({
  allowed_ips: v.optional(v.array(IPNetworkSchema), []),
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
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  expires: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  key: v.optional(v.pipe(v.string(), v.codePoints(40))),
  last_used: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  user: NestedUserSchema,
  write_enabled: v.optional(
    v.pipe(v.boolean(), v.description('Permit create/update/delete operations using this key')),
  ),
})

export type Token = v.InferOutput<typeof TokenSchema>

export const UserSchema = v.object({
  date_joined: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
  first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
  groups: v.optional(
    v.pipe(
      v.array(NestedGroupSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_active: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      ),
    ),
  ),
  is_staff: v.optional(
    v.pipe(v.boolean(), v.description('Designates whether the user can log into this admin site.')),
  ),
  last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
  password: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  username: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  ),
})

export type User = v.InferOutput<typeof UserSchema>

export const VLANSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(NestedVLANGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  l2vpn_termination: v.optional(NestedL2VPNTerminationSchema),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
})

export type VLAN = v.InferOutput<typeof VLANSchema>

export const VLANGroupSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  max_vid: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
      v.description('Highest permissible ID of a child VLAN'),
    ),
  ),
  min_vid: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
      v.description('Lowest permissible ID of a child VLAN'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  scope: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  scope_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  scope_type: v.optional(v.nullable(v.string())),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type VLANGroup = v.InferOutput<typeof VLANGroupSchema>

export const VMInterfaceSchema = v.object({
  bridge: v.optional(NestedVMInterfaceSchema),
  count_fhrp_groups: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  count_ipaddresses: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  l2vpn_termination: v.optional(NestedL2VPNTerminationSchema),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  mac_address: v.optional(v.nullable(v.string())),
  mode: v.optional(
    v.object({
      label: v.picklist(['Access', 'Tagged', 'Tagged (All)']),
      value: v.picklist(['access', 'tagged', 'tagged-all']),
    }),
  ),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  parent: v.optional(NestedVMInterfaceSchema),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(NestedVLANSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  untagged_vlan: v.optional(NestedVLANSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtual_machine: NestedVirtualMachineSchema,
  vrf: v.optional(NestedVRFSchema),
})

export type VMInterface = v.InferOutput<typeof VMInterfaceSchema>

export const VRFSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enforce_unique: v.optional(
    v.pipe(v.boolean(), v.description('Prevent duplicate prefixes/IP addresses within this VRF')),
  ),
  export_targets: v.optional(
    v.pipe(
      v.array(NestedRouteTargetSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  import_targets: v.optional(
    v.pipe(
      v.array(NestedRouteTargetSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rd: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
      v.description('Unique route distinguisher (as defined in RFC 4364)'),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type VRF = v.InferOutput<typeof VRFSchema>

export const VirtualChassisSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  master: v.optional(NestedDeviceSchema),
  member_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type VirtualChassis = v.InferOutput<typeof VirtualChassisSchema>

export const VirtualDeviceContextSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  identifier: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Numeric identifier unique to the parent device'),
    ),
  ),
  interface_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  primary_ip: v.optional(NestedIPAddressSchema),
  primary_ip4: v.optional(NestedIPAddressSchema),
  primary_ip6: v.optional(NestedIPAddressSchema),
  status: v.picklist(['active', 'planned', 'offline']),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type VirtualDeviceContext = v.InferOutput<typeof VirtualDeviceContextSchema>

export const VirtualMachineWithConfigContextSchema = v.object({
  cluster: v.optional(NestedClusterSchema),
  comments: v.optional(v.string()),
  config_context: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.optional(NestedDeviceSchema),
  disk: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.object({}))),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vcpus: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0.01)))),
})

export type VirtualMachineWithConfigContext = v.InferOutput<
  typeof VirtualMachineWithConfigContextSchema
>

export const WebhookSchema = v.object({
  additional_headers: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
      ),
    ),
  ),
  body_template: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
      ),
    ),
  ),
  ca_file_path: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      v.description(
        'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
      ),
    ),
  ),
  conditions: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description('A set of conditions which determine whether the webhook will be generated.'),
    ),
  ),
  content_types: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enabled: v.optional(v.boolean()),
  http_content_type: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description(
        'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
      ),
    ),
  ),
  http_method: v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
  payload_url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    v.description(
      'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
    ),
  ),
  secret: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
      ),
    ),
  ),
  ssl_verification: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Enable SSL certificate verification. Disable with caution!'),
    ),
  ),
  type_create: v.optional(
    v.pipe(v.boolean(), v.description('Call this webhook when a matching object is created.')),
  ),
  type_delete: v.optional(
    v.pipe(v.boolean(), v.description('Call this webhook when a matching object is deleted.')),
  ),
  type_update: v.optional(
    v.pipe(v.boolean(), v.description('Call this webhook when a matching object is updated.')),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WirelessLANSchema = v.object({
  auth_cipher: v.optional(
    v.object({
      label: v.picklist(['Auto', 'TKIP', 'AES']),
      value: v.picklist(['auto', 'tkip', 'aes']),
    }),
  ),
  auth_psk: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  auth_type: v.optional(
    v.object({
      label: v.picklist(['Open', 'WEP', 'WPA Personal (PSK)', 'WPA Enterprise']),
      value: v.picklist(['open', 'wep', 'wpa-personal', 'wpa-enterprise']),
    }),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(NestedWirelessLANGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  ssid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  status: v.optional(
    v.object({
      label: v.picklist(['Active', 'Reserved', 'Disabled', 'Deprecated']),
      value: v.picklist(['active', 'reserved', 'disabled', 'deprecated']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan: v.optional(NestedVLANSchema),
})

export type WirelessLAN = v.InferOutput<typeof WirelessLANSchema>

export const WirelessLANGroupSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(NestedWirelessLANGroupSchema),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  wirelesslan_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type WirelessLANGroup = v.InferOutput<typeof WirelessLANGroupSchema>

export const WirelessLinkSchema = v.object({
  auth_cipher: v.optional(
    v.object({
      label: v.picklist(['Auto', 'TKIP', 'AES']),
      value: v.picklist(['auto', 'tkip', 'aes']),
    }),
  ),
  auth_psk: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  auth_type: v.optional(
    v.object({
      label: v.picklist(['Open', 'WEP', 'WPA Personal (PSK)', 'WPA Enterprise']),
      value: v.picklist(['open', 'wep', 'wpa-personal', 'wpa-enterprise']),
    }),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  interface_a: NestedInterfaceSchema,
  interface_b: NestedInterfaceSchema,
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  ssid: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
  status: v.optional(
    v.object({
      label: v.picklist(['Connected', 'Planned', 'Decommissioning']),
      value: v.picklist(['connected', 'planned', 'decommissioning']),
    }),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(NestedTenantSchema),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WirelessLink = v.InferOutput<typeof WirelessLinkSchema>

export const WritableASNSchema = v.object({
  asn: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
    v.description('32-bit autonomous system number'),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  provider_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  rir: v.pipe(v.number(), v.integer()),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableASN = v.InferOutput<typeof WritableASNSchema>

export const WritableAggregateSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prefix: v.string(),
  rir: v.pipe(v.number(), v.integer()),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
  a_terminations: v.optional(v.array(GenericObjectSchema)),
  b_terminations: v.optional(v.array(GenericObjectSchema)),
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  length: v.optional(v.nullable(v.number())),
  length_unit: v.optional(v.picklist(['km', 'm', 'cm', 'mi', 'ft', 'in'])),
  status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.optional(
    v.picklist([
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
    ]),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableCable = v.InferOutput<typeof WritableCableSchema>

export const WritableCircuitSchema = v.object({
  cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  comments: v.optional(v.string()),
  commit_rate: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  termination_a: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  termination_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  termination_z: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  type: v.pipe(v.number(), v.integer()),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableCircuit = v.InferOutput<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  circuit: v.pipe(v.number(), v.integer()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  port_speed: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  pp_info: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  provider_network: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  tags: v.optional(v.array(NestedTagSchema)),
  term_side: v.picklist(['A', 'Z']),
  upstream_speed: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('Upstream speed, if different from port speed'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
})

export type WritableCircuitTermination = v.InferOutput<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.optional(v.picklist(['planned', 'staging', 'active', 'decommissioning', 'offline'])),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.pipe(v.number(), v.integer()),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
  cluster_types: v.optional(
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
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  data: v.object({}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_types: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_active: v.optional(v.boolean()),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  locations: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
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
  site_groups: v.optional(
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
      v.array(v.pipe(v.string(), v.regex(/^[-\w]+$/))),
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
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type WritableConfigContext = v.InferOutput<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  speed: v.optional(
    v.pipe(
      v.nullable(
        v.union([
          v.literal(1200),
          v.literal(2400),
          v.literal(4800),
          v.literal(9600),
          v.literal(19200),
          v.literal(38400),
          v.literal(57600),
          v.literal(115200),
        ]),
      ),
      v.description('Port speed in bits per second'),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.optional(
    v.pipe(
      v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'mini-din-8',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'other',
      ]),
      v.description('Physical port type'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableConsolePort = v.InferOutput<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  type: v.optional(
    v.picklist([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'mini-din-8',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'other',
    ]),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableConsolePortTemplate = v.InferOutput<typeof WritableConsolePortTemplateSchema>

export const WritableConsoleServerPortSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  speed: v.optional(
    v.pipe(
      v.nullable(
        v.union([
          v.literal(1200),
          v.literal(2400),
          v.literal(4800),
          v.literal(9600),
          v.literal(19200),
          v.literal(38400),
          v.literal(57600),
          v.literal(115200),
        ]),
      ),
      v.description('Port speed in bits per second'),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.optional(
    v.pipe(
      v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'mini-din-8',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'other',
      ]),
      v.description('Physical port type'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableConsoleServerPort = v.InferOutput<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  type: v.optional(
    v.picklist([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'mini-din-8',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'other',
    ]),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableConsoleServerPortTemplate = v.InferOutput<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableContactSchema = v.object({
  address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  phone: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  tags: v.optional(v.array(NestedTagSchema)),
  title: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableContact = v.InferOutput<typeof WritableContactSchema>

export const WritableContactAssignmentSchema = v.object({
  contact: v.pipe(v.number(), v.integer()),
  content_type: v.string(),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
  priority: v.optional(v.picklist(['primary', 'secondary', 'tertiary', 'inactive'])),
  role: v.pipe(v.number(), v.integer()),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableContactAssignment = v.InferOutput<typeof WritableContactAssignmentSchema>

export const WritableContactGroupSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  contact_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableContactGroup = v.InferOutput<typeof WritableContactGroupSchema>

export const WritableCreateAvailableVLANSchema = v.object({
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.optional(v.picklist(['active', 'reserved', 'deprecated'])),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableCreateAvailableVLAN = v.InferOutput<typeof WritableCreateAvailableVLANSchema>

export const WritableCustomFieldSchema = v.object({
  choices: v.optional(
    v.pipe(
      v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)))),
      v.description('Comma-separated list of available choices (for selection fields)'),
    ),
  ),
  content_types: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  data_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  default: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description(
        'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
      ),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  filter_logic: v.optional(
    v.pipe(
      v.picklist(['disabled', 'loose', 'exact']),
      v.description(
        'Loose matches any instance of a given string; exact matches the entire field.',
      ),
    ),
  ),
  group_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Custom fields within the same group will be displayed together'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        "Name of the field as displayed to users (if not provided, the field's name will be used)",
      ),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('Internal field name'),
  ),
  object_type: v.optional(v.string()),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If true, this field is required when creating new objects or editing an existing object.',
      ),
    ),
  ),
  search_weight: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      v.description(
        'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
      ),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'text',
        'longtext',
        'integer',
        'decimal',
        'boolean',
        'date',
        'url',
        'json',
        'select',
        'multiselect',
        'object',
        'multiobject',
      ]),
      v.description('The type of data this custom field holds'),
    ),
  ),
  ui_visibility: v.optional(
    v.pipe(
      v.picklist(['read-write', 'read-only', 'hidden']),
      v.description('Specifies the visibility of custom field in the UI'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  validation_maximum: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Maximum allowed value (for numeric fields)'),
    ),
  ),
  validation_minimum: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Minimum allowed value (for numeric fields)'),
    ),
  ),
  validation_regex: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(500)),
      v.description(
        'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
      ),
    ),
  ),
  weight: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      v.description('Fields with higher weights appear lower in a form.'),
    ),
  ),
})

export type WritableCustomField = v.InferOutput<typeof WritableCustomFieldSchema>

export const WritableDeviceBaySchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableDeviceBay = v.InferOutput<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableDeviceBayTemplate = v.InferOutput<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceTypeSchema = v.object({
  airflow: v.optional(
    v.picklist([
      'front-to-rear',
      'rear-to-front',
      'left-to-right',
      'right-to-left',
      'side-to-rear',
      'passive',
      'mixed',
    ]),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  front_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_full_depth: v.optional(
    v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: v.pipe(v.number(), v.integer()),
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  part_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Discrete part number (optional)'),
    ),
  ),
  rear_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  subdevice_role: v.optional(
    v.pipe(
      v.picklist(['parent', 'child']),
      v.description(
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
      ),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  u_height: v.optional(v.pipe(v.number(), v.minValue(0)), 1),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.nullable(v.number())),
  weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
})

export type WritableDeviceType = v.InferOutput<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = v.object({
  airflow: v.optional(
    v.picklist([
      'front-to-rear',
      'rear-to-front',
      'left-to-right',
      'right-to-left',
      'side-to-rear',
      'passive',
      'mixed',
    ]),
  ),
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this device'),
    ),
  ),
  cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  comments: v.optional(v.string()),
  config_context: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_role: v.pipe(v.number(), v.integer()),
  device_type: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  face: v.optional(v.picklist(['front', 'rear'])),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.object({}))),
  location: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  parent_device: v.optional(NestedDeviceSchema),
  platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0.5)))),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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

export const WritableFHRPGroupAssignmentSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  interface: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  interface_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
  interface_type: v.string(),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  priority: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableFHRPGroupAssignment = v.InferOutput<typeof WritableFHRPGroupAssignmentSchema>

export const WritableFrontPortSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  rear_port: v.pipe(v.number(), v.integer()),
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.picklist([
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
  ]),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableFrontPort = v.InferOutput<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = v.object({
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  rear_port: v.pipe(v.number(), v.integer()),
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
  type: v.picklist([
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
  ]),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableFrontPortTemplate = v.InferOutput<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = v.object({
  address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  assigned_object_id: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
  ),
  assigned_object_type: v.optional(v.nullable(v.string())),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  dns_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/),
        v.maxCodePoints(255),
      ),
      v.description('Hostname or FQDN (not case-sensitive)'),
    ),
  ),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
  nat_outside: v.optional(v.pipe(v.array(NestedIPAddressSchema), v.metadata({ readOnly: true }))),
  role: v.optional(
    v.pipe(
      v.picklist(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
      v.description('The functional role of this IP'),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'reserved', 'deprecated', 'dhcp', 'slaac']),
      v.description('The operational status of this IP'),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableIPAddress = v.InferOutput<typeof WritableIPAddressSchema>

export const WritableIPRangeSchema = v.object({
  children: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  end_address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  role: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The primary function of this range'),
    ),
  ),
  size: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  start_address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'reserved', 'deprecated']),
      v.description('Operational status of this range'),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableIPRange = v.InferOutput<typeof WritableIPRangeSchema>

export const WritableInterfaceSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  bridge: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  count_fhrp_groups: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  count_ipaddresses: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  duplex: v.optional(v.nullable(v.picklist(['half', 'full', 'auto']))),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  l2vpn_termination: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  lag: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mac_address: v.optional(v.nullable(v.string())),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  mgmt_only: v.optional(
    v.pipe(v.boolean(), v.description('This interface is used only for out-of-band management')),
  ),
  mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
  module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  poe_mode: v.optional(v.picklist(['pd', 'pse'])),
  poe_type: v.optional(
    v.picklist([
      'type1-ieee802.3af',
      'type2-ieee802.3at',
      'type2-ieee802.3az',
      'type3-ieee802.3bt',
      'type4-ieee802.3bt',
      'passive-24v-2pair',
      'passive-24v-4pair',
      'passive-48v-2pair',
      'passive-48v-4pair',
    ]),
  ),
  rf_channel: v.optional(
    v.picklist([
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
    ]),
  ),
  rf_channel_frequency: v.optional(v.nullable(v.number())),
  rf_channel_width: v.optional(v.nullable(v.number())),
  rf_role: v.optional(v.picklist(['ap', 'station'])),
  speed: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tx_power: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127)))),
  type: v.picklist([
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
  ]),
  untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vdcs: v.pipe(
    v.array(v.pipe(v.number(), v.integer())),
    v.check((input) => new Set(input).size === input.length),
  ),
  vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  wireless_lans: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  wireless_link: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  wwn: v.optional(v.pipe(v.nullable(v.string()), v.description('64-bit World Wide Name'))),
})

export type WritableInterface = v.InferOutput<typeof WritableInterfaceSchema>

export const WritableInterfaceTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  mgmt_only: v.optional(v.boolean()),
  module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  poe_mode: v.optional(v.picklist(['pd', 'pse'])),
  poe_type: v.optional(
    v.picklist([
      'type1-ieee802.3af',
      'type2-ieee802.3at',
      'type2-ieee802.3az',
      'type3-ieee802.3bt',
      'type4-ieee802.3bt',
      'passive-24v-2pair',
      'passive-24v-4pair',
      'passive-48v-2pair',
      'passive-48v-4pair',
    ]),
  ),
  type: v.picklist([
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
  ]),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableInterfaceTemplate = v.InferOutput<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this item'),
    ),
  ),
  component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  component_id: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
  ),
  component_type: v.optional(v.nullable(v.string())),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  discovered: v.optional(
    v.pipe(v.boolean(), v.description('This item was automatically discovered')),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  part_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Manufacturer-assigned part identifier'),
    ),
  ),
  role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableInventoryItem = v.InferOutput<typeof WritableInventoryItemSchema>

export const WritableInventoryItemTemplateSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  component_id: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
  ),
  component_type: v.optional(v.nullable(v.string())),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  part_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Manufacturer-assigned part identifier'),
    ),
  ),
  role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableInventoryItemTemplate = v.InferOutput<
  typeof WritableInventoryItemTemplateSchema
>

export const WritableJournalEntrySchema = v.object({
  assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  assigned_object_id: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(0),
    v.maxValue(9223372036854776000),
  ),
  assigned_object_type: v.string(),
  comments: v.pipe(v.string(), v.minCodePoints(1)),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  custom_fields: v.optional(v.object({}), {}),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  kind: v.optional(v.picklist(['info', 'success', 'warning', 'danger'])),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableJournalEntry = v.InferOutput<typeof WritableJournalEntrySchema>

export const WritableL2VPNSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  export_targets: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  identifier: v.optional(
    v.nullable(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9223372036854776000),
        v.maxValue(9223372036854776000),
      ),
    ),
  ),
  import_targets: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.picklist([
    'vpws',
    'vpls',
    'vxlan',
    'vxlan-evpn',
    'mpls-evpn',
    'pbb-evpn',
    'epl',
    'evpl',
    'ep-lan',
    'evp-lan',
    'ep-tree',
    'evp-tree',
  ]),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableL2VPN = v.InferOutput<typeof WritableL2VPNSchema>

export const WritableL2VPNTerminationSchema = v.object({
  assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  assigned_object_id: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(0),
    v.maxValue(9223372036854776000),
  ),
  assigned_object_type: v.string(),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  l2vpn: v.pipe(v.number(), v.integer()),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableL2VPNTermination = v.InferOutput<typeof WritableL2VPNTerminationSchema>

export const WritableLocationSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site: v.pipe(v.number(), v.integer()),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  status: v.optional(v.picklist(['planned', 'staging', 'active', 'decommissioning', 'retired'])),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableLocation = v.InferOutput<typeof WritableLocationSchema>

export const WritableModuleSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this device'),
    ),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_bay: v.pipe(v.number(), v.integer()),
  module_type: v.pipe(v.number(), v.integer()),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  status: v.optional(
    v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableModule = v.InferOutput<typeof WritableModuleSchema>

export const WritableModuleBaySchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  installed_module: v.pipe(v.number(), v.integer()),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  position: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(30)),
      v.description('Identifier to reference when renaming installed components'),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableModuleBay = v.InferOutput<typeof WritableModuleBaySchema>

export const WritableModuleBayTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  position: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(30)),
      v.description('Identifier to reference when renaming installed components'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableModuleBayTemplate = v.InferOutput<typeof WritableModuleBayTemplateSchema>

export const WritableModuleTypeSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: v.pipe(v.number(), v.integer()),
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  part_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Discrete part number (optional)'),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.nullable(v.number())),
  weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
})

export type WritableModuleType = v.InferOutput<typeof WritableModuleTypeSchema>

export const WritableObjectPermissionSchema = v.object({
  actions: v.pipe(
    v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30))),
    v.description('The list of actions granted by this permission'),
  ),
  constraints: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description('Queryset filter matching the applicable objects of the selected type(s)'),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enabled: v.optional(v.boolean()),
  groups: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  object_types: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  users: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
})

export type WritableObjectPermission = v.InferOutput<typeof WritableObjectPermissionSchema>

export const WritablePlatformSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Optionally limit this platform to devices of a certain manufacturer'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  napalm_args: v.optional(
    v.pipe(
      v.nullable(v.object({})),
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
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type WritablePlatform = v.InferOutput<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  max_utilization: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum permissible draw (percentage)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  phase: v.optional(v.picklist(['single-phase', 'three-phase'])),
  power_panel: v.pipe(v.number(), v.integer()),
  rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.optional(v.picklist(['offline', 'active', 'planned', 'failed'])),
  supply: v.optional(v.picklist(['ac', 'dc'])),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.optional(v.picklist(['primary', 'redundant'])),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
})

export type WritablePowerFeed = v.InferOutput<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  feed_leg: v.optional(
    v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Physical port type'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritablePowerOutlet = v.InferOutput<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  feed_leg: v.optional(
    v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.optional(
    v.picklist([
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
    ]),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritablePowerOutletTemplate = v.InferOutput<typeof WritablePowerOutletTemplateSchema>

export const WritablePowerPanelSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  location: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  site: v.pipe(v.number(), v.integer()),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritablePowerPanel = v.InferOutput<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  connected_endpoints: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoints_reachable: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Physical port type'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritablePowerPort = v.InferOutput<typeof WritablePowerPortSchema>

export const WritablePowerPortTemplateSchema = v.object({
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  type: v.optional(
    v.picklist([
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
    ]),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritablePowerPortTemplate = v.InferOutput<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  children: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_pool: v.optional(
    v.pipe(v.boolean(), v.description('All IP addresses within this prefix are considered usable')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  mark_utilized: v.optional(v.pipe(v.boolean(), v.description('Treat as 100% utilized'))),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritablePrefix = v.InferOutput<typeof WritablePrefixSchema>

export const WritableProviderSchema = v.object({
  account: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
  asns: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableProvider = v.InferOutput<typeof WritableProviderSchema>

export const WritableProviderNetworkSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  provider: v.pipe(v.number(), v.integer()),
  service_id: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableProviderNetwork = v.InferOutput<typeof WritableProviderNetworkSchema>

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
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  desc_units: v.optional(v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom'))),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  facility_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  location: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  max_weight: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('Maximum load capacity for the rack'),
    ),
  ),
  mounting_depth: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description(
        'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.optional(
    v.picklist([
      '2-post-frame',
      '4-post-frame',
      '4-post-cabinet',
      'wall-frame',
      'wall-frame-vertical',
      'wall-cabinet',
      'wall-cabinet-vertical',
    ]),
  ),
  u_height: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Height in rack units'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.nullable(v.number())),
  weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
  width: v.optional(
    v.pipe(
      v.union([v.literal(10), v.literal(19), v.literal(21), v.literal(23)]),
      v.description('Rail-to-rail width'),
    ),
  ),
})

export type WritableRack = v.InferOutput<typeof WritableRackSchema>

export const WritableRackReservationSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  rack: v.pipe(v.number(), v.integer()),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  user: v.pipe(v.number(), v.integer()),
})

export type WritableRackReservation = v.InferOutput<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = v.object({
  _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  cable: v.optional(NestedCableSchema),
  cable_end: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('\nReturn the appropriate serializer for the link termination model.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mark_connected: v.optional(
    v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
  ),
  module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
  tags: v.optional(v.array(NestedTagSchema)),
  type: v.picklist([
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
  ]),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableRearPort = v.InferOutput<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = v.object({
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    ),
  ),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
  type: v.picklist([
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
  ]),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableRearPortTemplate = v.InferOutput<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableRegion = v.InferOutput<typeof WritableRegionSchema>

export const WritableRouteTargetSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(21)),
    v.description('Route target value (formatted in accordance with RFC 4360)'),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableRouteTarget = v.InferOutput<typeof WritableRouteTargetSchema>

export const WritableServiceSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddresses: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  ports: v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
  protocol: v.picklist(['tcp', 'udp', 'sctp']),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableService = v.InferOutput<typeof WritableServiceSchema>

export const WritableServiceTemplateSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  ports: v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
  protocol: v.picklist(['tcp', 'udp', 'sctp']),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableServiceTemplate = v.InferOutput<typeof WritableServiceTemplateSchema>

export const WritableSiteSchema = v.object({
  asns: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  facility: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Local facility ID or description'),
    ),
  ),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  latitude: v.optional(v.pipe(v.nullable(v.number()), v.description('GPS coordinate (latitude)'))),
  longitude: v.optional(
    v.pipe(v.nullable(v.number()), v.description('GPS coordinate (longitude)')),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  region: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  shipping_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  status: v.optional(v.picklist(['planned', 'staging', 'active', 'decommissioning', 'retired'])),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  time_zone: v.optional(v.nullable(v.string())),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type WritableSite = v.InferOutput<typeof WritableSiteSchema>

export const WritableSiteGroupSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableSiteGroup = v.InferOutput<typeof WritableSiteGroupSchema>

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
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  vrf_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type WritableTenant = v.InferOutput<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableTenantGroup = v.InferOutput<typeof WritableTenantGroupSchema>

export const WritableTokenSchema = v.object({
  allowed_ips: v.optional(v.array(IPNetworkSchema), []),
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
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  expires: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  key: v.optional(v.pipe(v.string(), v.codePoints(40))),
  last_used: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  user: v.pipe(v.number(), v.integer()),
  write_enabled: v.optional(
    v.pipe(v.boolean(), v.description('Permit create/update/delete operations using this key')),
  ),
})

export type WritableToken = v.InferOutput<typeof WritableTokenSchema>

export const WritableUserSchema = v.object({
  date_joined: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
  first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
  groups: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
      ),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_active: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      ),
    ),
  ),
  is_staff: v.optional(
    v.pipe(v.boolean(), v.description('Designates whether the user can log into this admin site.')),
  ),
  last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
  password: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  username: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  ),
})

export type WritableUser = v.InferOutput<typeof WritableUserSchema>

export const WritableVLANSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  l2vpn_termination: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
})

export type WritableVLAN = v.InferOutput<typeof WritableVLANSchema>

export const WritableVMInterfaceSchema = v.object({
  bridge: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  count_fhrp_groups: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  count_ipaddresses: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  l2vpn_termination: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  mac_address: v.optional(v.nullable(v.string())),
  mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtual_machine: v.pipe(v.number(), v.integer()),
  vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableVMInterface = v.InferOutput<typeof WritableVMInterfaceSchema>

export const WritableVRFSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enforce_unique: v.optional(
    v.pipe(v.boolean(), v.description('Prevent duplicate prefixes/IP addresses within this VRF')),
  ),
  export_targets: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  import_targets: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rd: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
      v.description('Unique route distinguisher (as defined in RFC 4364)'),
    ),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableVRF = v.InferOutput<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  master: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  member_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableVirtualChassis = v.InferOutput<typeof WritableVirtualChassisSchema>

export const WritableVirtualDeviceContextSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  identifier: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Numeric identifier unique to the parent device'),
    ),
  ),
  interface_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.picklist(['active', 'planned', 'offline']),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableVirtualDeviceContext = v.InferOutput<typeof WritableVirtualDeviceContextSchema>

export const WritableVirtualMachineWithConfigContextSchema = v.object({
  cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  comments: v.optional(v.string()),
  config_context: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  disk: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.object({}))),
  memory: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.optional(
    v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
  ),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vcpus: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0.01)))),
})

export type WritableVirtualMachineWithConfigContext = v.InferOutput<
  typeof WritableVirtualMachineWithConfigContextSchema
>

export const WritableWirelessLANSchema = v.object({
  auth_cipher: v.optional(v.picklist(['auto', 'tkip', 'aes'])),
  auth_psk: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  auth_type: v.optional(v.picklist(['open', 'wep', 'wpa-personal', 'wpa-enterprise'])),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  ssid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  status: v.optional(v.picklist(['active', 'reserved', 'disabled', 'deprecated'])),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableWirelessLAN = v.InferOutput<typeof WritableWirelessLANSchema>

export const WritableWirelessLANGroupSchema = v.object({
  _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tags: v.optional(v.array(NestedTagSchema)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  wirelesslan_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type WritableWirelessLANGroup = v.InferOutput<typeof WritableWirelessLANGroupSchema>

export const WritableWirelessLinkSchema = v.object({
  auth_cipher: v.optional(v.picklist(['auto', 'tkip', 'aes'])),
  auth_psk: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  auth_type: v.optional(v.picklist(['open', 'wep', 'wpa-personal', 'wpa-enterprise'])),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  interface_a: v.pipe(v.number(), v.integer()),
  interface_b: v.pipe(v.number(), v.integer()),
  last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  ssid: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
  status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
  tags: v.optional(v.array(NestedTagSchema)),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type WritableWirelessLink = v.InferOutput<typeof WritableWirelessLinkSchema>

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
  query: v.partial(
    v.object({
      id: v.string(),
      term_side: v.string(),
      port_speed: v.string(),
      upstream_speed: v.string(),
      xconnect_id: v.string(),
      description: v.string(),
      cable_end: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      cabled: v.string(),
      occupied: v.string(),
      circuit_id: v.string(),
      site_id: v.string(),
      site: v.string(),
      provider_network_id: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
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
      xconnect_id__empty: v.string(),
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
      cable_end__n: v.string(),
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
      circuit_id__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      provider_network_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CircuitTerminationSchema),
  }),
})

export const putCircuitsCircuitTerminationsIndexHandler = defineHandler({
  json: WritableCircuitTerminationSchema,
  response: CircuitTerminationSchema,
})

export const postCircuitsCircuitTerminationsIndexHandler = defineHandler({
  json: WritableCircuitTerminationSchema,
  response: CircuitTerminationSchema,
})

export const deleteCircuitsCircuitTerminationsIndexHandler = defineHandler({})

export const patchCircuitsCircuitTerminationsIndexHandler = defineHandler({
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

export const getCircuitsCircuitTerminationsIdPathsIndexHandler = defineHandler({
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

export const getCircuitsCircuitTypesIndexHandler = defineHandler({
  query: v.partial(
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CircuitTypeSchema),
  }),
})

export const putCircuitsCircuitTypesIndexHandler = defineHandler({
  json: CircuitTypeSchema,
  response: CircuitTypeSchema,
})

export const postCircuitsCircuitTypesIndexHandler = defineHandler({
  json: CircuitTypeSchema,
  response: CircuitTypeSchema,
})

export const deleteCircuitsCircuitTypesIndexHandler = defineHandler({})

export const patchCircuitsCircuitTypesIndexHandler = defineHandler({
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
      description: v.string(),
      install_date: v.string(),
      termination_date: v.string(),
      commit_rate: v.string(),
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
      provider_id: v.string(),
      provider: v.string(),
      provider_network_id: v.string(),
      type_id: v.string(),
      type: v.string(),
      status: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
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
      cid__empty: v.string(),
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
      install_date__n: v.string(),
      install_date__lte: v.string(),
      install_date__lt: v.string(),
      install_date__gte: v.string(),
      install_date__gt: v.string(),
      termination_date__n: v.string(),
      termination_date__lte: v.string(),
      termination_date__lt: v.string(),
      termination_date__gte: v.string(),
      termination_date__gt: v.string(),
      commit_rate__n: v.string(),
      commit_rate__lte: v.string(),
      commit_rate__lt: v.string(),
      commit_rate__gte: v.string(),
      commit_rate__gt: v.string(),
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
      provider_id__n: v.string(),
      provider__n: v.string(),
      provider_network_id__n: v.string(),
      type_id__n: v.string(),
      type__n: v.string(),
      status__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CircuitSchema),
  }),
})

export const putCircuitsCircuitsIndexHandler = defineHandler({
  json: WritableCircuitSchema,
  response: CircuitSchema,
})

export const postCircuitsCircuitsIndexHandler = defineHandler({
  json: WritableCircuitSchema,
  response: CircuitSchema,
})

export const deleteCircuitsCircuitsIndexHandler = defineHandler({})

export const patchCircuitsCircuitsIndexHandler = defineHandler({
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

export const getCircuitsProviderNetworksIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      service_id: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      provider_id: v.string(),
      provider: v.string(),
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
      service_id__n: v.string(),
      service_id__ic: v.string(),
      service_id__nic: v.string(),
      service_id__iew: v.string(),
      service_id__niew: v.string(),
      service_id__isw: v.string(),
      service_id__nisw: v.string(),
      service_id__ie: v.string(),
      service_id__nie: v.string(),
      service_id__empty: v.string(),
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
      provider_id__n: v.string(),
      provider__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ProviderNetworkSchema),
  }),
})

export const putCircuitsProviderNetworksIndexHandler = defineHandler({
  json: WritableProviderNetworkSchema,
  response: ProviderNetworkSchema,
})

export const postCircuitsProviderNetworksIndexHandler = defineHandler({
  json: WritableProviderNetworkSchema,
  response: ProviderNetworkSchema,
})

export const deleteCircuitsProviderNetworksIndexHandler = defineHandler({})

export const patchCircuitsProviderNetworksIndexHandler = defineHandler({
  json: WritableProviderNetworkSchema,
  response: ProviderNetworkSchema,
})

export const getCircuitsProviderNetworksIdIndexHandler = defineHandler({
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
  response: ProviderNetworkSchema,
})

export const putCircuitsProviderNetworksIdIndexHandler = defineHandler({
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
  json: WritableProviderNetworkSchema,
  response: ProviderNetworkSchema,
})

export const deleteCircuitsProviderNetworksIdIndexHandler = defineHandler({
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

export const patchCircuitsProviderNetworksIdIndexHandler = defineHandler({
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
  json: WritableProviderNetworkSchema,
  response: ProviderNetworkSchema,
})

export const getCircuitsProvidersIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      account: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      contact: v.string(),
      contact_role: v.string(),
      contact_group: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      asn_id: v.string(),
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
      account__n: v.string(),
      account__ic: v.string(),
      account__nic: v.string(),
      account__iew: v.string(),
      account__niew: v.string(),
      account__isw: v.string(),
      account__nisw: v.string(),
      account__ie: v.string(),
      account__nie: v.string(),
      account__empty: v.string(),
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
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      asn_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ProviderSchema),
  }),
})

export const putCircuitsProvidersIndexHandler = defineHandler({
  json: WritableProviderSchema,
  response: ProviderSchema,
})

export const postCircuitsProvidersIndexHandler = defineHandler({
  json: WritableProviderSchema,
  response: ProviderSchema,
})

export const deleteCircuitsProvidersIndexHandler = defineHandler({})

export const patchCircuitsProvidersIndexHandler = defineHandler({
  json: WritableProviderSchema,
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
  json: WritableProviderSchema,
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
  json: WritableProviderSchema,
  response: ProviderSchema,
})

export const getDcimCableTerminationsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      cable: v.string(),
      cable_end: v.string(),
      termination_type: v.string(),
      termination_id: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      cable__n: v.string(),
      cable_end__n: v.string(),
      termination_type__n: v.string(),
      termination_id__n: v.string(),
      termination_id__lte: v.string(),
      termination_id__lt: v.string(),
      termination_id__gte: v.string(),
      termination_id__gt: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CableTerminationSchema),
  }),
})

export const putDcimCableTerminationsIndexHandler = defineHandler({
  json: CableTerminationSchema,
  response: CableTerminationSchema,
})

export const postDcimCableTerminationsIndexHandler = defineHandler({
  json: CableTerminationSchema,
  response: CableTerminationSchema,
})

export const deleteDcimCableTerminationsIndexHandler = defineHandler({})

export const patchDcimCableTerminationsIndexHandler = defineHandler({
  json: CableTerminationSchema,
  response: CableTerminationSchema,
})

export const getDcimCableTerminationsIdIndexHandler = defineHandler({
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
  response: CableTerminationSchema,
})

export const putDcimCableTerminationsIdIndexHandler = defineHandler({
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
  json: CableTerminationSchema,
  response: CableTerminationSchema,
})

export const deleteDcimCableTerminationsIdIndexHandler = defineHandler({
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

export const patchDcimCableTerminationsIdIndexHandler = defineHandler({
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
  json: CableTerminationSchema,
  response: CableTerminationSchema,
})

export const getDcimCablesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      label: v.string(),
      length: v.string(),
      length_unit: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      termination_a_type: v.string(),
      termination_a_id: v.string(),
      termination_b_type: v.string(),
      termination_b_id: v.string(),
      type: v.string(),
      status: v.string(),
      color: v.string(),
      device_id: v.string(),
      device: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      location_id: v.string(),
      location: v.string(),
      site_id: v.string(),
      site: v.string(),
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
      label__empty: v.string(),
      length__n: v.string(),
      length__lte: v.string(),
      length__lt: v.string(),
      length__gte: v.string(),
      length__gt: v.string(),
      length_unit__n: v.string(),
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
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
      termination_a_type__n: v.string(),
      termination_a_id__n: v.string(),
      termination_a_id__lte: v.string(),
      termination_a_id__lt: v.string(),
      termination_a_id__gte: v.string(),
      termination_a_id__gt: v.string(),
      termination_b_type__n: v.string(),
      termination_b_id__n: v.string(),
      termination_b_id__lte: v.string(),
      termination_b_id__lt: v.string(),
      termination_b_id__gte: v.string(),
      termination_b_id__gt: v.string(),
      type__n: v.string(),
      status__n: v.string(),
      color__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CableSchema),
  }),
})

export const putDcimCablesIndexHandler = defineHandler({
  json: WritableCableSchema,
  response: CableSchema,
})

export const postDcimCablesIndexHandler = defineHandler({
  json: WritableCableSchema,
  response: CableSchema,
})

export const deleteDcimCablesIndexHandler = defineHandler({})

export const patchDcimCablesIndexHandler = defineHandler({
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

export const getDcimConsolePortTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
      moduletype_id: v.string(),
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
      type__n: v.string(),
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
      devicetype_id__n: v.string(),
      moduletype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConsolePortTemplateSchema),
  }),
})

export const putDcimConsolePortTemplatesIndexHandler = defineHandler({
  json: WritableConsolePortTemplateSchema,
  response: ConsolePortTemplateSchema,
})

export const postDcimConsolePortTemplatesIndexHandler = defineHandler({
  json: WritableConsolePortTemplateSchema,
  response: ConsolePortTemplateSchema,
})

export const deleteDcimConsolePortTemplatesIndexHandler = defineHandler({})

export const patchDcimConsolePortTemplatesIndexHandler = defineHandler({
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
      label: v.string(),
      description: v.string(),
      cable_end: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis: v.string(),
      module_id: v.string(),
      created: v.string(),
      last_updated: v.string(),
      tag: v.string(),
      cabled: v.string(),
      occupied: v.string(),
      connected: v.string(),
      type: v.string(),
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
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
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
      cable_end__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      rack_id__n: v.string(),
      rack__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_chassis_id__n: v.string(),
      virtual_chassis__n: v.string(),
      module_id__n: v.string(),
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
      type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConsolePortSchema),
  }),
})

export const putDcimConsolePortsIndexHandler = defineHandler({
  json: WritableConsolePortSchema,
  response: ConsolePortSchema,
})

export const postDcimConsolePortsIndexHandler = defineHandler({
  json: WritableConsolePortSchema,
  response: ConsolePortSchema,
})

export const deleteDcimConsolePortsIndexHandler = defineHandler({})

export const patchDcimConsolePortsIndexHandler = defineHandler({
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
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
      moduletype_id: v.string(),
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
      type__n: v.string(),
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
      devicetype_id__n: v.string(),
      moduletype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConsoleServerPortTemplateSchema),
  }),
})

export const putDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  json: WritableConsoleServerPortTemplateSchema,
  response: ConsoleServerPortTemplateSchema,
})

export const postDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  json: WritableConsoleServerPortTemplateSchema,
  response: ConsoleServerPortTemplateSchema,
})

export const deleteDcimConsoleServerPortTemplatesIndexHandler = defineHandler({})

export const patchDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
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
      label: v.string(),
      description: v.string(),
      cable_end: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis: v.string(),
      module_id: v.string(),
      created: v.string(),
      last_updated: v.string(),
      tag: v.string(),
      cabled: v.string(),
      occupied: v.string(),
      connected: v.string(),
      type: v.string(),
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
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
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
      cable_end__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      rack_id__n: v.string(),
      rack__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_chassis_id__n: v.string(),
      virtual_chassis__n: v.string(),
      module_id__n: v.string(),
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
      type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConsoleServerPortSchema),
  }),
})

export const putDcimConsoleServerPortsIndexHandler = defineHandler({
  json: WritableConsoleServerPortSchema,
  response: ConsoleServerPortSchema,
})

export const postDcimConsoleServerPortsIndexHandler = defineHandler({
  json: WritableConsoleServerPortSchema,
  response: ConsoleServerPortSchema,
})

export const deleteDcimConsoleServerPortsIndexHandler = defineHandler({})

export const patchDcimConsoleServerPortsIndexHandler = defineHandler({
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
      created: v.string(),
      last_updated: v.string(),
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
      devicetype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceBayTemplateSchema),
  }),
})

export const putDcimDeviceBayTemplatesIndexHandler = defineHandler({
  json: WritableDeviceBayTemplateSchema,
  response: DeviceBayTemplateSchema,
})

export const postDcimDeviceBayTemplatesIndexHandler = defineHandler({
  json: WritableDeviceBayTemplateSchema,
  response: DeviceBayTemplateSchema,
})

export const deleteDcimDeviceBayTemplatesIndexHandler = defineHandler({})

export const patchDcimDeviceBayTemplatesIndexHandler = defineHandler({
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
      label: v.string(),
      description: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis: v.string(),
      created: v.string(),
      last_updated: v.string(),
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
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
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
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      rack_id__n: v.string(),
      rack__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_chassis_id__n: v.string(),
      virtual_chassis__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceBaySchema),
  }),
})

export const putDcimDeviceBaysIndexHandler = defineHandler({
  json: WritableDeviceBaySchema,
  response: DeviceBaySchema,
})

export const postDcimDeviceBaysIndexHandler = defineHandler({
  json: WritableDeviceBaySchema,
  response: DeviceBaySchema,
})

export const deleteDcimDeviceBaysIndexHandler = defineHandler({})

export const patchDcimDeviceBaysIndexHandler = defineHandler({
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
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
      color__empty: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceRoleSchema),
  }),
})

export const putDcimDeviceRolesIndexHandler = defineHandler({
  json: DeviceRoleSchema,
  response: DeviceRoleSchema,
})

export const postDcimDeviceRolesIndexHandler = defineHandler({
  json: DeviceRoleSchema,
  response: DeviceRoleSchema,
})

export const deleteDcimDeviceRolesIndexHandler = defineHandler({})

export const patchDcimDeviceRolesIndexHandler = defineHandler({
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
      airflow: v.string(),
      weight: v.string(),
      weight_unit: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      manufacturer_id: v.string(),
      manufacturer: v.string(),
      has_front_image: v.string(),
      has_rear_image: v.string(),
      console_ports: v.string(),
      console_server_ports: v.string(),
      power_ports: v.string(),
      power_outlets: v.string(),
      interfaces: v.string(),
      pass_through_ports: v.string(),
      module_bays: v.string(),
      device_bays: v.string(),
      inventory_items: v.string(),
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
      model__empty: v.string(),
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
      part_number__n: v.string(),
      part_number__ic: v.string(),
      part_number__nic: v.string(),
      part_number__iew: v.string(),
      part_number__niew: v.string(),
      part_number__isw: v.string(),
      part_number__nisw: v.string(),
      part_number__ie: v.string(),
      part_number__nie: v.string(),
      part_number__empty: v.string(),
      u_height__n: v.string(),
      u_height__lte: v.string(),
      u_height__lt: v.string(),
      u_height__gte: v.string(),
      u_height__gt: v.string(),
      subdevice_role__n: v.string(),
      airflow__n: v.string(),
      weight__n: v.string(),
      weight__lte: v.string(),
      weight__lt: v.string(),
      weight__gte: v.string(),
      weight__gt: v.string(),
      weight_unit__n: v.string(),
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
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceTypeSchema),
  }),
})

export const putDcimDeviceTypesIndexHandler = defineHandler({
  json: WritableDeviceTypeSchema,
  response: DeviceTypeSchema,
})

export const postDcimDeviceTypesIndexHandler = defineHandler({
  json: WritableDeviceTypeSchema,
  response: DeviceTypeSchema,
})

export const deleteDcimDeviceTypesIndexHandler = defineHandler({})

export const patchDcimDeviceTypesIndexHandler = defineHandler({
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
      asset_tag: v.string(),
      face: v.string(),
      position: v.string(),
      airflow: v.string(),
      vc_position: v.string(),
      vc_priority: v.string(),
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
      manufacturer_id: v.string(),
      manufacturer: v.string(),
      device_type: v.string(),
      device_type_id: v.string(),
      role_id: v.string(),
      role: v.string(),
      parent_device_id: v.string(),
      platform_id: v.string(),
      platform: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      rack_id: v.string(),
      cluster_id: v.string(),
      model: v.string(),
      name: v.string(),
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
      module_bays: v.string(),
      device_bays: v.string(),
      primary_ip4_id: v.string(),
      primary_ip6_id: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      asset_tag__n: v.string(),
      asset_tag__ic: v.string(),
      asset_tag__nic: v.string(),
      asset_tag__iew: v.string(),
      asset_tag__niew: v.string(),
      asset_tag__isw: v.string(),
      asset_tag__nisw: v.string(),
      asset_tag__ie: v.string(),
      asset_tag__nie: v.string(),
      asset_tag__empty: v.string(),
      face__n: v.string(),
      position__n: v.string(),
      position__lte: v.string(),
      position__lt: v.string(),
      position__gte: v.string(),
      position__gt: v.string(),
      airflow__n: v.string(),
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
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
      device_type__n: v.string(),
      device_type_id__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      parent_device_id__n: v.string(),
      platform_id__n: v.string(),
      platform__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      rack_id__n: v.string(),
      cluster_id__n: v.string(),
      model__n: v.string(),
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
      serial__n: v.string(),
      serial__ic: v.string(),
      serial__nic: v.string(),
      serial__iew: v.string(),
      serial__niew: v.string(),
      serial__isw: v.string(),
      serial__nisw: v.string(),
      serial__ie: v.string(),
      serial__nie: v.string(),
      serial__empty: v.string(),
      virtual_chassis_id__n: v.string(),
      primary_ip4_id__n: v.string(),
      primary_ip6_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(DeviceWithConfigContextSchema),
  }),
})

export const putDcimDevicesIndexHandler = defineHandler({
  json: WritableDeviceWithConfigContextSchema,
  response: DeviceWithConfigContextSchema,
})

export const postDcimDevicesIndexHandler = defineHandler({
  json: WritableDeviceWithConfigContextSchema,
  response: DeviceWithConfigContextSchema,
})

export const deleteDcimDevicesIndexHandler = defineHandler({})

export const patchDcimDevicesIndexHandler = defineHandler({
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
      color: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
      moduletype_id: v.string(),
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
      type__n: v.string(),
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
      color__empty: v.string(),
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
      devicetype_id__n: v.string(),
      moduletype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(FrontPortTemplateSchema),
  }),
})

export const putDcimFrontPortTemplatesIndexHandler = defineHandler({
  json: WritableFrontPortTemplateSchema,
  response: FrontPortTemplateSchema,
})

export const postDcimFrontPortTemplatesIndexHandler = defineHandler({
  json: WritableFrontPortTemplateSchema,
  response: FrontPortTemplateSchema,
})

export const deleteDcimFrontPortTemplatesIndexHandler = defineHandler({})

export const patchDcimFrontPortTemplatesIndexHandler = defineHandler({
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
      label: v.string(),
      type: v.string(),
      color: v.string(),
      description: v.string(),
      cable_end: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis: v.string(),
      module_id: v.string(),
      created: v.string(),
      last_updated: v.string(),
      tag: v.string(),
      cabled: v.string(),
      occupied: v.string(),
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
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
      type__n: v.string(),
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
      color__empty: v.string(),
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
      cable_end__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      rack_id__n: v.string(),
      rack__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_chassis_id__n: v.string(),
      virtual_chassis__n: v.string(),
      module_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(FrontPortSchema),
  }),
})

export const putDcimFrontPortsIndexHandler = defineHandler({
  json: WritableFrontPortSchema,
  response: FrontPortSchema,
})

export const postDcimFrontPortsIndexHandler = defineHandler({
  json: WritableFrontPortSchema,
  response: FrontPortSchema,
})

export const deleteDcimFrontPortsIndexHandler = defineHandler({})

export const patchDcimFrontPortsIndexHandler = defineHandler({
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

export const getDcimFrontPortsIdPathsIndexHandler = defineHandler({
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

export const getDcimInterfaceTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      mgmt_only: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
      moduletype_id: v.string(),
      poe_mode: v.string(),
      poe_type: v.string(),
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
      type__n: v.string(),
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
      devicetype_id__n: v.string(),
      moduletype_id__n: v.string(),
      poe_mode__n: v.string(),
      poe_type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(InterfaceTemplateSchema),
  }),
})

export const putDcimInterfaceTemplatesIndexHandler = defineHandler({
  json: WritableInterfaceTemplateSchema,
  response: InterfaceTemplateSchema,
})

export const postDcimInterfaceTemplatesIndexHandler = defineHandler({
  json: WritableInterfaceTemplateSchema,
  response: InterfaceTemplateSchema,
})

export const deleteDcimInterfaceTemplatesIndexHandler = defineHandler({})

export const patchDcimInterfaceTemplatesIndexHandler = defineHandler({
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
      label: v.string(),
      type: v.string(),
      enabled: v.string(),
      mtu: v.string(),
      mgmt_only: v.string(),
      poe_mode: v.string(),
      poe_type: v.string(),
      mode: v.string(),
      rf_role: v.string(),
      rf_channel: v.string(),
      rf_channel_frequency: v.string(),
      rf_channel_width: v.string(),
      tx_power: v.string(),
      description: v.string(),
      cable_end: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis: v.string(),
      module_id: v.string(),
      created: v.string(),
      last_updated: v.string(),
      tag: v.string(),
      cabled: v.string(),
      occupied: v.string(),
      connected: v.string(),
      kind: v.string(),
      parent_id: v.string(),
      bridge_id: v.string(),
      lag_id: v.string(),
      speed: v.string(),
      duplex: v.string(),
      mac_address: v.string(),
      wwn: v.string(),
      vlan_id: v.string(),
      vlan: v.string(),
      vrf_id: v.string(),
      vrf: v.string(),
      vdc_id: v.string(),
      vdc_identifier: v.string(),
      vdc: v.string(),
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
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
      type__n: v.string(),
      mtu__n: v.string(),
      mtu__lte: v.string(),
      mtu__lt: v.string(),
      mtu__gte: v.string(),
      mtu__gt: v.string(),
      poe_mode__n: v.string(),
      poe_type__n: v.string(),
      mode__n: v.string(),
      rf_role__n: v.string(),
      rf_channel__n: v.string(),
      rf_channel_frequency__n: v.string(),
      rf_channel_frequency__lte: v.string(),
      rf_channel_frequency__lt: v.string(),
      rf_channel_frequency__gte: v.string(),
      rf_channel_frequency__gt: v.string(),
      rf_channel_width__n: v.string(),
      rf_channel_width__lte: v.string(),
      rf_channel_width__lt: v.string(),
      rf_channel_width__gte: v.string(),
      rf_channel_width__gt: v.string(),
      tx_power__n: v.string(),
      tx_power__lte: v.string(),
      tx_power__lt: v.string(),
      tx_power__gte: v.string(),
      tx_power__gt: v.string(),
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
      cable_end__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      rack_id__n: v.string(),
      rack__n: v.string(),
      virtual_chassis_id__n: v.string(),
      virtual_chassis__n: v.string(),
      module_id__n: v.string(),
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
      parent_id__n: v.string(),
      bridge_id__n: v.string(),
      lag_id__n: v.string(),
      speed__n: v.string(),
      speed__lte: v.string(),
      speed__lt: v.string(),
      speed__gte: v.string(),
      speed__gt: v.string(),
      duplex__n: v.string(),
      mac_address__n: v.string(),
      mac_address__ic: v.string(),
      mac_address__nic: v.string(),
      mac_address__iew: v.string(),
      mac_address__niew: v.string(),
      mac_address__isw: v.string(),
      mac_address__nisw: v.string(),
      mac_address__ie: v.string(),
      mac_address__nie: v.string(),
      wwn__n: v.string(),
      wwn__ic: v.string(),
      wwn__nic: v.string(),
      wwn__iew: v.string(),
      wwn__niew: v.string(),
      wwn__isw: v.string(),
      wwn__nisw: v.string(),
      wwn__ie: v.string(),
      wwn__nie: v.string(),
      vrf_id__n: v.string(),
      vrf__n: v.string(),
      vdc_id__n: v.string(),
      vdc_identifier__n: v.string(),
      vdc__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(InterfaceSchema),
  }),
})

export const putDcimInterfacesIndexHandler = defineHandler({
  json: WritableInterfaceSchema,
  response: InterfaceSchema,
})

export const postDcimInterfacesIndexHandler = defineHandler({
  json: WritableInterfaceSchema,
  response: InterfaceSchema,
})

export const deleteDcimInterfacesIndexHandler = defineHandler({})

export const patchDcimInterfacesIndexHandler = defineHandler({
  json: WritableInterfaceSchema,
  response: InterfaceSchema,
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
  response: InterfaceSchema,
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
  json: WritableInterfaceSchema,
  response: InterfaceSchema,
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
  json: WritableInterfaceSchema,
  response: InterfaceSchema,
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
  response: InterfaceSchema,
})

export const getDcimInventoryItemRolesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      color: v.string(),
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
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
      color__empty: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(InventoryItemRoleSchema),
  }),
})

export const putDcimInventoryItemRolesIndexHandler = defineHandler({
  json: InventoryItemRoleSchema,
  response: InventoryItemRoleSchema,
})

export const postDcimInventoryItemRolesIndexHandler = defineHandler({
  json: InventoryItemRoleSchema,
  response: InventoryItemRoleSchema,
})

export const deleteDcimInventoryItemRolesIndexHandler = defineHandler({})

export const patchDcimInventoryItemRolesIndexHandler = defineHandler({
  json: InventoryItemRoleSchema,
  response: InventoryItemRoleSchema,
})

export const getDcimInventoryItemRolesIdIndexHandler = defineHandler({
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
  response: InventoryItemRoleSchema,
})

export const putDcimInventoryItemRolesIdIndexHandler = defineHandler({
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
  json: InventoryItemRoleSchema,
  response: InventoryItemRoleSchema,
})

export const deleteDcimInventoryItemRolesIdIndexHandler = defineHandler({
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

export const patchDcimInventoryItemRolesIdIndexHandler = defineHandler({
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
  json: InventoryItemRoleSchema,
  response: InventoryItemRoleSchema,
})

export const getDcimInventoryItemTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      label: v.string(),
      part_id: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
      parent_id: v.string(),
      manufacturer_id: v.string(),
      manufacturer: v.string(),
      role_id: v.string(),
      role: v.string(),
      component_type: v.string(),
      component_id: v.string(),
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
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
      part_id__n: v.string(),
      part_id__ic: v.string(),
      part_id__nic: v.string(),
      part_id__iew: v.string(),
      part_id__niew: v.string(),
      part_id__isw: v.string(),
      part_id__nisw: v.string(),
      part_id__ie: v.string(),
      part_id__nie: v.string(),
      part_id__empty: v.string(),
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
      devicetype_id__n: v.string(),
      parent_id__n: v.string(),
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      component_type__n: v.string(),
      component_id__n: v.string(),
      component_id__lte: v.string(),
      component_id__lt: v.string(),
      component_id__gte: v.string(),
      component_id__gt: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(InventoryItemTemplateSchema),
  }),
})

export const putDcimInventoryItemTemplatesIndexHandler = defineHandler({
  json: WritableInventoryItemTemplateSchema,
  response: InventoryItemTemplateSchema,
})

export const postDcimInventoryItemTemplatesIndexHandler = defineHandler({
  json: WritableInventoryItemTemplateSchema,
  response: InventoryItemTemplateSchema,
})

export const deleteDcimInventoryItemTemplatesIndexHandler = defineHandler({})

export const patchDcimInventoryItemTemplatesIndexHandler = defineHandler({
  json: WritableInventoryItemTemplateSchema,
  response: InventoryItemTemplateSchema,
})

export const getDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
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
  response: InventoryItemTemplateSchema,
})

export const putDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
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
  json: WritableInventoryItemTemplateSchema,
  response: InventoryItemTemplateSchema,
})

export const deleteDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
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

export const patchDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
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
  json: WritableInventoryItemTemplateSchema,
  response: InventoryItemTemplateSchema,
})

export const getDcimInventoryItemsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      label: v.string(),
      part_id: v.string(),
      asset_tag: v.string(),
      discovered: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis: v.string(),
      created: v.string(),
      last_updated: v.string(),
      tag: v.string(),
      parent_id: v.string(),
      manufacturer_id: v.string(),
      manufacturer: v.string(),
      role_id: v.string(),
      role: v.string(),
      component_type: v.string(),
      component_id: v.string(),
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
      name__empty: v.string(),
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
      part_id__n: v.string(),
      part_id__ic: v.string(),
      part_id__nic: v.string(),
      part_id__iew: v.string(),
      part_id__niew: v.string(),
      part_id__isw: v.string(),
      part_id__nisw: v.string(),
      part_id__ie: v.string(),
      part_id__nie: v.string(),
      part_id__empty: v.string(),
      asset_tag__n: v.string(),
      asset_tag__ic: v.string(),
      asset_tag__nic: v.string(),
      asset_tag__iew: v.string(),
      asset_tag__niew: v.string(),
      asset_tag__isw: v.string(),
      asset_tag__nisw: v.string(),
      asset_tag__ie: v.string(),
      asset_tag__nie: v.string(),
      asset_tag__empty: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      rack_id__n: v.string(),
      rack__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_chassis_id__n: v.string(),
      virtual_chassis__n: v.string(),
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
      parent_id__n: v.string(),
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      component_type__n: v.string(),
      component_id__n: v.string(),
      component_id__lte: v.string(),
      component_id__lt: v.string(),
      component_id__gte: v.string(),
      component_id__gt: v.string(),
      serial__n: v.string(),
      serial__ic: v.string(),
      serial__nic: v.string(),
      serial__iew: v.string(),
      serial__niew: v.string(),
      serial__isw: v.string(),
      serial__nisw: v.string(),
      serial__ie: v.string(),
      serial__nie: v.string(),
      serial__empty: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(InventoryItemSchema),
  }),
})

export const putDcimInventoryItemsIndexHandler = defineHandler({
  json: WritableInventoryItemSchema,
  response: InventoryItemSchema,
})

export const postDcimInventoryItemsIndexHandler = defineHandler({
  json: WritableInventoryItemSchema,
  response: InventoryItemSchema,
})

export const deleteDcimInventoryItemsIndexHandler = defineHandler({})

export const patchDcimInventoryItemsIndexHandler = defineHandler({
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

export const getDcimLocationsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      status: v.string(),
      description: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      contact: v.string(),
      contact_role: v.string(),
      contact_group: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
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
      status__n: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      contact__n: v.string(),
      contact_role__n: v.string(),
      contact_group__n: v.string(),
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
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      parent_id__n: v.string(),
      parent__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(LocationSchema),
  }),
})

export const putDcimLocationsIndexHandler = defineHandler({
  json: WritableLocationSchema,
  response: LocationSchema,
})

export const postDcimLocationsIndexHandler = defineHandler({
  json: WritableLocationSchema,
  response: LocationSchema,
})

export const deleteDcimLocationsIndexHandler = defineHandler({})

export const patchDcimLocationsIndexHandler = defineHandler({
  json: WritableLocationSchema,
  response: LocationSchema,
})

export const getDcimLocationsIdIndexHandler = defineHandler({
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
  response: LocationSchema,
})

export const putDcimLocationsIdIndexHandler = defineHandler({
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
  json: WritableLocationSchema,
  response: LocationSchema,
})

export const deleteDcimLocationsIdIndexHandler = defineHandler({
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

export const patchDcimLocationsIdIndexHandler = defineHandler({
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
  json: WritableLocationSchema,
  response: LocationSchema,
})

export const getDcimManufacturersIndexHandler = defineHandler({
  query: v.partial(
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ManufacturerSchema),
  }),
})

export const putDcimManufacturersIndexHandler = defineHandler({
  json: ManufacturerSchema,
  response: ManufacturerSchema,
})

export const postDcimManufacturersIndexHandler = defineHandler({
  json: ManufacturerSchema,
  response: ManufacturerSchema,
})

export const deleteDcimManufacturersIndexHandler = defineHandler({})

export const patchDcimManufacturersIndexHandler = defineHandler({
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

export const getDcimModuleBayTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      created: v.string(),
      last_updated: v.string(),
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
      devicetype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ModuleBayTemplateSchema),
  }),
})

export const putDcimModuleBayTemplatesIndexHandler = defineHandler({
  json: WritableModuleBayTemplateSchema,
  response: ModuleBayTemplateSchema,
})

export const postDcimModuleBayTemplatesIndexHandler = defineHandler({
  json: WritableModuleBayTemplateSchema,
  response: ModuleBayTemplateSchema,
})

export const deleteDcimModuleBayTemplatesIndexHandler = defineHandler({})

export const patchDcimModuleBayTemplatesIndexHandler = defineHandler({
  json: WritableModuleBayTemplateSchema,
  response: ModuleBayTemplateSchema,
})

export const getDcimModuleBayTemplatesIdIndexHandler = defineHandler({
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
  response: ModuleBayTemplateSchema,
})

export const putDcimModuleBayTemplatesIdIndexHandler = defineHandler({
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
  json: WritableModuleBayTemplateSchema,
  response: ModuleBayTemplateSchema,
})

export const deleteDcimModuleBayTemplatesIdIndexHandler = defineHandler({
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

export const patchDcimModuleBayTemplatesIdIndexHandler = defineHandler({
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
  json: WritableModuleBayTemplateSchema,
  response: ModuleBayTemplateSchema,
})

export const getDcimModuleBaysIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      label: v.string(),
      description: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis: v.string(),
      created: v.string(),
      last_updated: v.string(),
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
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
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
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      rack_id__n: v.string(),
      rack__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_chassis_id__n: v.string(),
      virtual_chassis__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ModuleBaySchema),
  }),
})

export const putDcimModuleBaysIndexHandler = defineHandler({
  json: WritableModuleBaySchema,
  response: ModuleBaySchema,
})

export const postDcimModuleBaysIndexHandler = defineHandler({
  json: WritableModuleBaySchema,
  response: ModuleBaySchema,
})

export const deleteDcimModuleBaysIndexHandler = defineHandler({})

export const patchDcimModuleBaysIndexHandler = defineHandler({
  json: WritableModuleBaySchema,
  response: ModuleBaySchema,
})

export const getDcimModuleBaysIdIndexHandler = defineHandler({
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
  response: ModuleBaySchema,
})

export const putDcimModuleBaysIdIndexHandler = defineHandler({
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
  json: WritableModuleBaySchema,
  response: ModuleBaySchema,
})

export const deleteDcimModuleBaysIdIndexHandler = defineHandler({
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

export const patchDcimModuleBaysIdIndexHandler = defineHandler({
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
  json: WritableModuleBaySchema,
  response: ModuleBaySchema,
})

export const getDcimModuleTypesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      model: v.string(),
      part_number: v.string(),
      weight: v.string(),
      weight_unit: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      manufacturer_id: v.string(),
      manufacturer: v.string(),
      console_ports: v.string(),
      console_server_ports: v.string(),
      power_ports: v.string(),
      power_outlets: v.string(),
      interfaces: v.string(),
      pass_through_ports: v.string(),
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
      model__empty: v.string(),
      part_number__n: v.string(),
      part_number__ic: v.string(),
      part_number__nic: v.string(),
      part_number__iew: v.string(),
      part_number__niew: v.string(),
      part_number__isw: v.string(),
      part_number__nisw: v.string(),
      part_number__ie: v.string(),
      part_number__nie: v.string(),
      part_number__empty: v.string(),
      weight__n: v.string(),
      weight__lte: v.string(),
      weight__lt: v.string(),
      weight__gte: v.string(),
      weight__gt: v.string(),
      weight_unit__n: v.string(),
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
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ModuleTypeSchema),
  }),
})

export const putDcimModuleTypesIndexHandler = defineHandler({
  json: WritableModuleTypeSchema,
  response: ModuleTypeSchema,
})

export const postDcimModuleTypesIndexHandler = defineHandler({
  json: WritableModuleTypeSchema,
  response: ModuleTypeSchema,
})

export const deleteDcimModuleTypesIndexHandler = defineHandler({})

export const patchDcimModuleTypesIndexHandler = defineHandler({
  json: WritableModuleTypeSchema,
  response: ModuleTypeSchema,
})

export const getDcimModuleTypesIdIndexHandler = defineHandler({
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
  response: ModuleTypeSchema,
})

export const putDcimModuleTypesIdIndexHandler = defineHandler({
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
  json: WritableModuleTypeSchema,
  response: ModuleTypeSchema,
})

export const deleteDcimModuleTypesIdIndexHandler = defineHandler({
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

export const patchDcimModuleTypesIdIndexHandler = defineHandler({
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
  json: WritableModuleTypeSchema,
  response: ModuleTypeSchema,
})

export const getDcimModulesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      status: v.string(),
      asset_tag: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      manufacturer_id: v.string(),
      manufacturer: v.string(),
      module_type_id: v.string(),
      module_type: v.string(),
      module_bay_id: v.string(),
      device_id: v.string(),
      serial: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      status__n: v.string(),
      asset_tag__n: v.string(),
      asset_tag__ic: v.string(),
      asset_tag__nic: v.string(),
      asset_tag__iew: v.string(),
      asset_tag__niew: v.string(),
      asset_tag__isw: v.string(),
      asset_tag__nisw: v.string(),
      asset_tag__ie: v.string(),
      asset_tag__nie: v.string(),
      asset_tag__empty: v.string(),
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
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
      module_type_id__n: v.string(),
      module_type__n: v.string(),
      module_bay_id__n: v.string(),
      device_id__n: v.string(),
      serial__n: v.string(),
      serial__ic: v.string(),
      serial__nic: v.string(),
      serial__iew: v.string(),
      serial__niew: v.string(),
      serial__isw: v.string(),
      serial__nisw: v.string(),
      serial__ie: v.string(),
      serial__nie: v.string(),
      serial__empty: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ModuleSchema),
  }),
})

export const putDcimModulesIndexHandler = defineHandler({
  json: WritableModuleSchema,
  response: ModuleSchema,
})

export const postDcimModulesIndexHandler = defineHandler({
  json: WritableModuleSchema,
  response: ModuleSchema,
})

export const deleteDcimModulesIndexHandler = defineHandler({})

export const patchDcimModulesIndexHandler = defineHandler({
  json: WritableModuleSchema,
  response: ModuleSchema,
})

export const getDcimModulesIdIndexHandler = defineHandler({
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
  response: ModuleSchema,
})

export const putDcimModulesIdIndexHandler = defineHandler({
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
  json: WritableModuleSchema,
  response: ModuleSchema,
})

export const deleteDcimModulesIdIndexHandler = defineHandler({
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

export const patchDcimModulesIdIndexHandler = defineHandler({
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
  json: WritableModuleSchema,
  response: ModuleSchema,
})

export const getDcimPlatformsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      napalm_driver: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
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
      napalm_driver__n: v.string(),
      napalm_driver__ic: v.string(),
      napalm_driver__nic: v.string(),
      napalm_driver__iew: v.string(),
      napalm_driver__niew: v.string(),
      napalm_driver__isw: v.string(),
      napalm_driver__nisw: v.string(),
      napalm_driver__ie: v.string(),
      napalm_driver__nie: v.string(),
      napalm_driver__empty: v.string(),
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
      manufacturer_id__n: v.string(),
      manufacturer__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PlatformSchema),
  }),
})

export const putDcimPlatformsIndexHandler = defineHandler({
  json: WritablePlatformSchema,
  response: PlatformSchema,
})

export const postDcimPlatformsIndexHandler = defineHandler({
  json: WritablePlatformSchema,
  response: PlatformSchema,
})

export const deleteDcimPlatformsIndexHandler = defineHandler({})

export const patchDcimPlatformsIndexHandler = defineHandler({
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
      cable_end: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      cabled: v.string(),
      occupied: v.string(),
      connected: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      power_panel_id: v.string(),
      rack_id: v.string(),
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
      cable_end__n: v.string(),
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
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      power_panel_id__n: v.string(),
      rack_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerFeedSchema),
  }),
})

export const putDcimPowerFeedsIndexHandler = defineHandler({
  json: WritablePowerFeedSchema,
  response: PowerFeedSchema,
})

export const postDcimPowerFeedsIndexHandler = defineHandler({
  json: WritablePowerFeedSchema,
  response: PowerFeedSchema,
})

export const deleteDcimPowerFeedsIndexHandler = defineHandler({})

export const patchDcimPowerFeedsIndexHandler = defineHandler({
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

export const getDcimPowerFeedsIdTraceIndexHandler = defineHandler({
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

export const getDcimPowerOutletTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type: v.string(),
      feed_leg: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
      moduletype_id: v.string(),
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
      type__n: v.string(),
      feed_leg__n: v.string(),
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
      devicetype_id__n: v.string(),
      moduletype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerOutletTemplateSchema),
  }),
})

export const putDcimPowerOutletTemplatesIndexHandler = defineHandler({
  json: WritablePowerOutletTemplateSchema,
  response: PowerOutletTemplateSchema,
})

export const postDcimPowerOutletTemplatesIndexHandler = defineHandler({
  json: WritablePowerOutletTemplateSchema,
  response: PowerOutletTemplateSchema,
})

export const deleteDcimPowerOutletTemplatesIndexHandler = defineHandler({})

export const patchDcimPowerOutletTemplatesIndexHandler = defineHandler({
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
      label: v.string(),
      feed_leg: v.string(),
      description: v.string(),
      cable_end: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis: v.string(),
      module_id: v.string(),
      created: v.string(),
      last_updated: v.string(),
      tag: v.string(),
      cabled: v.string(),
      occupied: v.string(),
      connected: v.string(),
      type: v.string(),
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
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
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
      description__empty: v.string(),
      cable_end__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      rack_id__n: v.string(),
      rack__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_chassis_id__n: v.string(),
      virtual_chassis__n: v.string(),
      module_id__n: v.string(),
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
      type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerOutletSchema),
  }),
})

export const putDcimPowerOutletsIndexHandler = defineHandler({
  json: WritablePowerOutletSchema,
  response: PowerOutletSchema,
})

export const postDcimPowerOutletsIndexHandler = defineHandler({
  json: WritablePowerOutletSchema,
  response: PowerOutletSchema,
})

export const deleteDcimPowerOutletsIndexHandler = defineHandler({})

export const patchDcimPowerOutletsIndexHandler = defineHandler({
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
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      contact: v.string(),
      contact_role: v.string(),
      contact_group: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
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
      contact__n: v.string(),
      contact_role__n: v.string(),
      contact_group__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerPanelSchema),
  }),
})

export const putDcimPowerPanelsIndexHandler = defineHandler({
  json: WritablePowerPanelSchema,
  response: PowerPanelSchema,
})

export const postDcimPowerPanelsIndexHandler = defineHandler({
  json: WritablePowerPanelSchema,
  response: PowerPanelSchema,
})

export const deleteDcimPowerPanelsIndexHandler = defineHandler({})

export const patchDcimPowerPanelsIndexHandler = defineHandler({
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
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
      moduletype_id: v.string(),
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
      devicetype_id__n: v.string(),
      moduletype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerPortTemplateSchema),
  }),
})

export const putDcimPowerPortTemplatesIndexHandler = defineHandler({
  json: WritablePowerPortTemplateSchema,
  response: PowerPortTemplateSchema,
})

export const postDcimPowerPortTemplatesIndexHandler = defineHandler({
  json: WritablePowerPortTemplateSchema,
  response: PowerPortTemplateSchema,
})

export const deleteDcimPowerPortTemplatesIndexHandler = defineHandler({})

export const patchDcimPowerPortTemplatesIndexHandler = defineHandler({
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
      label: v.string(),
      maximum_draw: v.string(),
      allocated_draw: v.string(),
      description: v.string(),
      cable_end: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis: v.string(),
      module_id: v.string(),
      created: v.string(),
      last_updated: v.string(),
      tag: v.string(),
      cabled: v.string(),
      occupied: v.string(),
      connected: v.string(),
      type: v.string(),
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
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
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
      description__empty: v.string(),
      cable_end__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      rack_id__n: v.string(),
      rack__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_chassis_id__n: v.string(),
      virtual_chassis__n: v.string(),
      module_id__n: v.string(),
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
      type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PowerPortSchema),
  }),
})

export const putDcimPowerPortsIndexHandler = defineHandler({
  json: WritablePowerPortSchema,
  response: PowerPortSchema,
})

export const postDcimPowerPortsIndexHandler = defineHandler({
  json: WritablePowerPortSchema,
  response: PowerPortSchema,
})

export const deleteDcimPowerPortsIndexHandler = defineHandler({})

export const patchDcimPowerPortsIndexHandler = defineHandler({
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

export const getDcimRackReservationsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      created: v.string(),
      description: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      rack_id: v.string(),
      site_id: v.string(),
      site: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      location_id: v.string(),
      location: v.string(),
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
      rack_id__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      user_id__n: v.string(),
      user__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RackReservationSchema),
  }),
})

export const putDcimRackReservationsIndexHandler = defineHandler({
  json: WritableRackReservationSchema,
  response: RackReservationSchema,
})

export const postDcimRackReservationsIndexHandler = defineHandler({
  json: WritableRackReservationSchema,
  response: RackReservationSchema,
})

export const deleteDcimRackReservationsIndexHandler = defineHandler({})

export const patchDcimRackReservationsIndexHandler = defineHandler({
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
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
      color__empty: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RackRoleSchema),
  }),
})

export const putDcimRackRolesIndexHandler = defineHandler({
  json: RackRoleSchema,
  response: RackRoleSchema,
})

export const postDcimRackRolesIndexHandler = defineHandler({
  json: RackRoleSchema,
  response: RackRoleSchema,
})

export const deleteDcimRackRolesIndexHandler = defineHandler({})

export const patchDcimRackRolesIndexHandler = defineHandler({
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
      u_height: v.string(),
      desc_units: v.string(),
      outer_width: v.string(),
      outer_depth: v.string(),
      outer_unit: v.string(),
      mounting_depth: v.string(),
      weight: v.string(),
      max_weight: v.string(),
      weight_unit: v.string(),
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
      location_id: v.string(),
      location: v.string(),
      status: v.string(),
      type: v.string(),
      width: v.string(),
      role_id: v.string(),
      role: v.string(),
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
      name__empty: v.string(),
      facility_id__n: v.string(),
      facility_id__ic: v.string(),
      facility_id__nic: v.string(),
      facility_id__iew: v.string(),
      facility_id__niew: v.string(),
      facility_id__isw: v.string(),
      facility_id__nisw: v.string(),
      facility_id__ie: v.string(),
      facility_id__nie: v.string(),
      facility_id__empty: v.string(),
      asset_tag__n: v.string(),
      asset_tag__ic: v.string(),
      asset_tag__nic: v.string(),
      asset_tag__iew: v.string(),
      asset_tag__niew: v.string(),
      asset_tag__isw: v.string(),
      asset_tag__nisw: v.string(),
      asset_tag__ie: v.string(),
      asset_tag__nie: v.string(),
      asset_tag__empty: v.string(),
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
      mounting_depth__n: v.string(),
      mounting_depth__lte: v.string(),
      mounting_depth__lt: v.string(),
      mounting_depth__gte: v.string(),
      mounting_depth__gt: v.string(),
      weight__n: v.string(),
      weight__lte: v.string(),
      weight__lt: v.string(),
      weight__gte: v.string(),
      weight__gt: v.string(),
      max_weight__n: v.string(),
      max_weight__lte: v.string(),
      max_weight__lt: v.string(),
      max_weight__gte: v.string(),
      max_weight__gt: v.string(),
      weight_unit__n: v.string(),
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
      location_id__n: v.string(),
      location__n: v.string(),
      status__n: v.string(),
      type__n: v.string(),
      width__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      serial__n: v.string(),
      serial__ic: v.string(),
      serial__nic: v.string(),
      serial__iew: v.string(),
      serial__niew: v.string(),
      serial__isw: v.string(),
      serial__nisw: v.string(),
      serial__ie: v.string(),
      serial__nie: v.string(),
      serial__empty: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RackSchema),
  }),
})

export const putDcimRacksIndexHandler = defineHandler({
  json: WritableRackSchema,
  response: RackSchema,
})

export const postDcimRacksIndexHandler = defineHandler({
  json: WritableRackSchema,
  response: RackSchema,
})

export const deleteDcimRacksIndexHandler = defineHandler({})

export const patchDcimRacksIndexHandler = defineHandler({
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
    margin_width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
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
      color: v.string(),
      positions: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      devicetype_id: v.string(),
      moduletype_id: v.string(),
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
      type__n: v.string(),
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
      color__empty: v.string(),
      positions__n: v.string(),
      positions__lte: v.string(),
      positions__lt: v.string(),
      positions__gte: v.string(),
      positions__gt: v.string(),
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
      devicetype_id__n: v.string(),
      moduletype_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RearPortTemplateSchema),
  }),
})

export const putDcimRearPortTemplatesIndexHandler = defineHandler({
  json: WritableRearPortTemplateSchema,
  response: RearPortTemplateSchema,
})

export const postDcimRearPortTemplatesIndexHandler = defineHandler({
  json: WritableRearPortTemplateSchema,
  response: RearPortTemplateSchema,
})

export const deleteDcimRearPortTemplatesIndexHandler = defineHandler({})

export const patchDcimRearPortTemplatesIndexHandler = defineHandler({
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
      label: v.string(),
      type: v.string(),
      color: v.string(),
      positions: v.string(),
      description: v.string(),
      cable_end: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      rack_id: v.string(),
      rack: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_chassis_id: v.string(),
      virtual_chassis: v.string(),
      module_id: v.string(),
      created: v.string(),
      last_updated: v.string(),
      tag: v.string(),
      cabled: v.string(),
      occupied: v.string(),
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
      label__n: v.string(),
      label__ic: v.string(),
      label__nic: v.string(),
      label__iew: v.string(),
      label__niew: v.string(),
      label__isw: v.string(),
      label__nisw: v.string(),
      label__ie: v.string(),
      label__nie: v.string(),
      label__empty: v.string(),
      type__n: v.string(),
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
      color__empty: v.string(),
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
      description__empty: v.string(),
      cable_end__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      rack_id__n: v.string(),
      rack__n: v.string(),
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_chassis_id__n: v.string(),
      virtual_chassis__n: v.string(),
      module_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RearPortSchema),
  }),
})

export const putDcimRearPortsIndexHandler = defineHandler({
  json: WritableRearPortSchema,
  response: RearPortSchema,
})

export const postDcimRearPortsIndexHandler = defineHandler({
  json: WritableRearPortSchema,
  response: RearPortSchema,
})

export const deleteDcimRearPortsIndexHandler = defineHandler({})

export const patchDcimRearPortsIndexHandler = defineHandler({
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

export const getDcimRearPortsIdPathsIndexHandler = defineHandler({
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
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      contact: v.string(),
      contact_role: v.string(),
      contact_group: v.string(),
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
      parent_id__n: v.string(),
      parent__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RegionSchema),
  }),
})

export const putDcimRegionsIndexHandler = defineHandler({
  json: WritableRegionSchema,
  response: RegionSchema,
})

export const postDcimRegionsIndexHandler = defineHandler({
  json: WritableRegionSchema,
  response: RegionSchema,
})

export const deleteDcimRegionsIndexHandler = defineHandler({})

export const patchDcimRegionsIndexHandler = defineHandler({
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

export const getDcimSiteGroupsIndexHandler = defineHandler({
  query: v.partial(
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
      parent_id__n: v.string(),
      parent__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(SiteGroupSchema),
  }),
})

export const putDcimSiteGroupsIndexHandler = defineHandler({
  json: WritableSiteGroupSchema,
  response: SiteGroupSchema,
})

export const postDcimSiteGroupsIndexHandler = defineHandler({
  json: WritableSiteGroupSchema,
  response: SiteGroupSchema,
})

export const deleteDcimSiteGroupsIndexHandler = defineHandler({})

export const patchDcimSiteGroupsIndexHandler = defineHandler({
  json: WritableSiteGroupSchema,
  response: SiteGroupSchema,
})

export const getDcimSiteGroupsIdIndexHandler = defineHandler({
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
  response: SiteGroupSchema,
})

export const putDcimSiteGroupsIdIndexHandler = defineHandler({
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
  json: WritableSiteGroupSchema,
  response: SiteGroupSchema,
})

export const deleteDcimSiteGroupsIdIndexHandler = defineHandler({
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

export const patchDcimSiteGroupsIdIndexHandler = defineHandler({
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
  json: WritableSiteGroupSchema,
  response: SiteGroupSchema,
})

export const getDcimSitesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      facility: v.string(),
      latitude: v.string(),
      longitude: v.string(),
      description: v.string(),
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
      status: v.string(),
      region_id: v.string(),
      region: v.string(),
      group_id: v.string(),
      group: v.string(),
      asn: v.string(),
      asn_id: v.string(),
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
      facility__n: v.string(),
      facility__ic: v.string(),
      facility__nic: v.string(),
      facility__iew: v.string(),
      facility__niew: v.string(),
      facility__isw: v.string(),
      facility__nisw: v.string(),
      facility__ie: v.string(),
      facility__nie: v.string(),
      facility__empty: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      contact__n: v.string(),
      contact_role__n: v.string(),
      contact_group__n: v.string(),
      status__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      group_id__n: v.string(),
      group__n: v.string(),
      asn__n: v.string(),
      asn_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(SiteSchema),
  }),
})

export const putDcimSitesIndexHandler = defineHandler({
  json: WritableSiteSchema,
  response: SiteSchema,
})

export const postDcimSitesIndexHandler = defineHandler({
  json: WritableSiteSchema,
  response: SiteSchema,
})

export const deleteDcimSitesIndexHandler = defineHandler({})

export const patchDcimSitesIndexHandler = defineHandler({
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

export const getDcimVirtualChassisIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      domain: v.string(),
      name: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      master_id: v.string(),
      master: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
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
      domain__empty: v.string(),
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
      master_id__n: v.string(),
      master__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VirtualChassisSchema),
  }),
})

export const putDcimVirtualChassisIndexHandler = defineHandler({
  json: WritableVirtualChassisSchema,
  response: VirtualChassisSchema,
})

export const postDcimVirtualChassisIndexHandler = defineHandler({
  json: WritableVirtualChassisSchema,
  response: VirtualChassisSchema,
})

export const deleteDcimVirtualChassisIndexHandler = defineHandler({})

export const patchDcimVirtualChassisIndexHandler = defineHandler({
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

export const getDcimVirtualDeviceContextsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      device: v.string(),
      name: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      device_id: v.string(),
      status: v.string(),
      has_primary_ip: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      device__n: v.string(),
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
      device_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VirtualDeviceContextSchema),
  }),
})

export const putDcimVirtualDeviceContextsIndexHandler = defineHandler({
  json: WritableVirtualDeviceContextSchema,
  response: VirtualDeviceContextSchema,
})

export const postDcimVirtualDeviceContextsIndexHandler = defineHandler({
  json: WritableVirtualDeviceContextSchema,
  response: VirtualDeviceContextSchema,
})

export const deleteDcimVirtualDeviceContextsIndexHandler = defineHandler({})

export const patchDcimVirtualDeviceContextsIndexHandler = defineHandler({
  json: WritableVirtualDeviceContextSchema,
  response: VirtualDeviceContextSchema,
})

export const getDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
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
  response: VirtualDeviceContextSchema,
})

export const putDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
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
  json: WritableVirtualDeviceContextSchema,
  response: VirtualDeviceContextSchema,
})

export const deleteDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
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

export const patchDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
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
  json: WritableVirtualDeviceContextSchema,
  response: VirtualDeviceContextSchema,
})

export const getExtrasConfigContextsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      is_active: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group: v.string(),
      site_group_id: v.string(),
      site_id: v.string(),
      site: v.string(),
      location_id: v.string(),
      location: v.string(),
      device_type_id: v.string(),
      role_id: v.string(),
      role: v.string(),
      platform_id: v.string(),
      platform: v.string(),
      cluster_type_id: v.string(),
      cluster_type: v.string(),
      cluster_group_id: v.string(),
      cluster_group: v.string(),
      cluster_id: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      tag_id: v.string(),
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
      region_id__n: v.string(),
      region__n: v.string(),
      site_group__n: v.string(),
      site_group_id__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      location_id__n: v.string(),
      location__n: v.string(),
      device_type_id__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      platform_id__n: v.string(),
      platform__n: v.string(),
      cluster_type_id__n: v.string(),
      cluster_type__n: v.string(),
      cluster_group_id__n: v.string(),
      cluster_group__n: v.string(),
      cluster_id__n: v.string(),
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      tag_id__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ConfigContextSchema),
  }),
})

export const putExtrasConfigContextsIndexHandler = defineHandler({
  json: WritableConfigContextSchema,
  response: ConfigContextSchema,
})

export const postExtrasConfigContextsIndexHandler = defineHandler({
  json: WritableConfigContextSchema,
  response: ConfigContextSchema,
})

export const deleteExtrasConfigContextsIndexHandler = defineHandler({})

export const patchExtrasConfigContextsIndexHandler = defineHandler({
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

export const getExtrasContentTypesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      app_label: v.string(),
      model: v.string(),
      q: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ContentTypeSchema),
  }),
})

export const getExtrasContentTypesIdIndexHandler = defineHandler({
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
  response: ContentTypeSchema,
})

export const getExtrasCustomFieldsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      content_types: v.string(),
      name: v.string(),
      group_name: v.string(),
      required: v.string(),
      search_weight: v.string(),
      filter_logic: v.string(),
      ui_visibility: v.string(),
      weight: v.string(),
      description: v.string(),
      q: v.string(),
      type: v.string(),
      content_type_id: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      content_types__n: v.string(),
      content_types__ic: v.string(),
      content_types__nic: v.string(),
      content_types__iew: v.string(),
      content_types__niew: v.string(),
      content_types__isw: v.string(),
      content_types__nisw: v.string(),
      content_types__ie: v.string(),
      content_types__nie: v.string(),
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
      group_name__n: v.string(),
      group_name__ic: v.string(),
      group_name__nic: v.string(),
      group_name__iew: v.string(),
      group_name__niew: v.string(),
      group_name__isw: v.string(),
      group_name__nisw: v.string(),
      group_name__ie: v.string(),
      group_name__nie: v.string(),
      group_name__empty: v.string(),
      search_weight__n: v.string(),
      search_weight__lte: v.string(),
      search_weight__lt: v.string(),
      search_weight__gte: v.string(),
      search_weight__gt: v.string(),
      filter_logic__n: v.string(),
      ui_visibility__n: v.string(),
      weight__n: v.string(),
      weight__lte: v.string(),
      weight__lt: v.string(),
      weight__gte: v.string(),
      weight__gt: v.string(),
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
      type__n: v.string(),
      content_type_id__n: v.string(),
      content_type_id__lte: v.string(),
      content_type_id__lt: v.string(),
      content_type_id__gte: v.string(),
      content_type_id__gt: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CustomFieldSchema),
  }),
})

export const putExtrasCustomFieldsIndexHandler = defineHandler({
  json: WritableCustomFieldSchema,
  response: CustomFieldSchema,
})

export const postExtrasCustomFieldsIndexHandler = defineHandler({
  json: WritableCustomFieldSchema,
  response: CustomFieldSchema,
})

export const deleteExtrasCustomFieldsIndexHandler = defineHandler({})

export const patchExtrasCustomFieldsIndexHandler = defineHandler({
  json: WritableCustomFieldSchema,
  response: CustomFieldSchema,
})

export const getExtrasCustomFieldsIdIndexHandler = defineHandler({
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
  response: CustomFieldSchema,
})

export const putExtrasCustomFieldsIdIndexHandler = defineHandler({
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
  json: WritableCustomFieldSchema,
  response: CustomFieldSchema,
})

export const deleteExtrasCustomFieldsIdIndexHandler = defineHandler({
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

export const patchExtrasCustomFieldsIdIndexHandler = defineHandler({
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
  json: WritableCustomFieldSchema,
  response: CustomFieldSchema,
})

export const getExtrasCustomLinksIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      content_types: v.string(),
      name: v.string(),
      enabled: v.string(),
      link_text: v.string(),
      link_url: v.string(),
      weight: v.string(),
      group_name: v.string(),
      new_window: v.string(),
      q: v.string(),
      content_type_id: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      content_types__n: v.string(),
      content_types__ic: v.string(),
      content_types__nic: v.string(),
      content_types__iew: v.string(),
      content_types__niew: v.string(),
      content_types__isw: v.string(),
      content_types__nisw: v.string(),
      content_types__ie: v.string(),
      content_types__nie: v.string(),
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
      link_text__n: v.string(),
      link_text__ic: v.string(),
      link_text__nic: v.string(),
      link_text__iew: v.string(),
      link_text__niew: v.string(),
      link_text__isw: v.string(),
      link_text__nisw: v.string(),
      link_text__ie: v.string(),
      link_text__nie: v.string(),
      link_url__n: v.string(),
      link_url__ic: v.string(),
      link_url__nic: v.string(),
      link_url__iew: v.string(),
      link_url__niew: v.string(),
      link_url__isw: v.string(),
      link_url__nisw: v.string(),
      link_url__ie: v.string(),
      link_url__nie: v.string(),
      weight__n: v.string(),
      weight__lte: v.string(),
      weight__lt: v.string(),
      weight__gte: v.string(),
      weight__gt: v.string(),
      group_name__n: v.string(),
      group_name__ic: v.string(),
      group_name__nic: v.string(),
      group_name__iew: v.string(),
      group_name__niew: v.string(),
      group_name__isw: v.string(),
      group_name__nisw: v.string(),
      group_name__ie: v.string(),
      group_name__nie: v.string(),
      group_name__empty: v.string(),
      content_type_id__n: v.string(),
      content_type_id__lte: v.string(),
      content_type_id__lt: v.string(),
      content_type_id__gte: v.string(),
      content_type_id__gt: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(CustomLinkSchema),
  }),
})

export const putExtrasCustomLinksIndexHandler = defineHandler({
  json: CustomLinkSchema,
  response: CustomLinkSchema,
})

export const postExtrasCustomLinksIndexHandler = defineHandler({
  json: CustomLinkSchema,
  response: CustomLinkSchema,
})

export const deleteExtrasCustomLinksIndexHandler = defineHandler({})

export const patchExtrasCustomLinksIndexHandler = defineHandler({
  json: CustomLinkSchema,
  response: CustomLinkSchema,
})

export const getExtrasCustomLinksIdIndexHandler = defineHandler({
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
  response: CustomLinkSchema,
})

export const putExtrasCustomLinksIdIndexHandler = defineHandler({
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
  json: CustomLinkSchema,
  response: CustomLinkSchema,
})

export const deleteExtrasCustomLinksIdIndexHandler = defineHandler({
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

export const patchExtrasCustomLinksIdIndexHandler = defineHandler({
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
  json: CustomLinkSchema,
  response: CustomLinkSchema,
})

export const getExtrasExportTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      content_types: v.string(),
      name: v.string(),
      description: v.string(),
      q: v.string(),
      content_type_id: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      content_types__n: v.string(),
      content_types__ic: v.string(),
      content_types__nic: v.string(),
      content_types__iew: v.string(),
      content_types__niew: v.string(),
      content_types__isw: v.string(),
      content_types__nisw: v.string(),
      content_types__ie: v.string(),
      content_types__nie: v.string(),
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
      content_type_id__n: v.string(),
      content_type_id__lte: v.string(),
      content_type_id__lt: v.string(),
      content_type_id__gte: v.string(),
      content_type_id__gt: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ExportTemplateSchema),
  }),
})

export const putExtrasExportTemplatesIndexHandler = defineHandler({
  json: ExportTemplateSchema,
  response: ExportTemplateSchema,
})

export const postExtrasExportTemplatesIndexHandler = defineHandler({
  json: ExportTemplateSchema,
  response: ExportTemplateSchema,
})

export const deleteExtrasExportTemplatesIndexHandler = defineHandler({})

export const patchExtrasExportTemplatesIndexHandler = defineHandler({
  json: ExportTemplateSchema,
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
  json: ExportTemplateSchema,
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
  json: ExportTemplateSchema,
  response: ExportTemplateSchema,
})

export const getExtrasImageAttachmentsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      content_type_id: v.string(),
      object_id: v.string(),
      name: v.string(),
      q: v.string(),
      created: v.string(),
      content_type: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      content_type_id__n: v.string(),
      object_id__n: v.string(),
      object_id__lte: v.string(),
      object_id__lt: v.string(),
      object_id__gte: v.string(),
      object_id__gt: v.string(),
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
      content_type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ImageAttachmentSchema),
  }),
})

export const putExtrasImageAttachmentsIndexHandler = defineHandler({
  json: ImageAttachmentSchema,
  response: ImageAttachmentSchema,
})

export const postExtrasImageAttachmentsIndexHandler = defineHandler({
  json: ImageAttachmentSchema,
  response: ImageAttachmentSchema,
})

export const deleteExtrasImageAttachmentsIndexHandler = defineHandler({})

export const patchExtrasImageAttachmentsIndexHandler = defineHandler({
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

export const getExtrasJobResultsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      interval: v.string(),
      status: v.string(),
      user: v.string(),
      obj_type: v.string(),
      name: v.string(),
      q: v.string(),
      created: v.string(),
      created__before: v.string(),
      created__after: v.string(),
      scheduled: v.string(),
      scheduled__before: v.string(),
      scheduled__after: v.string(),
      started: v.string(),
      started__before: v.string(),
      started__after: v.string(),
      completed: v.string(),
      completed__before: v.string(),
      completed__after: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      interval__n: v.string(),
      interval__lte: v.string(),
      interval__lt: v.string(),
      interval__gte: v.string(),
      interval__gt: v.string(),
      status__n: v.string(),
      user__n: v.string(),
      obj_type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(JobResultSchema),
  }),
})

export const getExtrasJobResultsIdIndexHandler = defineHandler({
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
  response: JobResultSchema,
})

export const getExtrasJournalEntriesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      assigned_object_type_id: v.string(),
      assigned_object_id: v.string(),
      created: v.string(),
      kind: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      assigned_object_type: v.string(),
      created_by_id: v.string(),
      created_by: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      assigned_object_type_id__n: v.string(),
      assigned_object_id__n: v.string(),
      assigned_object_id__lte: v.string(),
      assigned_object_id__lt: v.string(),
      assigned_object_id__gte: v.string(),
      assigned_object_id__gt: v.string(),
      kind__n: v.string(),
      last_updated__n: v.string(),
      last_updated__lte: v.string(),
      last_updated__lt: v.string(),
      last_updated__gte: v.string(),
      last_updated__gt: v.string(),
      tag__n: v.string(),
      assigned_object_type__n: v.string(),
      created_by_id__n: v.string(),
      created_by__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(JournalEntrySchema),
  }),
})

export const putExtrasJournalEntriesIndexHandler = defineHandler({
  json: WritableJournalEntrySchema,
  response: JournalEntrySchema,
})

export const postExtrasJournalEntriesIndexHandler = defineHandler({
  json: WritableJournalEntrySchema,
  response: JournalEntrySchema,
})

export const deleteExtrasJournalEntriesIndexHandler = defineHandler({})

export const patchExtrasJournalEntriesIndexHandler = defineHandler({
  json: WritableJournalEntrySchema,
  response: JournalEntrySchema,
})

export const getExtrasJournalEntriesIdIndexHandler = defineHandler({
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
  response: JournalEntrySchema,
})

export const putExtrasJournalEntriesIdIndexHandler = defineHandler({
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
  json: WritableJournalEntrySchema,
  response: JournalEntrySchema,
})

export const deleteExtrasJournalEntriesIdIndexHandler = defineHandler({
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

export const patchExtrasJournalEntriesIdIndexHandler = defineHandler({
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
  json: WritableJournalEntrySchema,
  response: JournalEntrySchema,
})

export const getExtrasObjectChangesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      user: v.string(),
      user_name: v.string(),
      request_id: v.string(),
      action: v.string(),
      changed_object_type_id: v.string(),
      changed_object_id: v.string(),
      object_repr: v.string(),
      q: v.string(),
      time: v.string(),
      changed_object_type: v.string(),
      user_id: v.string(),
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
      user_name__empty: v.string(),
      action__n: v.string(),
      changed_object_type_id__n: v.string(),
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
      object_repr__empty: v.string(),
      changed_object_type__n: v.string(),
      user_id__n: v.string(),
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

export const getExtrasSavedFiltersIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      content_types: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      enabled: v.string(),
      shared: v.string(),
      weight: v.string(),
      q: v.string(),
      content_type_id: v.string(),
      user_id: v.string(),
      user: v.string(),
      usable: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      content_types__n: v.string(),
      content_types__ic: v.string(),
      content_types__nic: v.string(),
      content_types__iew: v.string(),
      content_types__niew: v.string(),
      content_types__isw: v.string(),
      content_types__nisw: v.string(),
      content_types__ie: v.string(),
      content_types__nie: v.string(),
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
      weight__n: v.string(),
      weight__lte: v.string(),
      weight__lt: v.string(),
      weight__gte: v.string(),
      weight__gt: v.string(),
      content_type_id__n: v.string(),
      content_type_id__lte: v.string(),
      content_type_id__lt: v.string(),
      content_type_id__gte: v.string(),
      content_type_id__gt: v.string(),
      user_id__n: v.string(),
      user__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(SavedFilterSchema),
  }),
})

export const putExtrasSavedFiltersIndexHandler = defineHandler({
  json: SavedFilterSchema,
  response: SavedFilterSchema,
})

export const postExtrasSavedFiltersIndexHandler = defineHandler({
  json: SavedFilterSchema,
  response: SavedFilterSchema,
})

export const deleteExtrasSavedFiltersIndexHandler = defineHandler({})

export const patchExtrasSavedFiltersIndexHandler = defineHandler({
  json: SavedFilterSchema,
  response: SavedFilterSchema,
})

export const getExtrasSavedFiltersIdIndexHandler = defineHandler({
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
  response: SavedFilterSchema,
})

export const putExtrasSavedFiltersIdIndexHandler = defineHandler({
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
  json: SavedFilterSchema,
  response: SavedFilterSchema,
})

export const deleteExtrasSavedFiltersIdIndexHandler = defineHandler({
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

export const patchExtrasSavedFiltersIdIndexHandler = defineHandler({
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
  json: SavedFilterSchema,
  response: SavedFilterSchema,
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
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      content_type: v.string(),
      content_type_id: v.string(),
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
      color__n: v.string(),
      color__ic: v.string(),
      color__nic: v.string(),
      color__iew: v.string(),
      color__niew: v.string(),
      color__isw: v.string(),
      color__nisw: v.string(),
      color__ie: v.string(),
      color__nie: v.string(),
      color__empty: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(TagSchema),
  }),
})

export const putExtrasTagsIndexHandler = defineHandler({ json: TagSchema, response: TagSchema })

export const postExtrasTagsIndexHandler = defineHandler({ json: TagSchema, response: TagSchema })

export const deleteExtrasTagsIndexHandler = defineHandler({})

export const patchExtrasTagsIndexHandler = defineHandler({ json: TagSchema, response: TagSchema })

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

export const getExtrasWebhooksIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      type_create: v.string(),
      type_update: v.string(),
      type_delete: v.string(),
      payload_url: v.string(),
      enabled: v.string(),
      http_method: v.string(),
      http_content_type: v.string(),
      secret: v.string(),
      ssl_verification: v.string(),
      ca_file_path: v.string(),
      q: v.string(),
      content_type_id: v.string(),
      content_types: v.string(),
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
      payload_url__n: v.string(),
      payload_url__ic: v.string(),
      payload_url__nic: v.string(),
      payload_url__iew: v.string(),
      payload_url__niew: v.string(),
      payload_url__isw: v.string(),
      payload_url__nisw: v.string(),
      payload_url__ie: v.string(),
      payload_url__nie: v.string(),
      payload_url__empty: v.string(),
      http_method__n: v.string(),
      http_content_type__n: v.string(),
      http_content_type__ic: v.string(),
      http_content_type__nic: v.string(),
      http_content_type__iew: v.string(),
      http_content_type__niew: v.string(),
      http_content_type__isw: v.string(),
      http_content_type__nisw: v.string(),
      http_content_type__ie: v.string(),
      http_content_type__nie: v.string(),
      http_content_type__empty: v.string(),
      secret__n: v.string(),
      secret__ic: v.string(),
      secret__nic: v.string(),
      secret__iew: v.string(),
      secret__niew: v.string(),
      secret__isw: v.string(),
      secret__nisw: v.string(),
      secret__ie: v.string(),
      secret__nie: v.string(),
      secret__empty: v.string(),
      ca_file_path__n: v.string(),
      ca_file_path__ic: v.string(),
      ca_file_path__nic: v.string(),
      ca_file_path__iew: v.string(),
      ca_file_path__niew: v.string(),
      ca_file_path__isw: v.string(),
      ca_file_path__nisw: v.string(),
      ca_file_path__ie: v.string(),
      ca_file_path__nie: v.string(),
      ca_file_path__empty: v.string(),
      content_type_id__n: v.string(),
      content_type_id__lte: v.string(),
      content_type_id__lt: v.string(),
      content_type_id__gte: v.string(),
      content_type_id__gt: v.string(),
      content_types__n: v.string(),
      content_types__ic: v.string(),
      content_types__nic: v.string(),
      content_types__iew: v.string(),
      content_types__niew: v.string(),
      content_types__isw: v.string(),
      content_types__nisw: v.string(),
      content_types__ie: v.string(),
      content_types__nie: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(WebhookSchema),
  }),
})

export const putExtrasWebhooksIndexHandler = defineHandler({
  json: WebhookSchema,
  response: WebhookSchema,
})

export const postExtrasWebhooksIndexHandler = defineHandler({
  json: WebhookSchema,
  response: WebhookSchema,
})

export const deleteExtrasWebhooksIndexHandler = defineHandler({})

export const patchExtrasWebhooksIndexHandler = defineHandler({
  json: WebhookSchema,
  response: WebhookSchema,
})

export const getExtrasWebhooksIdIndexHandler = defineHandler({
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
  response: WebhookSchema,
})

export const putExtrasWebhooksIdIndexHandler = defineHandler({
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
  json: WebhookSchema,
  response: WebhookSchema,
})

export const deleteExtrasWebhooksIdIndexHandler = defineHandler({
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

export const patchExtrasWebhooksIdIndexHandler = defineHandler({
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
  json: WebhookSchema,
  response: WebhookSchema,
})

export const getIpamAggregatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      date_added: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      rir_id__n: v.string(),
      rir__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(AggregateSchema),
  }),
})

export const putIpamAggregatesIndexHandler = defineHandler({
  json: WritableAggregateSchema,
  response: AggregateSchema,
})

export const postIpamAggregatesIndexHandler = defineHandler({
  json: WritableAggregateSchema,
  response: AggregateSchema,
})

export const deleteIpamAggregatesIndexHandler = defineHandler({})

export const patchIpamAggregatesIndexHandler = defineHandler({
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

export const getIpamAsnsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      asn: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      rir_id: v.string(),
      rir: v.string(),
      site_id: v.string(),
      site: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      asn__n: v.string(),
      asn__lte: v.string(),
      asn__lt: v.string(),
      asn__gte: v.string(),
      asn__gt: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      rir_id__n: v.string(),
      rir__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ASNSchema),
  }),
})

export const putIpamAsnsIndexHandler = defineHandler({
  json: WritableASNSchema,
  response: ASNSchema,
})

export const postIpamAsnsIndexHandler = defineHandler({
  json: WritableASNSchema,
  response: ASNSchema,
})

export const deleteIpamAsnsIndexHandler = defineHandler({})

export const patchIpamAsnsIndexHandler = defineHandler({
  json: WritableASNSchema,
  response: ASNSchema,
})

export const getIpamAsnsIdIndexHandler = defineHandler({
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
  response: ASNSchema,
})

export const putIpamAsnsIdIndexHandler = defineHandler({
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
  json: WritableASNSchema,
  response: ASNSchema,
})

export const deleteIpamAsnsIdIndexHandler = defineHandler({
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

export const patchIpamAsnsIdIndexHandler = defineHandler({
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
  json: WritableASNSchema,
  response: ASNSchema,
})

export const getIpamFhrpGroupAssignmentsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      group_id: v.string(),
      interface_type: v.string(),
      interface_id: v.string(),
      priority: v.string(),
      created: v.string(),
      last_updated: v.string(),
      device: v.string(),
      device_id: v.string(),
      virtual_machine: v.string(),
      virtual_machine_id: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      group_id__n: v.string(),
      interface_type__n: v.string(),
      interface_id__n: v.string(),
      interface_id__lte: v.string(),
      interface_id__lt: v.string(),
      interface_id__gte: v.string(),
      interface_id__gt: v.string(),
      priority__n: v.string(),
      priority__lte: v.string(),
      priority__lt: v.string(),
      priority__gte: v.string(),
      priority__gt: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(FHRPGroupAssignmentSchema),
  }),
})

export const putIpamFhrpGroupAssignmentsIndexHandler = defineHandler({
  json: WritableFHRPGroupAssignmentSchema,
  response: FHRPGroupAssignmentSchema,
})

export const postIpamFhrpGroupAssignmentsIndexHandler = defineHandler({
  json: WritableFHRPGroupAssignmentSchema,
  response: FHRPGroupAssignmentSchema,
})

export const deleteIpamFhrpGroupAssignmentsIndexHandler = defineHandler({})

export const patchIpamFhrpGroupAssignmentsIndexHandler = defineHandler({
  json: WritableFHRPGroupAssignmentSchema,
  response: FHRPGroupAssignmentSchema,
})

export const getIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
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
  response: FHRPGroupAssignmentSchema,
})

export const putIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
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
  json: WritableFHRPGroupAssignmentSchema,
  response: FHRPGroupAssignmentSchema,
})

export const deleteIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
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

export const patchIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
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
  json: WritableFHRPGroupAssignmentSchema,
  response: FHRPGroupAssignmentSchema,
})

export const getIpamFhrpGroupsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      group_id: v.string(),
      name: v.string(),
      auth_key: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      protocol: v.string(),
      auth_type: v.string(),
      related_ip: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      group_id__n: v.string(),
      group_id__lte: v.string(),
      group_id__lt: v.string(),
      group_id__gte: v.string(),
      group_id__gt: v.string(),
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
      auth_key__n: v.string(),
      auth_key__ic: v.string(),
      auth_key__nic: v.string(),
      auth_key__iew: v.string(),
      auth_key__niew: v.string(),
      auth_key__isw: v.string(),
      auth_key__nisw: v.string(),
      auth_key__ie: v.string(),
      auth_key__nie: v.string(),
      auth_key__empty: v.string(),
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
      protocol__n: v.string(),
      auth_type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(FHRPGroupSchema),
  }),
})

export const putIpamFhrpGroupsIndexHandler = defineHandler({
  json: FHRPGroupSchema,
  response: FHRPGroupSchema,
})

export const postIpamFhrpGroupsIndexHandler = defineHandler({
  json: FHRPGroupSchema,
  response: FHRPGroupSchema,
})

export const deleteIpamFhrpGroupsIndexHandler = defineHandler({})

export const patchIpamFhrpGroupsIndexHandler = defineHandler({
  json: FHRPGroupSchema,
  response: FHRPGroupSchema,
})

export const getIpamFhrpGroupsIdIndexHandler = defineHandler({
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
  response: FHRPGroupSchema,
})

export const putIpamFhrpGroupsIdIndexHandler = defineHandler({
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
  json: FHRPGroupSchema,
  response: FHRPGroupSchema,
})

export const deleteIpamFhrpGroupsIdIndexHandler = defineHandler({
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

export const patchIpamFhrpGroupsIdIndexHandler = defineHandler({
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
  json: FHRPGroupSchema,
  response: FHRPGroupSchema,
})

export const getIpamIpAddressesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      dns_name: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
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
      present_in_vrf_id: v.string(),
      present_in_vrf: v.string(),
      device: v.string(),
      device_id: v.string(),
      virtual_machine: v.string(),
      virtual_machine_id: v.string(),
      interface: v.string(),
      interface_id: v.string(),
      vminterface: v.string(),
      vminterface_id: v.string(),
      fhrpgroup_id: v.string(),
      assigned_to_interface: v.string(),
      status: v.string(),
      role: v.string(),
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
      dns_name__empty: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      vrf_id__n: v.string(),
      vrf__n: v.string(),
      interface__n: v.string(),
      interface_id__n: v.string(),
      vminterface__n: v.string(),
      vminterface_id__n: v.string(),
      fhrpgroup_id__n: v.string(),
      status__n: v.string(),
      role__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(IPAddressSchema),
  }),
})

export const putIpamIpAddressesIndexHandler = defineHandler({
  json: WritableIPAddressSchema,
  response: IPAddressSchema,
})

export const postIpamIpAddressesIndexHandler = defineHandler({
  json: WritableIPAddressSchema,
  response: IPAddressSchema,
})

export const deleteIpamIpAddressesIndexHandler = defineHandler({})

export const patchIpamIpAddressesIndexHandler = defineHandler({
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

export const getIpamIpRangesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      description: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      family: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      start_address: v.string(),
      end_address: v.string(),
      contains: v.string(),
      vrf_id: v.string(),
      vrf: v.string(),
      role_id: v.string(),
      role: v.string(),
      status: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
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
      vrf_id__n: v.string(),
      vrf__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(IPRangeSchema),
  }),
})

export const putIpamIpRangesIndexHandler = defineHandler({
  json: WritableIPRangeSchema,
  response: IPRangeSchema,
})

export const postIpamIpRangesIndexHandler = defineHandler({
  json: WritableIPRangeSchema,
  response: IPRangeSchema,
})

export const deleteIpamIpRangesIndexHandler = defineHandler({})

export const patchIpamIpRangesIndexHandler = defineHandler({
  json: WritableIPRangeSchema,
  response: IPRangeSchema,
})

export const getIpamIpRangesIdIndexHandler = defineHandler({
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
  response: IPRangeSchema,
})

export const putIpamIpRangesIdIndexHandler = defineHandler({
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
  json: WritableIPRangeSchema,
  response: IPRangeSchema,
})

export const deleteIpamIpRangesIdIndexHandler = defineHandler({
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

export const patchIpamIpRangesIdIndexHandler = defineHandler({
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
  json: WritableIPRangeSchema,
  response: IPRangeSchema,
})

export const getIpamIpRangesIdAvailableIpsIndexHandler = defineHandler({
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

export const postIpamIpRangesIdAvailableIpsIndexHandler = defineHandler({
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
  response: v.array(IPAddressSchema),
})

export const getIpamL2vpnTerminationsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      assigned_object_type_id: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      l2vpn_id: v.string(),
      l2vpn: v.string(),
      region: v.string(),
      region_id: v.string(),
      site: v.string(),
      site_id: v.string(),
      device: v.string(),
      device_id: v.string(),
      virtual_machine: v.string(),
      virtual_machine_id: v.string(),
      interface: v.string(),
      interface_id: v.string(),
      vminterface: v.string(),
      vminterface_id: v.string(),
      vlan: v.string(),
      vlan_vid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vlan_id: v.string(),
      assigned_object_type: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      assigned_object_type_id__n: v.string(),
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
      l2vpn_id__n: v.string(),
      l2vpn__n: v.string(),
      device__n: v.string(),
      device_id__n: v.string(),
      virtual_machine__n: v.string(),
      virtual_machine_id__n: v.string(),
      interface__n: v.string(),
      interface_id__n: v.string(),
      vminterface__n: v.string(),
      vminterface_id__n: v.string(),
      vlan__n: v.string(),
      vlan_vid__n: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vlan_vid__lte: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vlan_vid__lt: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vlan_vid__gte: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vlan_vid__gt: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vlan_id__n: v.string(),
      assigned_object_type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(L2VPNTerminationSchema),
  }),
})

export const putIpamL2vpnTerminationsIndexHandler = defineHandler({
  json: WritableL2VPNTerminationSchema,
  response: L2VPNTerminationSchema,
})

export const postIpamL2vpnTerminationsIndexHandler = defineHandler({
  json: WritableL2VPNTerminationSchema,
  response: L2VPNTerminationSchema,
})

export const deleteIpamL2vpnTerminationsIndexHandler = defineHandler({})

export const patchIpamL2vpnTerminationsIndexHandler = defineHandler({
  json: WritableL2VPNTerminationSchema,
  response: L2VPNTerminationSchema,
})

export const getIpamL2vpnTerminationsIdIndexHandler = defineHandler({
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
  response: L2VPNTerminationSchema,
})

export const putIpamL2vpnTerminationsIdIndexHandler = defineHandler({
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
  json: WritableL2VPNTerminationSchema,
  response: L2VPNTerminationSchema,
})

export const deleteIpamL2vpnTerminationsIdIndexHandler = defineHandler({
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

export const patchIpamL2vpnTerminationsIdIndexHandler = defineHandler({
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
  json: WritableL2VPNTerminationSchema,
  response: L2VPNTerminationSchema,
})

export const getIpamL2vpnsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      identifier: v.string(),
      name: v.string(),
      slug: v.string(),
      type: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      import_target_id: v.string(),
      import_target: v.string(),
      export_target_id: v.string(),
      export_target: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      identifier__n: v.string(),
      identifier__lte: v.string(),
      identifier__lt: v.string(),
      identifier__gte: v.string(),
      identifier__gt: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      import_target_id__n: v.string(),
      import_target__n: v.string(),
      export_target_id__n: v.string(),
      export_target__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(L2VPNSchema),
  }),
})

export const putIpamL2vpnsIndexHandler = defineHandler({
  json: WritableL2VPNSchema,
  response: L2VPNSchema,
})

export const postIpamL2vpnsIndexHandler = defineHandler({
  json: WritableL2VPNSchema,
  response: L2VPNSchema,
})

export const deleteIpamL2vpnsIndexHandler = defineHandler({})

export const patchIpamL2vpnsIndexHandler = defineHandler({
  json: WritableL2VPNSchema,
  response: L2VPNSchema,
})

export const getIpamL2vpnsIdIndexHandler = defineHandler({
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
  response: L2VPNSchema,
})

export const putIpamL2vpnsIdIndexHandler = defineHandler({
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
  json: WritableL2VPNSchema,
  response: L2VPNSchema,
})

export const deleteIpamL2vpnsIdIndexHandler = defineHandler({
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

export const patchIpamL2vpnsIdIndexHandler = defineHandler({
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
  json: WritableL2VPNSchema,
  response: L2VPNSchema,
})

export const getIpamPrefixesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      is_pool: v.string(),
      mark_utilized: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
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
      depth: v.string(),
      children: v.string(),
      mask_length: v.string(),
      mask_length__gte: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      mask_length__lte: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vrf_id: v.string(),
      vrf: v.string(),
      present_in_vrf_id: v.string(),
      present_in_vrf: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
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
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      depth__n: v.string(),
      depth__lte: v.string(),
      depth__lt: v.string(),
      depth__gte: v.string(),
      depth__gt: v.string(),
      children__n: v.string(),
      children__lte: v.string(),
      children__lt: v.string(),
      children__gte: v.string(),
      children__gt: v.string(),
      vrf_id__n: v.string(),
      vrf__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      vlan_id__n: v.string(),
      vlan_vid__n: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vlan_vid__lte: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vlan_vid__lt: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vlan_vid__gte: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      vlan_vid__gt: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      role_id__n: v.string(),
      role__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(PrefixSchema),
  }),
})

export const putIpamPrefixesIndexHandler = defineHandler({
  json: WritablePrefixSchema,
  response: PrefixSchema,
})

export const postIpamPrefixesIndexHandler = defineHandler({
  json: WritablePrefixSchema,
  response: PrefixSchema,
})

export const deleteIpamPrefixesIndexHandler = defineHandler({})

export const patchIpamPrefixesIndexHandler = defineHandler({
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
  response: v.array(IPAddressSchema),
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
  json: PrefixLengthSchema,
  response: v.array(PrefixSchema),
})

export const getIpamRirsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      is_private: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RIRSchema),
  }),
})

export const putIpamRirsIndexHandler = defineHandler({ json: RIRSchema, response: RIRSchema })

export const postIpamRirsIndexHandler = defineHandler({ json: RIRSchema, response: RIRSchema })

export const deleteIpamRirsIndexHandler = defineHandler({})

export const patchIpamRirsIndexHandler = defineHandler({ json: RIRSchema, response: RIRSchema })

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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RoleSchema),
  }),
})

export const putIpamRolesIndexHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

export const postIpamRolesIndexHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

export const deleteIpamRolesIndexHandler = defineHandler({})

export const patchIpamRolesIndexHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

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

export const getIpamRouteTargetsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      importing_vrf_id: v.string(),
      importing_vrf: v.string(),
      exporting_vrf_id: v.string(),
      exporting_vrf: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      importing_vrf_id__n: v.string(),
      importing_vrf__n: v.string(),
      exporting_vrf_id__n: v.string(),
      exporting_vrf__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(RouteTargetSchema),
  }),
})

export const putIpamRouteTargetsIndexHandler = defineHandler({
  json: WritableRouteTargetSchema,
  response: RouteTargetSchema,
})

export const postIpamRouteTargetsIndexHandler = defineHandler({
  json: WritableRouteTargetSchema,
  response: RouteTargetSchema,
})

export const deleteIpamRouteTargetsIndexHandler = defineHandler({})

export const patchIpamRouteTargetsIndexHandler = defineHandler({
  json: WritableRouteTargetSchema,
  response: RouteTargetSchema,
})

export const getIpamRouteTargetsIdIndexHandler = defineHandler({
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
  response: RouteTargetSchema,
})

export const putIpamRouteTargetsIdIndexHandler = defineHandler({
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
  json: WritableRouteTargetSchema,
  response: RouteTargetSchema,
})

export const deleteIpamRouteTargetsIdIndexHandler = defineHandler({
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

export const patchIpamRouteTargetsIdIndexHandler = defineHandler({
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
  json: WritableRouteTargetSchema,
  response: RouteTargetSchema,
})

export const getIpamServiceTemplatesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      protocol: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
      protocol__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ServiceTemplateSchema),
  }),
})

export const putIpamServiceTemplatesIndexHandler = defineHandler({
  json: WritableServiceTemplateSchema,
  response: ServiceTemplateSchema,
})

export const postIpamServiceTemplatesIndexHandler = defineHandler({
  json: WritableServiceTemplateSchema,
  response: ServiceTemplateSchema,
})

export const deleteIpamServiceTemplatesIndexHandler = defineHandler({})

export const patchIpamServiceTemplatesIndexHandler = defineHandler({
  json: WritableServiceTemplateSchema,
  response: ServiceTemplateSchema,
})

export const getIpamServiceTemplatesIdIndexHandler = defineHandler({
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
  response: ServiceTemplateSchema,
})

export const putIpamServiceTemplatesIdIndexHandler = defineHandler({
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
  json: WritableServiceTemplateSchema,
  response: ServiceTemplateSchema,
})

export const deleteIpamServiceTemplatesIdIndexHandler = defineHandler({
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

export const patchIpamServiceTemplatesIdIndexHandler = defineHandler({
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
  json: WritableServiceTemplateSchema,
  response: ServiceTemplateSchema,
})

export const getIpamServicesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      protocol: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      device_id: v.string(),
      device: v.string(),
      virtual_machine_id: v.string(),
      virtual_machine: v.string(),
      ipaddress_id: v.string(),
      ipaddress: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
      protocol__n: v.string(),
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
      device_id__n: v.string(),
      device__n: v.string(),
      virtual_machine_id__n: v.string(),
      virtual_machine__n: v.string(),
      ipaddress_id__n: v.string(),
      ipaddress__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ServiceSchema),
  }),
})

export const putIpamServicesIndexHandler = defineHandler({
  json: WritableServiceSchema,
  response: ServiceSchema,
})

export const postIpamServicesIndexHandler = defineHandler({
  json: WritableServiceSchema,
  response: ServiceSchema,
})

export const deleteIpamServicesIndexHandler = defineHandler({})

export const patchIpamServicesIndexHandler = defineHandler({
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
      min_vid: v.string(),
      max_vid: v.string(),
      description: v.string(),
      scope_id: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      scope_type: v.string(),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      sitegroup: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      site: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      location: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      rack: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      clustergroup: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      cluster: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
      min_vid__n: v.string(),
      min_vid__lte: v.string(),
      min_vid__lt: v.string(),
      min_vid__gte: v.string(),
      min_vid__gt: v.string(),
      max_vid__n: v.string(),
      max_vid__lte: v.string(),
      max_vid__lt: v.string(),
      max_vid__gte: v.string(),
      max_vid__gt: v.string(),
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
      scope_id__n: v.string(),
      scope_id__lte: v.string(),
      scope_id__lt: v.string(),
      scope_id__gte: v.string(),
      scope_id__gt: v.string(),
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
      scope_type__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VLANGroupSchema),
  }),
})

export const putIpamVlanGroupsIndexHandler = defineHandler({
  json: VLANGroupSchema,
  response: VLANGroupSchema,
})

export const postIpamVlanGroupsIndexHandler = defineHandler({
  json: VLANGroupSchema,
  response: VLANGroupSchema,
})

export const deleteIpamVlanGroupsIndexHandler = defineHandler({})

export const patchIpamVlanGroupsIndexHandler = defineHandler({
  json: VLANGroupSchema,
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
  json: VLANGroupSchema,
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
  json: VLANGroupSchema,
  response: VLANGroupSchema,
})

export const getIpamVlanGroupsIdAvailableVlansIndexHandler = defineHandler({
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
  response: v.array(AvailableVLANSchema),
})

export const postIpamVlanGroupsIdAvailableVlansIndexHandler = defineHandler({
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
  json: WritableCreateAvailableVLANSchema,
  response: v.array(VLANSchema),
})

export const getIpamVlansIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      vid: v.string(),
      name: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      region_id: v.string(),
      region: v.string(),
      site_group_id: v.string(),
      site_group: v.string(),
      site_id: v.string(),
      site: v.string(),
      group_id: v.string(),
      group: v.string(),
      role_id: v.string(),
      role: v.string(),
      status: v.string(),
      available_on_device: v.string(),
      available_on_virtualmachine: v.string(),
      l2vpn_id: v.string(),
      l2vpn: v.string(),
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
      name__empty: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      region_id__n: v.string(),
      region__n: v.string(),
      site_group_id__n: v.string(),
      site_group__n: v.string(),
      site_id__n: v.string(),
      site__n: v.string(),
      group_id__n: v.string(),
      group__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
      status__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VLANSchema),
  }),
})

export const putIpamVlansIndexHandler = defineHandler({
  json: WritableVLANSchema,
  response: VLANSchema,
})

export const postIpamVlansIndexHandler = defineHandler({
  json: WritableVLANSchema,
  response: VLANSchema,
})

export const deleteIpamVlansIndexHandler = defineHandler({})

export const patchIpamVlansIndexHandler = defineHandler({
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
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      import_target_id: v.string(),
      import_target: v.string(),
      export_target_id: v.string(),
      export_target: v.string(),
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
      rd__n: v.string(),
      rd__ic: v.string(),
      rd__nic: v.string(),
      rd__iew: v.string(),
      rd__niew: v.string(),
      rd__isw: v.string(),
      rd__nisw: v.string(),
      rd__ie: v.string(),
      rd__nie: v.string(),
      rd__empty: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      import_target_id__n: v.string(),
      import_target__n: v.string(),
      export_target_id__n: v.string(),
      export_target__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VRFSchema),
  }),
})

export const putIpamVrfsIndexHandler = defineHandler({
  json: WritableVRFSchema,
  response: VRFSchema,
})

export const postIpamVrfsIndexHandler = defineHandler({
  json: WritableVRFSchema,
  response: VRFSchema,
})

export const deleteIpamVrfsIndexHandler = defineHandler({})

export const patchIpamVrfsIndexHandler = defineHandler({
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

export const getStatusIndexHandler = defineHandler({})

export const getTenancyContactAssignmentsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      content_type_id: v.string(),
      object_id: v.string(),
      priority: v.string(),
      created: v.string(),
      last_updated: v.string(),
      content_type: v.string(),
      contact_id: v.string(),
      role_id: v.string(),
      role: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      content_type_id__n: v.string(),
      object_id__n: v.string(),
      object_id__lte: v.string(),
      object_id__lt: v.string(),
      object_id__gte: v.string(),
      object_id__gt: v.string(),
      priority__n: v.string(),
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
      content_type__n: v.string(),
      contact_id__n: v.string(),
      role_id__n: v.string(),
      role__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ContactAssignmentSchema),
  }),
})

export const putTenancyContactAssignmentsIndexHandler = defineHandler({
  json: WritableContactAssignmentSchema,
  response: ContactAssignmentSchema,
})

export const postTenancyContactAssignmentsIndexHandler = defineHandler({
  json: WritableContactAssignmentSchema,
  response: ContactAssignmentSchema,
})

export const deleteTenancyContactAssignmentsIndexHandler = defineHandler({})

export const patchTenancyContactAssignmentsIndexHandler = defineHandler({
  json: WritableContactAssignmentSchema,
  response: ContactAssignmentSchema,
})

export const getTenancyContactAssignmentsIdIndexHandler = defineHandler({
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
  response: ContactAssignmentSchema,
})

export const putTenancyContactAssignmentsIdIndexHandler = defineHandler({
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
  json: WritableContactAssignmentSchema,
  response: ContactAssignmentSchema,
})

export const deleteTenancyContactAssignmentsIdIndexHandler = defineHandler({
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

export const patchTenancyContactAssignmentsIdIndexHandler = defineHandler({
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
  json: WritableContactAssignmentSchema,
  response: ContactAssignmentSchema,
})

export const getTenancyContactGroupsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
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
      parent_id__n: v.string(),
      parent__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ContactGroupSchema),
  }),
})

export const putTenancyContactGroupsIndexHandler = defineHandler({
  json: WritableContactGroupSchema,
  response: ContactGroupSchema,
})

export const postTenancyContactGroupsIndexHandler = defineHandler({
  json: WritableContactGroupSchema,
  response: ContactGroupSchema,
})

export const deleteTenancyContactGroupsIndexHandler = defineHandler({})

export const patchTenancyContactGroupsIndexHandler = defineHandler({
  json: WritableContactGroupSchema,
  response: ContactGroupSchema,
})

export const getTenancyContactGroupsIdIndexHandler = defineHandler({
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
  response: ContactGroupSchema,
})

export const putTenancyContactGroupsIdIndexHandler = defineHandler({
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
  json: WritableContactGroupSchema,
  response: ContactGroupSchema,
})

export const deleteTenancyContactGroupsIdIndexHandler = defineHandler({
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

export const patchTenancyContactGroupsIdIndexHandler = defineHandler({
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
  json: WritableContactGroupSchema,
  response: ContactGroupSchema,
})

export const getTenancyContactRolesIndexHandler = defineHandler({
  query: v.partial(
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ContactRoleSchema),
  }),
})

export const putTenancyContactRolesIndexHandler = defineHandler({
  json: ContactRoleSchema,
  response: ContactRoleSchema,
})

export const postTenancyContactRolesIndexHandler = defineHandler({
  json: ContactRoleSchema,
  response: ContactRoleSchema,
})

export const deleteTenancyContactRolesIndexHandler = defineHandler({})

export const patchTenancyContactRolesIndexHandler = defineHandler({
  json: ContactRoleSchema,
  response: ContactRoleSchema,
})

export const getTenancyContactRolesIdIndexHandler = defineHandler({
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
  response: ContactRoleSchema,
})

export const putTenancyContactRolesIdIndexHandler = defineHandler({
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
  json: ContactRoleSchema,
  response: ContactRoleSchema,
})

export const deleteTenancyContactRolesIdIndexHandler = defineHandler({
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

export const patchTenancyContactRolesIdIndexHandler = defineHandler({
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
  json: ContactRoleSchema,
  response: ContactRoleSchema,
})

export const getTenancyContactsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      title: v.string(),
      phone: v.string(),
      email: v.string(),
      address: v.string(),
      link: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      group_id: v.string(),
      group: v.string(),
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
      title__n: v.string(),
      title__ic: v.string(),
      title__nic: v.string(),
      title__iew: v.string(),
      title__niew: v.string(),
      title__isw: v.string(),
      title__nisw: v.string(),
      title__ie: v.string(),
      title__nie: v.string(),
      title__empty: v.string(),
      phone__n: v.string(),
      phone__ic: v.string(),
      phone__nic: v.string(),
      phone__iew: v.string(),
      phone__niew: v.string(),
      phone__isw: v.string(),
      phone__nisw: v.string(),
      phone__ie: v.string(),
      phone__nie: v.string(),
      phone__empty: v.string(),
      email__n: v.string(),
      email__ic: v.string(),
      email__nic: v.string(),
      email__iew: v.string(),
      email__niew: v.string(),
      email__isw: v.string(),
      email__nisw: v.string(),
      email__ie: v.string(),
      email__nie: v.string(),
      email__empty: v.string(),
      address__n: v.string(),
      address__ic: v.string(),
      address__nic: v.string(),
      address__iew: v.string(),
      address__niew: v.string(),
      address__isw: v.string(),
      address__nisw: v.string(),
      address__ie: v.string(),
      address__nie: v.string(),
      address__empty: v.string(),
      link__n: v.string(),
      link__ic: v.string(),
      link__nic: v.string(),
      link__iew: v.string(),
      link__niew: v.string(),
      link__isw: v.string(),
      link__nisw: v.string(),
      link__ie: v.string(),
      link__nie: v.string(),
      link__empty: v.string(),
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
      group_id__n: v.string(),
      group__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ContactSchema),
  }),
})

export const putTenancyContactsIndexHandler = defineHandler({
  json: WritableContactSchema,
  response: ContactSchema,
})

export const postTenancyContactsIndexHandler = defineHandler({
  json: WritableContactSchema,
  response: ContactSchema,
})

export const deleteTenancyContactsIndexHandler = defineHandler({})

export const patchTenancyContactsIndexHandler = defineHandler({
  json: WritableContactSchema,
  response: ContactSchema,
})

export const getTenancyContactsIdIndexHandler = defineHandler({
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
  response: ContactSchema,
})

export const putTenancyContactsIdIndexHandler = defineHandler({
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
  json: WritableContactSchema,
  response: ContactSchema,
})

export const deleteTenancyContactsIdIndexHandler = defineHandler({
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

export const patchTenancyContactsIdIndexHandler = defineHandler({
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
  json: WritableContactSchema,
  response: ContactSchema,
})

export const getTenancyTenantGroupsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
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
      parent_id__n: v.string(),
      parent__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(TenantGroupSchema),
  }),
})

export const putTenancyTenantGroupsIndexHandler = defineHandler({
  json: WritableTenantGroupSchema,
  response: TenantGroupSchema,
})

export const postTenancyTenantGroupsIndexHandler = defineHandler({
  json: WritableTenantGroupSchema,
  response: TenantGroupSchema,
})

export const deleteTenancyTenantGroupsIndexHandler = defineHandler({})

export const patchTenancyTenantGroupsIndexHandler = defineHandler({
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
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      contact: v.string(),
      contact_role: v.string(),
      contact_group: v.string(),
      group_id: v.string(),
      group: v.string(),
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
      group_id__n: v.string(),
      group__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(TenantSchema),
  }),
})

export const putTenancyTenantsIndexHandler = defineHandler({
  json: WritableTenantSchema,
  response: TenantSchema,
})

export const postTenancyTenantsIndexHandler = defineHandler({
  json: WritableTenantSchema,
  response: TenantSchema,
})

export const deleteTenancyTenantsIndexHandler = defineHandler({})

export const patchTenancyTenantsIndexHandler = defineHandler({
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

export const getUsersConfigIndexHandler = defineHandler({})

export const getUsersGroupsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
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
      name__empty: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(GroupSchema),
  }),
})

export const putUsersGroupsIndexHandler = defineHandler({
  json: GroupSchema,
  response: GroupSchema,
})

export const postUsersGroupsIndexHandler = defineHandler({
  json: GroupSchema,
  response: GroupSchema,
})

export const deleteUsersGroupsIndexHandler = defineHandler({})

export const patchUsersGroupsIndexHandler = defineHandler({
  json: GroupSchema,
  response: GroupSchema,
})

export const getUsersGroupsIdIndexHandler = defineHandler({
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
  response: GroupSchema,
})

export const putUsersGroupsIdIndexHandler = defineHandler({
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
  json: GroupSchema,
  response: GroupSchema,
})

export const deleteUsersGroupsIdIndexHandler = defineHandler({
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

export const patchUsersGroupsIdIndexHandler = defineHandler({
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
  json: GroupSchema,
  response: GroupSchema,
})

export const getUsersPermissionsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      enabled: v.string(),
      object_types: v.string(),
      description: v.string(),
      q: v.string(),
      user_id: v.string(),
      user: v.string(),
      group_id: v.string(),
      group: v.string(),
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
      object_types__n: v.string(),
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
      user_id__n: v.string(),
      user__n: v.string(),
      group_id__n: v.string(),
      group__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ObjectPermissionSchema),
  }),
})

export const putUsersPermissionsIndexHandler = defineHandler({
  json: WritableObjectPermissionSchema,
  response: ObjectPermissionSchema,
})

export const postUsersPermissionsIndexHandler = defineHandler({
  json: WritableObjectPermissionSchema,
  response: ObjectPermissionSchema,
})

export const deleteUsersPermissionsIndexHandler = defineHandler({})

export const patchUsersPermissionsIndexHandler = defineHandler({
  json: WritableObjectPermissionSchema,
  response: ObjectPermissionSchema,
})

export const getUsersPermissionsIdIndexHandler = defineHandler({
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
  response: ObjectPermissionSchema,
})

export const putUsersPermissionsIdIndexHandler = defineHandler({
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
  json: WritableObjectPermissionSchema,
  response: ObjectPermissionSchema,
})

export const deleteUsersPermissionsIdIndexHandler = defineHandler({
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

export const patchUsersPermissionsIdIndexHandler = defineHandler({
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
  json: WritableObjectPermissionSchema,
  response: ObjectPermissionSchema,
})

export const getUsersTokensIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      key: v.string(),
      write_enabled: v.string(),
      description: v.string(),
      q: v.string(),
      user_id: v.string(),
      user: v.string(),
      created: v.string(),
      created__gte: v.string(),
      created__lte: v.string(),
      expires: v.string(),
      expires__gte: v.string(),
      expires__lte: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      key__n: v.string(),
      key__ic: v.string(),
      key__nic: v.string(),
      key__iew: v.string(),
      key__niew: v.string(),
      key__isw: v.string(),
      key__nisw: v.string(),
      key__ie: v.string(),
      key__nie: v.string(),
      key__empty: v.string(),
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
      user_id__n: v.string(),
      user__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(TokenSchema),
  }),
})

export const putUsersTokensIndexHandler = defineHandler({
  json: WritableTokenSchema,
  response: TokenSchema,
})

export const postUsersTokensIndexHandler = defineHandler({
  json: WritableTokenSchema,
  response: TokenSchema,
})

export const deleteUsersTokensIndexHandler = defineHandler({})

export const patchUsersTokensIndexHandler = defineHandler({
  json: WritableTokenSchema,
  response: TokenSchema,
})

export const postUsersTokensProvisionIndexHandler = defineHandler({})

export const getUsersTokensIdIndexHandler = defineHandler({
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
  response: TokenSchema,
})

export const putUsersTokensIdIndexHandler = defineHandler({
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
  json: WritableTokenSchema,
  response: TokenSchema,
})

export const deleteUsersTokensIdIndexHandler = defineHandler({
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

export const patchUsersTokensIdIndexHandler = defineHandler({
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
  json: WritableTokenSchema,
  response: TokenSchema,
})

export const getUsersUsersIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      username: v.string(),
      first_name: v.string(),
      last_name: v.string(),
      email: v.string(),
      is_staff: v.string(),
      is_active: v.string(),
      q: v.string(),
      group_id: v.string(),
      group: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      username__n: v.string(),
      username__ic: v.string(),
      username__nic: v.string(),
      username__iew: v.string(),
      username__niew: v.string(),
      username__isw: v.string(),
      username__nisw: v.string(),
      username__ie: v.string(),
      username__nie: v.string(),
      username__empty: v.string(),
      first_name__n: v.string(),
      first_name__ic: v.string(),
      first_name__nic: v.string(),
      first_name__iew: v.string(),
      first_name__niew: v.string(),
      first_name__isw: v.string(),
      first_name__nisw: v.string(),
      first_name__ie: v.string(),
      first_name__nie: v.string(),
      first_name__empty: v.string(),
      last_name__n: v.string(),
      last_name__ic: v.string(),
      last_name__nic: v.string(),
      last_name__iew: v.string(),
      last_name__niew: v.string(),
      last_name__isw: v.string(),
      last_name__nisw: v.string(),
      last_name__ie: v.string(),
      last_name__nie: v.string(),
      last_name__empty: v.string(),
      email__n: v.string(),
      email__ic: v.string(),
      email__nic: v.string(),
      email__iew: v.string(),
      email__niew: v.string(),
      email__isw: v.string(),
      email__nisw: v.string(),
      email__ie: v.string(),
      email__nie: v.string(),
      email__empty: v.string(),
      group_id__n: v.string(),
      group__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(UserSchema),
  }),
})

export const putUsersUsersIndexHandler = defineHandler({
  json: WritableUserSchema,
  response: UserSchema,
})

export const postUsersUsersIndexHandler = defineHandler({
  json: WritableUserSchema,
  response: UserSchema,
})

export const deleteUsersUsersIndexHandler = defineHandler({})

export const patchUsersUsersIndexHandler = defineHandler({
  json: WritableUserSchema,
  response: UserSchema,
})

export const getUsersUsersIdIndexHandler = defineHandler({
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
  response: UserSchema,
})

export const putUsersUsersIdIndexHandler = defineHandler({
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
  json: WritableUserSchema,
  response: UserSchema,
})

export const deleteUsersUsersIdIndexHandler = defineHandler({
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

export const patchUsersUsersIdIndexHandler = defineHandler({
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
  json: WritableUserSchema,
  response: UserSchema,
})

export const getVirtualizationClusterGroupsIndexHandler = defineHandler({
  query: v.partial(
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ClusterGroupSchema),
  }),
})

export const putVirtualizationClusterGroupsIndexHandler = defineHandler({
  json: ClusterGroupSchema,
  response: ClusterGroupSchema,
})

export const postVirtualizationClusterGroupsIndexHandler = defineHandler({
  json: ClusterGroupSchema,
  response: ClusterGroupSchema,
})

export const deleteVirtualizationClusterGroupsIndexHandler = defineHandler({})

export const patchVirtualizationClusterGroupsIndexHandler = defineHandler({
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ClusterTypeSchema),
  }),
})

export const putVirtualizationClusterTypesIndexHandler = defineHandler({
  json: ClusterTypeSchema,
  response: ClusterTypeSchema,
})

export const postVirtualizationClusterTypesIndexHandler = defineHandler({
  json: ClusterTypeSchema,
  response: ClusterTypeSchema,
})

export const deleteVirtualizationClusterTypesIndexHandler = defineHandler({})

export const patchVirtualizationClusterTypesIndexHandler = defineHandler({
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(ClusterSchema),
  }),
})

export const putVirtualizationClustersIndexHandler = defineHandler({
  json: WritableClusterSchema,
  response: ClusterSchema,
})

export const postVirtualizationClustersIndexHandler = defineHandler({
  json: WritableClusterSchema,
  response: ClusterSchema,
})

export const deleteVirtualizationClustersIndexHandler = defineHandler({})

export const patchVirtualizationClustersIndexHandler = defineHandler({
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VMInterfaceSchema),
  }),
})

export const putVirtualizationInterfacesIndexHandler = defineHandler({
  json: WritableVMInterfaceSchema,
  response: VMInterfaceSchema,
})

export const postVirtualizationInterfacesIndexHandler = defineHandler({
  json: WritableVMInterfaceSchema,
  response: VMInterfaceSchema,
})

export const deleteVirtualizationInterfacesIndexHandler = defineHandler({})

export const patchVirtualizationInterfacesIndexHandler = defineHandler({
  json: WritableVMInterfaceSchema,
  response: VMInterfaceSchema,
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
  response: VMInterfaceSchema,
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
  json: WritableVMInterfaceSchema,
  response: VMInterfaceSchema,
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
  json: WritableVMInterfaceSchema,
  response: VMInterfaceSchema,
})

export const getVirtualizationVirtualMachinesIndexHandler = defineHandler({
  query: v.partial(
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(VirtualMachineWithConfigContextSchema),
  }),
})

export const putVirtualizationVirtualMachinesIndexHandler = defineHandler({
  json: WritableVirtualMachineWithConfigContextSchema,
  response: VirtualMachineWithConfigContextSchema,
})

export const postVirtualizationVirtualMachinesIndexHandler = defineHandler({
  json: WritableVirtualMachineWithConfigContextSchema,
  response: VirtualMachineWithConfigContextSchema,
})

export const deleteVirtualizationVirtualMachinesIndexHandler = defineHandler({})

export const patchVirtualizationVirtualMachinesIndexHandler = defineHandler({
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

export const getWirelessWirelessLanGroupsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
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
      parent_id__n: v.string(),
      parent__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(WirelessLANGroupSchema),
  }),
})

export const putWirelessWirelessLanGroupsIndexHandler = defineHandler({
  json: WritableWirelessLANGroupSchema,
  response: WirelessLANGroupSchema,
})

export const postWirelessWirelessLanGroupsIndexHandler = defineHandler({
  json: WritableWirelessLANGroupSchema,
  response: WirelessLANGroupSchema,
})

export const deleteWirelessWirelessLanGroupsIndexHandler = defineHandler({})

export const patchWirelessWirelessLanGroupsIndexHandler = defineHandler({
  json: WritableWirelessLANGroupSchema,
  response: WirelessLANGroupSchema,
})

export const getWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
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
  response: WirelessLANGroupSchema,
})

export const putWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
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
  json: WritableWirelessLANGroupSchema,
  response: WirelessLANGroupSchema,
})

export const deleteWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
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

export const patchWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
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
  json: WritableWirelessLANGroupSchema,
  response: WirelessLANGroupSchema,
})

export const getWirelessWirelessLansIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      ssid: v.string(),
      auth_psk: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      group_id: v.string(),
      group: v.string(),
      status: v.string(),
      vlan_id: v.string(),
      auth_type: v.string(),
      auth_cipher: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      ssid__n: v.string(),
      ssid__ic: v.string(),
      ssid__nic: v.string(),
      ssid__iew: v.string(),
      ssid__niew: v.string(),
      ssid__isw: v.string(),
      ssid__nisw: v.string(),
      ssid__ie: v.string(),
      ssid__nie: v.string(),
      ssid__empty: v.string(),
      auth_psk__n: v.string(),
      auth_psk__ic: v.string(),
      auth_psk__nic: v.string(),
      auth_psk__iew: v.string(),
      auth_psk__niew: v.string(),
      auth_psk__isw: v.string(),
      auth_psk__nisw: v.string(),
      auth_psk__ie: v.string(),
      auth_psk__nie: v.string(),
      auth_psk__empty: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      group_id__n: v.string(),
      group__n: v.string(),
      status__n: v.string(),
      vlan_id__n: v.string(),
      auth_type__n: v.string(),
      auth_cipher__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(WirelessLANSchema),
  }),
})

export const putWirelessWirelessLansIndexHandler = defineHandler({
  json: WritableWirelessLANSchema,
  response: WirelessLANSchema,
})

export const postWirelessWirelessLansIndexHandler = defineHandler({
  json: WritableWirelessLANSchema,
  response: WirelessLANSchema,
})

export const deleteWirelessWirelessLansIndexHandler = defineHandler({})

export const patchWirelessWirelessLansIndexHandler = defineHandler({
  json: WritableWirelessLANSchema,
  response: WirelessLANSchema,
})

export const getWirelessWirelessLansIdIndexHandler = defineHandler({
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
  response: WirelessLANSchema,
})

export const putWirelessWirelessLansIdIndexHandler = defineHandler({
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
  json: WritableWirelessLANSchema,
  response: WirelessLANSchema,
})

export const deleteWirelessWirelessLansIdIndexHandler = defineHandler({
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

export const patchWirelessWirelessLansIdIndexHandler = defineHandler({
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
  json: WritableWirelessLANSchema,
  response: WirelessLANSchema,
})

export const getWirelessWirelessLinksIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      ssid: v.string(),
      auth_psk: v.string(),
      description: v.string(),
      created: v.string(),
      last_updated: v.string(),
      q: v.string(),
      tag: v.string(),
      tenant_group_id: v.string(),
      tenant_group: v.string(),
      tenant_id: v.string(),
      tenant: v.string(),
      interface_a_id: v.string(),
      interface_b_id: v.string(),
      status: v.string(),
      auth_type: v.string(),
      auth_cipher: v.string(),
      id__n: v.string(),
      id__lte: v.string(),
      id__lt: v.string(),
      id__gte: v.string(),
      id__gt: v.string(),
      ssid__n: v.string(),
      ssid__ic: v.string(),
      ssid__nic: v.string(),
      ssid__iew: v.string(),
      ssid__niew: v.string(),
      ssid__isw: v.string(),
      ssid__nisw: v.string(),
      ssid__ie: v.string(),
      ssid__nie: v.string(),
      ssid__empty: v.string(),
      auth_psk__n: v.string(),
      auth_psk__ic: v.string(),
      auth_psk__nic: v.string(),
      auth_psk__iew: v.string(),
      auth_psk__niew: v.string(),
      auth_psk__isw: v.string(),
      auth_psk__nisw: v.string(),
      auth_psk__ie: v.string(),
      auth_psk__nie: v.string(),
      auth_psk__empty: v.string(),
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
      tenant_group_id__n: v.string(),
      tenant_group__n: v.string(),
      tenant_id__n: v.string(),
      tenant__n: v.string(),
      interface_a_id__n: v.string(),
      interface_a_id__lte: v.string(),
      interface_a_id__lt: v.string(),
      interface_a_id__gte: v.string(),
      interface_a_id__gt: v.string(),
      interface_b_id__n: v.string(),
      interface_b_id__lte: v.string(),
      interface_b_id__lt: v.string(),
      interface_b_id__gte: v.string(),
      interface_b_id__gt: v.string(),
      status__n: v.string(),
      auth_type__n: v.string(),
      auth_cipher__n: v.string(),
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
  response: v.object({
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    results: v.array(WirelessLinkSchema),
  }),
})

export const putWirelessWirelessLinksIndexHandler = defineHandler({
  json: WritableWirelessLinkSchema,
  response: WirelessLinkSchema,
})

export const postWirelessWirelessLinksIndexHandler = defineHandler({
  json: WritableWirelessLinkSchema,
  response: WirelessLinkSchema,
})

export const deleteWirelessWirelessLinksIndexHandler = defineHandler({})

export const patchWirelessWirelessLinksIndexHandler = defineHandler({
  json: WritableWirelessLinkSchema,
  response: WirelessLinkSchema,
})

export const getWirelessWirelessLinksIdIndexHandler = defineHandler({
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
  response: WirelessLinkSchema,
})

export const putWirelessWirelessLinksIdIndexHandler = defineHandler({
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
  json: WritableWirelessLinkSchema,
  response: WirelessLinkSchema,
})

export const deleteWirelessWirelessLinksIdIndexHandler = defineHandler({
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

export const patchWirelessWirelessLinksIdIndexHandler = defineHandler({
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
  json: WritableWirelessLinkSchema,
  response: WirelessLinkSchema,
})
