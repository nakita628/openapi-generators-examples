import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const NestedTagSchema = v.pipe(
  v.object({
    color: v.optional(
      v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedTag' }),
)

export type NestedTag = v.InferOutput<typeof NestedTagSchema>

export const NestedTenantSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedTenant' }),
)

export type NestedTenant = v.InferOutput<typeof NestedTenantSchema>

export const ASNSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ASN' }),
)

export type ASN = v.InferOutput<typeof ASNSchema>

export const NestedRIRSchema = v.pipe(
  v.object({
    aggregate_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedRIR' }),
)

export type NestedRIR = v.InferOutput<typeof NestedRIRSchema>

export const AggregateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Aggregate' }),
)

export type Aggregate = v.InferOutput<typeof AggregateSchema>

export const NestedVRFSchema = v.pipe(
  v.nullable(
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
  ),
  v.metadata({ ref: 'NestedVRF' }),
)

export type NestedVRF = v.InferOutput<typeof NestedVRFSchema>

export const AvailableIPSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      family: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      vrf: NestedVRFSchema,
    }),
  ),
  v.metadata({ ref: 'AvailableIP' }),
)

export type AvailableIP = v.InferOutput<typeof AvailableIPSchema>

export const AvailablePrefixSchema = v.pipe(
  v.partial(
    v.object({
      family: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      prefix: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      vrf: NestedVRFSchema,
    }),
  ),
  v.metadata({ ref: 'AvailablePrefix' }),
)

export type AvailablePrefix = v.InferOutput<typeof AvailablePrefixSchema>

export const NestedVLANGroupSchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedVLANGroup' }),
)

export type NestedVLANGroup = v.InferOutput<typeof NestedVLANGroupSchema>

export const AvailableVLANSchema = v.pipe(
  v.partial(
    v.object({
      group: NestedVLANGroupSchema,
      vid: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'AvailableVLAN' }),
)

export type AvailableVLAN = v.InferOutput<typeof AvailableVLANSchema>

export const GenericObjectSchema = v.pipe(
  v.object({
    object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
    object_id: v.pipe(v.number(), v.integer()),
    object_type: v.string(),
  }),
  v.metadata({ ref: 'GenericObject' }),
)

export type GenericObject = v.InferOutput<typeof GenericObjectSchema>

export const CableSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Cable' }),
)

export type Cable = v.InferOutput<typeof CableSchema>

export const CableTerminationSchema = v.pipe(
  v.object({
    cable: v.pipe(v.number(), v.integer()),
    cable_end: v.picklist(['A', 'B']),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    termination: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
    termination_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
    termination_type: v.string(),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'CableTermination' }),
)

export type CableTermination = v.InferOutput<typeof CableTerminationSchema>

export const NestedProviderSchema = v.pipe(
  v.object({
    circuit_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedProvider' }),
)

export type NestedProvider = v.InferOutput<typeof NestedProviderSchema>

export const NestedProviderNetworkSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedProviderNetwork' }),
)

export type NestedProviderNetwork = v.InferOutput<typeof NestedProviderNetworkSchema>

export const NestedSiteSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedSite' }),
)

export type NestedSite = v.InferOutput<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CircuitCircuitTermination' }),
)

export type CircuitCircuitTermination = v.InferOutput<typeof CircuitCircuitTerminationSchema>

export const NestedCircuitTypeSchema = v.pipe(
  v.object({
    circuit_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedCircuitType' }),
)

export type NestedCircuitType = v.InferOutput<typeof NestedCircuitTypeSchema>

export const CircuitSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Circuit' }),
)

export type Circuit = v.InferOutput<typeof CircuitSchema>

export const NestedCableSchema = v.pipe(
  v.partial(
    v.object({
      display: v.pipe(v.string(), v.metadata({ readOnly: true })),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      label: v.pipe(v.string(), v.maxCodePoints(100)),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'NestedCable' }),
)

export type NestedCable = v.InferOutput<typeof NestedCableSchema>

export const NestedCircuitSchema = v.pipe(
  v.object({
    cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedCircuit' }),
)

export type NestedCircuit = v.InferOutput<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CircuitTermination' }),
)

export type CircuitTermination = v.InferOutput<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CircuitType' }),
)

export type CircuitType = v.InferOutput<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = v.pipe(
  v.object({
    cluster_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedClusterGroup' }),
)

export type NestedClusterGroup = v.InferOutput<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = v.pipe(
  v.object({
    cluster_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedClusterType' }),
)

export type NestedClusterType = v.InferOutput<typeof NestedClusterTypeSchema>

export const ClusterSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Cluster' }),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const ClusterGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ClusterGroup' }),
)

export type ClusterGroup = v.InferOutput<typeof ClusterGroupSchema>

export const ClusterTypeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ClusterType' }),
)

export type ClusterType = v.InferOutput<typeof ClusterTypeSchema>

export const ModuleNestedModuleBaySchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'ModuleNestedModuleBay' }),
)

export type ModuleNestedModuleBay = v.InferOutput<typeof ModuleNestedModuleBaySchema>

export const ComponentNestedModuleSchema = v.pipe(
  v.nullable(
    v.object({
      device: v.pipe(v.number(), v.integer()),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      module_bay: v.optional(ModuleNestedModuleBaySchema),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'ComponentNestedModule' }),
)

export type ComponentNestedModule = v.InferOutput<typeof ComponentNestedModuleSchema>

export const NestedClusterSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtualmachine_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  ),
  v.metadata({ ref: 'NestedCluster' }),
)

export type NestedCluster = v.InferOutput<typeof NestedClusterSchema>

export const NestedManufacturerSchema = v.pipe(
  v.object({
    devicetype_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedManufacturer' }),
)

export type NestedManufacturer = v.InferOutput<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = v.pipe(
  v.object({
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    manufacturer: v.optional(NestedManufacturerSchema),
    model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedDeviceType' }),
)

export type NestedDeviceType = v.InferOutput<typeof NestedDeviceTypeSchema>

export const NestedLocationSchema = v.pipe(
  v.nullable(
    v.object({
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      rack_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedLocation' }),
)

export type NestedLocation = v.InferOutput<typeof NestedLocationSchema>

export const NestedPlatformSchema = v.pipe(
  v.nullable(
    v.object({
      device_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtualmachine_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  ),
  v.metadata({ ref: 'NestedPlatform' }),
)

export type NestedPlatform = v.InferOutput<typeof NestedPlatformSchema>

export const NestedRegionSchema = v.pipe(
  v.nullable(
    v.object({
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      site_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedRegion' }),
)

export type NestedRegion = v.InferOutput<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = v.pipe(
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
  v.metadata({ ref: 'NestedDeviceRole' }),
)

export type NestedDeviceRole = v.InferOutput<typeof NestedDeviceRoleSchema>

export const NestedSiteGroupSchema = v.pipe(
  v.nullable(
    v.object({
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      site_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedSiteGroup' }),
)

export type NestedSiteGroup = v.InferOutput<typeof NestedSiteGroupSchema>

export const NestedTenantGroupSchema = v.pipe(
  v.object({
    _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    tenant_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedTenantGroup' }),
)

export type NestedTenantGroup = v.InferOutput<typeof NestedTenantGroupSchema>

export const ConfigContextSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConfigContext' }),
)

export type ConfigContext = v.InferOutput<typeof ConfigContextSchema>

export const NestedDeviceSchema = v.pipe(
  v.partial(
    v.object({
      display: v.pipe(v.string(), v.metadata({ readOnly: true })),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'NestedDevice' }),
)

export type NestedDevice = v.InferOutput<typeof NestedDeviceSchema>

export const ConsolePortSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConsolePort' }),
)

export type ConsolePort = v.InferOutput<typeof ConsolePortSchema>

export const NestedModuleTypeSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      manufacturer: v.optional(NestedManufacturerSchema),
      model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedModuleType' }),
)

export type NestedModuleType = v.InferOutput<typeof NestedModuleTypeSchema>

export const ConsolePortTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConsolePortTemplate' }),
)

export type ConsolePortTemplate = v.InferOutput<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConsoleServerPort' }),
)

export type ConsoleServerPort = v.InferOutput<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConsoleServerPortTemplate' }),
)

export type ConsoleServerPortTemplate = v.InferOutput<typeof ConsoleServerPortTemplateSchema>

export const NestedContactGroupSchema = v.pipe(
  v.nullable(
    v.object({
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      contact_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedContactGroup' }),
)

export type NestedContactGroup = v.InferOutput<typeof NestedContactGroupSchema>

export const ContactSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const NestedContactSchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedContact' }),
)

export type NestedContact = v.InferOutput<typeof NestedContactSchema>

export const NestedContactRoleSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedContactRole' }),
)

export type NestedContactRole = v.InferOutput<typeof NestedContactRoleSchema>

export const ContactAssignmentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ContactAssignment' }),
)

export type ContactAssignment = v.InferOutput<typeof ContactAssignmentSchema>

export const ContactGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ContactGroup' }),
)

export type ContactGroup = v.InferOutput<typeof ContactGroupSchema>

export const ContactRoleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ContactRole' }),
)

export type ContactRole = v.InferOutput<typeof ContactRoleSchema>

export const ContentTypeSchema = v.pipe(
  v.object({
    app_label: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'ContentType' }),
)

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const CustomFieldSchema = v.pipe(
  v.object({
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
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Maximum allowed value (for numeric fields)'),
      ),
    ),
    validation_minimum: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
  }),
  v.metadata({ ref: 'CustomField' }),
)

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const CustomLinkSchema = v.pipe(
  v.object({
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
        v.description(
          'The class of the first link in a group will be used for the dropdown button',
        ),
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
    new_window: v.optional(
      v.pipe(v.boolean(), v.description('Force link to open in a new window')),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  }),
  v.metadata({ ref: 'CustomLink' }),
)

export type CustomLink = v.InferOutput<typeof CustomLinkSchema>

export const NestedIPAddressSchema = v.pipe(
  v.object({
    address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    family: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedIPAddress' }),
)

export type NestedIPAddress = v.InferOutput<typeof NestedIPAddressSchema>

export const NestedRackSchema = v.pipe(
  v.nullable(
    v.object({
      device_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedRack' }),
)

export type NestedRack = v.InferOutput<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = v.pipe(
  v.nullable(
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
  ),
  v.metadata({ ref: 'NestedVirtualChassis' }),
)

export type NestedVirtualChassis = v.InferOutput<typeof NestedVirtualChassisSchema>

export const DeviceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceBaySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeviceBay' }),
)

export type DeviceBay = v.InferOutput<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeviceBayTemplate' }),
)

export type DeviceBayTemplate = v.InferOutput<typeof DeviceBayTemplateSchema>

export const DeviceNAPALMSchema = v.pipe(
  v.object({ method: v.object({}) }),
  v.metadata({ ref: 'DeviceNAPALM' }),
)

export type DeviceNAPALM = v.InferOutput<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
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
  }),
  v.metadata({ ref: 'DeviceRole' }),
)

export type DeviceRole = v.InferOutput<typeof DeviceRoleSchema>

export const DeviceTypeSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'DeviceType' }),
)

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeviceWithConfigContext' }),
)

export type DeviceWithConfigContext = v.InferOutput<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ExportTemplate' }),
)

export type ExportTemplate = v.InferOutput<typeof ExportTemplateSchema>

export const FHRPGroupSchema = v.pipe(
  v.object({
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
    ip_addresses: v.optional(
      v.pipe(v.array(NestedIPAddressSchema), v.metadata({ readOnly: true })),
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
    name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    protocol: v.picklist(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
    tags: v.optional(v.array(NestedTagSchema)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'FHRPGroup' }),
)

export type FHRPGroup = v.InferOutput<typeof FHRPGroupSchema>

export const NestedFHRPGroupSchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    group_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    protocol: v.picklist(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedFHRPGroup' }),
)

export type NestedFHRPGroup = v.InferOutput<typeof NestedFHRPGroupSchema>

export const FHRPGroupAssignmentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'FHRPGroupAssignment' }),
)

export type FHRPGroupAssignment = v.InferOutput<typeof FHRPGroupAssignmentSchema>

export const FrontPortRearPortSchema = v.pipe(
  v.object({
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    label: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'FrontPortRearPort' }),
)

export type FrontPortRearPort = v.InferOutput<typeof FrontPortRearPortSchema>

export const FrontPortSchema = v.pipe(
  v.object({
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
    rear_port_position: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
    ),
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
  }),
  v.metadata({ ref: 'FrontPort' }),
)

export type FrontPort = v.InferOutput<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = v.pipe(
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
  v.metadata({ ref: 'NestedRearPortTemplate' }),
)

export type NestedRearPortTemplate = v.InferOutput<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = v.pipe(
  v.object({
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
    rear_port_position: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
    ),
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
  }),
  v.metadata({ ref: 'FrontPortTemplate' }),
)

export type FrontPortTemplate = v.InferOutput<typeof FrontPortTemplateSchema>

export const GroupSchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    user_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const IPAddressSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'IPAddress' }),
)

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const IPNetworkSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'IPNetwork' }))

export type IPNetwork = v.InferOutput<typeof IPNetworkSchema>

export const NestedRoleSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vlan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  ),
  v.metadata({ ref: 'NestedRole' }),
)

export type NestedRole = v.InferOutput<typeof NestedRoleSchema>

export const IPRangeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'IPRange' }),
)

export type IPRange = v.InferOutput<typeof IPRangeSchema>

export const ImageAttachmentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ImageAttachment' }),
)

export type ImageAttachment = v.InferOutput<typeof ImageAttachmentSchema>

export const NestedInterfaceSchema = v.pipe(
  v.nullable(
    v.object({
      _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      cable: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      device: v.optional(NestedDeviceSchema),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedInterface' }),
)

export type NestedInterface = v.InferOutput<typeof NestedInterfaceSchema>

export const NestedL2VPNSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'NestedL2VPN' }),
)

export type NestedL2VPN = v.InferOutput<typeof NestedL2VPNSchema>

export const NestedL2VPNTerminationSchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    l2vpn: NestedL2VPNSchema,
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedL2VPNTermination' }),
)

export type NestedL2VPNTermination = v.InferOutput<typeof NestedL2VPNTerminationSchema>

export const NestedVLANSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
    }),
  ),
  v.metadata({ ref: 'NestedVLAN' }),
)

export type NestedVLAN = v.InferOutput<typeof NestedVLANSchema>

export const NestedVirtualDeviceContextSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'NestedVirtualDeviceContext' }),
)

export type NestedVirtualDeviceContext = v.InferOutput<typeof NestedVirtualDeviceContextSchema>

export const NestedWirelessLANSchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    ssid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedWirelessLAN' }),
)

export type NestedWirelessLAN = v.InferOutput<typeof NestedWirelessLANSchema>

export const NestedWirelessLinkSchema = v.pipe(
  v.partial(
    v.object({
      display: v.pipe(v.string(), v.metadata({ readOnly: true })),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ssid: v.pipe(v.string(), v.maxCodePoints(32)),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'NestedWirelessLink' }),
)

export type NestedWirelessLink = v.InferOutput<typeof NestedWirelessLinkSchema>

export const InterfaceSchema = v.pipe(
  v.object({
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
    tx_power: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127))),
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
  }),
  v.metadata({ ref: 'Interface' }),
)

export type Interface = v.InferOutput<typeof InterfaceSchema>

export const InterfaceTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'InterfaceTemplate' }),
)

export type InterfaceTemplate = v.InferOutput<typeof InterfaceTemplateSchema>

export const NestedInventoryItemRoleSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      inventoryitem_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedInventoryItemRole' }),
)

export type NestedInventoryItemRole = v.InferOutput<typeof NestedInventoryItemRoleSchema>

export const InventoryItemSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'InventoryItem' }),
)

export type InventoryItem = v.InferOutput<typeof InventoryItemSchema>

export const InventoryItemRoleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'InventoryItemRole' }),
)

export type InventoryItemRole = v.InferOutput<typeof InventoryItemRoleSchema>

export const InventoryItemTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'InventoryItemTemplate' }),
)

export type InventoryItemTemplate = v.InferOutput<typeof InventoryItemTemplateSchema>

export const NestedUserSchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    username: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
      v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
    ),
  }),
  v.metadata({ ref: 'NestedUser' }),
)

export type NestedUser = v.InferOutput<typeof NestedUserSchema>

export const JobResultSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'JobResult' }),
)

export type JobResult = v.InferOutput<typeof JobResultSchema>

export const JournalEntrySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'JournalEntry' }),
)

export type JournalEntry = v.InferOutput<typeof JournalEntrySchema>

export const NestedRouteTargetSchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(21)),
      v.description('Route target value (formatted in accordance with RFC 4360)'),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedRouteTarget' }),
)

export type NestedRouteTarget = v.InferOutput<typeof NestedRouteTargetSchema>

export const L2VPNSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'L2VPN' }),
)

export type L2VPN = v.InferOutput<typeof L2VPNSchema>

export const L2VPNTerminationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'L2VPNTermination' }),
)

export type L2VPNTermination = v.InferOutput<typeof L2VPNTerminationSchema>

export const LocationSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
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
  }),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ManufacturerSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Manufacturer' }),
)

export type Manufacturer = v.InferOutput<typeof ManufacturerSchema>

export const NestedModuleSchema = v.pipe(
  v.partial(
    v.object({
      device: NestedDeviceSchema,
      display: v.pipe(v.string(), v.metadata({ readOnly: true })),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      module_bay: ModuleNestedModuleBaySchema,
      module_type: NestedModuleTypeSchema,
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'NestedModule' }),
)

export type NestedModule = v.InferOutput<typeof NestedModuleSchema>

export const NestedModuleBaySchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    module: v.optional(NestedModuleSchema),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedModuleBay' }),
)

export type NestedModuleBay = v.InferOutput<typeof NestedModuleBaySchema>

export const ModuleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Module' }),
)

export type Module = v.InferOutput<typeof ModuleSchema>

export const ModuleBayNestedModuleSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        display: v.pipe(v.string(), v.metadata({ readOnly: true })),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        serial: v.pipe(v.string(), v.maxCodePoints(50)),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  ),
  v.metadata({ ref: 'ModuleBayNestedModule' }),
)

export type ModuleBayNestedModule = v.InferOutput<typeof ModuleBayNestedModuleSchema>

export const ModuleBaySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ModuleBay' }),
)

export type ModuleBay = v.InferOutput<typeof ModuleBaySchema>

export const ModuleBayTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ModuleBayTemplate' }),
)

export type ModuleBayTemplate = v.InferOutput<typeof ModuleBayTemplateSchema>

export const ModuleTypeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ModuleType' }),
)

export type ModuleType = v.InferOutput<typeof ModuleTypeSchema>

export const NestedASNSchema = v.pipe(
  v.object({
    asn: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
      v.description('32-bit autonomous system number'),
    ),
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedASN' }),
)

export type NestedASN = v.InferOutput<typeof NestedASNSchema>

export const NestedGroupSchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedGroup' }),
)

export type NestedGroup = v.InferOutput<typeof NestedGroupSchema>

export const NestedPowerPanelSchema = v.pipe(
  v.object({
    display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    powerfeed_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'NestedPowerPanel' }),
)

export type NestedPowerPanel = v.InferOutput<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = v.pipe(
  v.nullable(
    v.object({
      _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      cable: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      device: v.optional(NestedDeviceSchema),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedPowerPort' }),
)

export type NestedPowerPort = v.InferOutput<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = v.pipe(
  v.nullable(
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
  ),
  v.metadata({ ref: 'NestedPowerPortTemplate' }),
)

export type NestedPowerPortTemplate = v.InferOutput<typeof NestedPowerPortTemplateSchema>

export const NestedRackRoleSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      rack_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedRackRole' }),
)

export type NestedRackRole = v.InferOutput<typeof NestedRackRoleSchema>

export const NestedVirtualMachineSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  ),
  v.metadata({ ref: 'NestedVirtualMachine' }),
)

export type NestedVirtualMachine = v.InferOutput<typeof NestedVirtualMachineSchema>

export const NestedVMInterfaceSchema = v.pipe(
  v.nullable(
    v.object({
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtual_machine: v.optional(NestedVirtualMachineSchema),
    }),
  ),
  v.metadata({ ref: 'NestedVMInterface' }),
)

export type NestedVMInterface = v.InferOutput<typeof NestedVMInterfaceSchema>

export const NestedWirelessLANGroupSchema = v.pipe(
  v.nullable(
    v.object({
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      wirelesslan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  ),
  v.metadata({ ref: 'NestedWirelessLANGroup' }),
)

export type NestedWirelessLANGroup = v.InferOutput<typeof NestedWirelessLANGroupSchema>

export const ObjectChangeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ObjectChange' }),
)

export type ObjectChange = v.InferOutput<typeof ObjectChangeSchema>

export const ObjectPermissionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ObjectPermission' }),
)

export type ObjectPermission = v.InferOutput<typeof ObjectPermissionSchema>

export const PlatformSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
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
    manufacturer: v.optional(NestedManufacturerSchema),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    napalm_args: v.optional(
      v.pipe(
        v.nullable(v.object({})),
        v.description(
          'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
        ),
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
  }),
  v.metadata({ ref: 'Platform' }),
)

export type Platform = v.InferOutput<typeof PlatformSchema>

export const PowerFeedSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PowerFeed' }),
)

export type PowerFeed = v.InferOutput<typeof PowerFeedSchema>

export const PowerOutletSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PowerOutlet' }),
)

export type PowerOutlet = v.InferOutput<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PowerOutletTemplate' }),
)

export type PowerOutletTemplate = v.InferOutput<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PowerPanel' }),
)

export type PowerPanel = v.InferOutput<typeof PowerPanelSchema>

export const PowerPortSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PowerPort' }),
)

export type PowerPort = v.InferOutput<typeof PowerPortSchema>

export const PowerPortTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PowerPortTemplate' }),
)

export type PowerPortTemplate = v.InferOutput<typeof PowerPortTemplateSchema>

export const PrefixSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('All IP addresses within this prefix are considered usable'),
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
  }),
  v.metadata({ ref: 'Prefix' }),
)

export type Prefix = v.InferOutput<typeof PrefixSchema>

export const PrefixLengthSchema = v.pipe(
  v.object({ prefix_length: v.pipe(v.number(), v.integer()) }),
  v.metadata({ ref: 'PrefixLength' }),
)

export type PrefixLength = v.InferOutput<typeof PrefixLengthSchema>

export const ProviderSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Provider' }),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const ProviderNetworkSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ProviderNetwork' }),
)

export type ProviderNetwork = v.InferOutput<typeof ProviderNetworkSchema>

export const RIRSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RIR' }),
)

export type RIR = v.InferOutput<typeof RIRSchema>

export const RackSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Rack' }),
)

export type Rack = v.InferOutput<typeof RackSchema>

export const RackReservationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RackReservation' }),
)

export type RackReservation = v.InferOutput<typeof RackReservationSchema>

export const RackRoleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RackRole' }),
)

export type RackRole = v.InferOutput<typeof RackRoleSchema>

export const RackUnitSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RackUnit' }),
)

export type RackUnit = v.InferOutput<typeof RackUnitSchema>

export const RearPortSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RearPort' }),
)

export type RearPort = v.InferOutput<typeof RearPortSchema>

export const RearPortTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RearPortTemplate' }),
)

export type RearPortTemplate = v.InferOutput<typeof RearPortTemplateSchema>

export const RegionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Region' }),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const RoleSchema = v.pipe(
  v.object({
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
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    tags: v.optional(v.array(NestedTagSchema)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  }),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const RouteTargetSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RouteTarget' }),
)

export type RouteTarget = v.InferOutput<typeof RouteTargetSchema>

export const SavedFilterSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SavedFilter' }),
)

export type SavedFilter = v.InferOutput<typeof SavedFilterSchema>

export const ServiceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const ServiceTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ServiceTemplate' }),
)

export type ServiceTemplate = v.InferOutput<typeof ServiceTemplateSchema>

export const SiteSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
    latitude: v.optional(
      v.pipe(v.nullable(v.number()), v.description('GPS coordinate (latitude)')),
    ),
    longitude: v.optional(
      v.pipe(v.nullable(v.number()), v.description('GPS coordinate (longitude)')),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Site' }),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const SiteGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SiteGroup' }),
)

export type SiteGroup = v.InferOutput<typeof SiteGroupSchema>

export const TagSchema = v.pipe(
  v.object({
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
    tagged_items: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TenantSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'Tenant' }),
)

export type Tenant = v.InferOutput<typeof TenantSchema>

export const TenantGroupSchema = v.pipe(
  v.object({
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
    tenant_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'TenantGroup' }),
)

export type TenantGroup = v.InferOutput<typeof TenantGroupSchema>

export const TokenSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const UserSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Designates whether the user can log into this admin site.'),
      ),
    ),
    last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
    password: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    username: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
      v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
    ),
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const VLANSchema = v.pipe(
  v.object({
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
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'VLAN' }),
)

export type VLAN = v.InferOutput<typeof VLANSchema>

export const VLANGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'VLANGroup' }),
)

export type VLANGroup = v.InferOutput<typeof VLANGroupSchema>

export const VMInterfaceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'VMInterface' }),
)

export type VMInterface = v.InferOutput<typeof VMInterfaceSchema>

export const VRFSchema = v.pipe(
  v.object({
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
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    rd: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
        v.description('Unique route distinguisher (as defined in RFC 4364)'),
      ),
    ),
    tags: v.optional(v.array(NestedTagSchema)),
    tenant: v.optional(NestedTenantSchema),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'VRF' }),
)

export type VRF = v.InferOutput<typeof VRFSchema>

export const VirtualChassisSchema = v.pipe(
  v.object({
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
    member_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    tags: v.optional(v.array(NestedTagSchema)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'VirtualChassis' }),
)

export type VirtualChassis = v.InferOutput<typeof VirtualChassisSchema>

export const VirtualDeviceContextSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'VirtualDeviceContext' }),
)

export type VirtualDeviceContext = v.InferOutput<typeof VirtualDeviceContextSchema>

export const VirtualMachineWithConfigContextSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'VirtualMachineWithConfigContext' }),
)

export type VirtualMachineWithConfigContext = v.InferOutput<
  typeof VirtualMachineWithConfigContextSchema
>

export const WebhookSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WirelessLANSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WirelessLAN' }),
)

export type WirelessLAN = v.InferOutput<typeof WirelessLANSchema>

export const WirelessLANGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WirelessLANGroup' }),
)

export type WirelessLANGroup = v.InferOutput<typeof WirelessLANGroupSchema>

export const WirelessLinkSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WirelessLink' }),
)

export type WirelessLink = v.InferOutput<typeof WirelessLinkSchema>

export const WritableASNSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableASN' }),
)

export type WritableASN = v.InferOutput<typeof WritableASNSchema>

export const WritableAggregateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableAggregate' }),
)

export type WritableAggregate = v.InferOutput<typeof WritableAggregateSchema>

export const WritableAvailableIPSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      family: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'WritableAvailableIP' }),
)

export type WritableAvailableIP = v.InferOutput<typeof WritableAvailableIPSchema>

export const WritableCableSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableCable' }),
)

export type WritableCable = v.InferOutput<typeof WritableCableSchema>

export const WritableCircuitSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableCircuit' }),
)

export type WritableCircuit = v.InferOutput<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableCircuitTermination' }),
)

export type WritableCircuitTermination = v.InferOutput<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'WritableCluster' }),
)

export type WritableCluster = v.InferOutput<typeof WritableClusterSchema>

export const WritableConfigContextSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableConfigContext' }),
)

export type WritableConfigContext = v.InferOutput<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableConsolePort' }),
)

export type WritableConsolePort = v.InferOutput<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableConsolePortTemplate' }),
)

export type WritableConsolePortTemplate = v.InferOutput<typeof WritableConsolePortTemplateSchema>

export const WritableConsoleServerPortSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableConsoleServerPort' }),
)

export type WritableConsoleServerPort = v.InferOutput<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableConsoleServerPortTemplate' }),
)

export type WritableConsoleServerPortTemplate = v.InferOutput<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableContactSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableContact' }),
)

export type WritableContact = v.InferOutput<typeof WritableContactSchema>

export const WritableContactAssignmentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableContactAssignment' }),
)

export type WritableContactAssignment = v.InferOutput<typeof WritableContactAssignmentSchema>

export const WritableContactGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableContactGroup' }),
)

export type WritableContactGroup = v.InferOutput<typeof WritableContactGroupSchema>

export const WritableCreateAvailableVLANSchema = v.pipe(
  v.object({
    custom_fields: v.optional(v.object({}), {}),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    status: v.optional(v.picklist(['active', 'reserved', 'deprecated'])),
    tags: v.optional(v.array(NestedTagSchema)),
    tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  }),
  v.metadata({ ref: 'WritableCreateAvailableVLAN' }),
)

export type WritableCreateAvailableVLAN = v.InferOutput<typeof WritableCreateAvailableVLANSchema>

export const WritableCustomFieldSchema = v.pipe(
  v.object({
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
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Maximum allowed value (for numeric fields)'),
      ),
    ),
    validation_minimum: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
  }),
  v.metadata({ ref: 'WritableCustomField' }),
)

export type WritableCustomField = v.InferOutput<typeof WritableCustomFieldSchema>

export const WritableDeviceBaySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableDeviceBay' }),
)

export type WritableDeviceBay = v.InferOutput<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableDeviceBayTemplate' }),
)

export type WritableDeviceBayTemplate = v.InferOutput<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceTypeSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'WritableDeviceType' }),
)

export type WritableDeviceType = v.InferOutput<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableDeviceWithConfigContext' }),
)

export type WritableDeviceWithConfigContext = v.InferOutput<
  typeof WritableDeviceWithConfigContextSchema
>

export const WritableFHRPGroupAssignmentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableFHRPGroupAssignment' }),
)

export type WritableFHRPGroupAssignment = v.InferOutput<typeof WritableFHRPGroupAssignmentSchema>

export const WritableFrontPortSchema = v.pipe(
  v.object({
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
    rear_port_position: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
    ),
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
  }),
  v.metadata({ ref: 'WritableFrontPort' }),
)

export type WritableFrontPort = v.InferOutput<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = v.pipe(
  v.object({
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
    rear_port_position: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
    ),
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
  }),
  v.metadata({ ref: 'WritableFrontPortTemplate' }),
)

export type WritableFrontPortTemplate = v.InferOutput<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableIPAddress' }),
)

export type WritableIPAddress = v.InferOutput<typeof WritableIPAddressSchema>

export const WritableIPRangeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableIPRange' }),
)

export type WritableIPRange = v.InferOutput<typeof WritableIPRangeSchema>

export const WritableInterfaceSchema = v.pipe(
  v.object({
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
    tx_power: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127))),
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
  }),
  v.metadata({ ref: 'WritableInterface' }),
)

export type WritableInterface = v.InferOutput<typeof WritableInterfaceSchema>

export const WritableInterfaceTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableInterfaceTemplate' }),
)

export type WritableInterfaceTemplate = v.InferOutput<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableInventoryItem' }),
)

export type WritableInventoryItem = v.InferOutput<typeof WritableInventoryItemSchema>

export const WritableInventoryItemTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableInventoryItemTemplate' }),
)

export type WritableInventoryItemTemplate = v.InferOutput<
  typeof WritableInventoryItemTemplateSchema
>

export const WritableJournalEntrySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableJournalEntry' }),
)

export type WritableJournalEntry = v.InferOutput<typeof WritableJournalEntrySchema>

export const WritableL2VPNSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableL2VPN' }),
)

export type WritableL2VPN = v.InferOutput<typeof WritableL2VPNSchema>

export const WritableL2VPNTerminationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableL2VPNTermination' }),
)

export type WritableL2VPNTermination = v.InferOutput<typeof WritableL2VPNTerminationSchema>

export const WritableLocationSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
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
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    site: v.pipe(v.number(), v.integer()),
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    status: v.optional(v.picklist(['planned', 'staging', 'active', 'decommissioning', 'retired'])),
    tags: v.optional(v.array(NestedTagSchema)),
    tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'WritableLocation' }),
)

export type WritableLocation = v.InferOutput<typeof WritableLocationSchema>

export const WritableModuleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableModule' }),
)

export type WritableModule = v.InferOutput<typeof WritableModuleSchema>

export const WritableModuleBaySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableModuleBay' }),
)

export type WritableModuleBay = v.InferOutput<typeof WritableModuleBaySchema>

export const WritableModuleBayTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableModuleBayTemplate' }),
)

export type WritableModuleBayTemplate = v.InferOutput<typeof WritableModuleBayTemplateSchema>

export const WritableModuleTypeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableModuleType' }),
)

export type WritableModuleType = v.InferOutput<typeof WritableModuleTypeSchema>

export const WritableObjectPermissionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableObjectPermission' }),
)

export type WritableObjectPermission = v.InferOutput<typeof WritableObjectPermissionSchema>

export const WritablePlatformSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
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
        v.description(
          'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
        ),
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
  }),
  v.metadata({ ref: 'WritablePlatform' }),
)

export type WritablePlatform = v.InferOutput<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritablePowerFeed' }),
)

export type WritablePowerFeed = v.InferOutput<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritablePowerOutlet' }),
)

export type WritablePowerOutlet = v.InferOutput<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritablePowerOutletTemplate' }),
)

export type WritablePowerOutletTemplate = v.InferOutput<typeof WritablePowerOutletTemplateSchema>

export const WritablePowerPanelSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritablePowerPanel' }),
)

export type WritablePowerPanel = v.InferOutput<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritablePowerPort' }),
)

export type WritablePowerPort = v.InferOutput<typeof WritablePowerPortSchema>

export const WritablePowerPortTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritablePowerPortTemplate' }),
)

export type WritablePowerPortTemplate = v.InferOutput<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('All IP addresses within this prefix are considered usable'),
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
  }),
  v.metadata({ ref: 'WritablePrefix' }),
)

export type WritablePrefix = v.InferOutput<typeof WritablePrefixSchema>

export const WritableProviderSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableProvider' }),
)

export type WritableProvider = v.InferOutput<typeof WritableProviderSchema>

export const WritableProviderNetworkSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableProviderNetwork' }),
)

export type WritableProviderNetwork = v.InferOutput<typeof WritableProviderNetworkSchema>

export const WritableRackSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'WritableRack' }),
)

export type WritableRack = v.InferOutput<typeof WritableRackSchema>

export const WritableRackReservationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableRackReservation' }),
)

export type WritableRackReservation = v.InferOutput<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableRearPort' }),
)

export type WritableRearPort = v.InferOutput<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableRearPortTemplate' }),
)

export type WritableRearPortTemplate = v.InferOutput<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableRegion' }),
)

export type WritableRegion = v.InferOutput<typeof WritableRegionSchema>

export const WritableRouteTargetSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableRouteTarget' }),
)

export type WritableRouteTarget = v.InferOutput<typeof WritableRouteTargetSchema>

export const WritableServiceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableService' }),
)

export type WritableService = v.InferOutput<typeof WritableServiceSchema>

export const WritableServiceTemplateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableServiceTemplate' }),
)

export type WritableServiceTemplate = v.InferOutput<typeof WritableServiceTemplateSchema>

export const WritableSiteSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
    latitude: v.optional(
      v.pipe(v.nullable(v.number()), v.description('GPS coordinate (latitude)')),
    ),
    longitude: v.optional(
      v.pipe(v.nullable(v.number()), v.description('GPS coordinate (longitude)')),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'WritableSite' }),
)

export type WritableSite = v.InferOutput<typeof WritableSiteSchema>

export const WritableSiteGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableSiteGroup' }),
)

export type WritableSiteGroup = v.InferOutput<typeof WritableSiteGroupSchema>

export const WritableTenantSchema = v.pipe(
  v.object({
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
    device_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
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
  }),
  v.metadata({ ref: 'WritableTenant' }),
)

export type WritableTenant = v.InferOutput<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = v.pipe(
  v.object({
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
    tenant_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'WritableTenantGroup' }),
)

export type WritableTenantGroup = v.InferOutput<typeof WritableTenantGroupSchema>

export const WritableTokenSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableToken' }),
)

export type WritableToken = v.InferOutput<typeof WritableTokenSchema>

export const WritableUserSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Designates whether the user can log into this admin site.'),
      ),
    ),
    last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
    password: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    username: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
      v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
    ),
  }),
  v.metadata({ ref: 'WritableUser' }),
)

export type WritableUser = v.InferOutput<typeof WritableUserSchema>

export const WritableVLANSchema = v.pipe(
  v.object({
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
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    status: v.optional(v.picklist(['active', 'reserved', 'deprecated'])),
    tags: v.optional(v.array(NestedTagSchema)),
    tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
  }),
  v.metadata({ ref: 'WritableVLAN' }),
)

export type WritableVLAN = v.InferOutput<typeof WritableVLANSchema>

export const WritableVMInterfaceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableVMInterface' }),
)

export type WritableVMInterface = v.InferOutput<typeof WritableVMInterfaceSchema>

export const WritableVRFSchema = v.pipe(
  v.object({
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
    prefix_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    rd: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
        v.description('Unique route distinguisher (as defined in RFC 4364)'),
      ),
    ),
    tags: v.optional(v.array(NestedTagSchema)),
    tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'WritableVRF' }),
)

export type WritableVRF = v.InferOutput<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = v.pipe(
  v.object({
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
    member_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    tags: v.optional(v.array(NestedTagSchema)),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'WritableVirtualChassis' }),
)

export type WritableVirtualChassis = v.InferOutput<typeof WritableVirtualChassisSchema>

export const WritableVirtualDeviceContextSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableVirtualDeviceContext' }),
)

export type WritableVirtualDeviceContext = v.InferOutput<typeof WritableVirtualDeviceContextSchema>

export const WritableVirtualMachineWithConfigContextSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableVirtualMachineWithConfigContext' }),
)

export type WritableVirtualMachineWithConfigContext = v.InferOutput<
  typeof WritableVirtualMachineWithConfigContextSchema
>

export const WritableWirelessLANSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableWirelessLAN' }),
)

export type WritableWirelessLAN = v.InferOutput<typeof WritableWirelessLANSchema>

export const WritableWirelessLANGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableWirelessLANGroup' }),
)

export type WritableWirelessLANGroup = v.InferOutput<typeof WritableWirelessLANGroupSchema>

export const WritableWirelessLinkSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WritableWirelessLink' }),
)

export type WritableWirelessLink = v.InferOutput<typeof WritableWirelessLinkSchema>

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
