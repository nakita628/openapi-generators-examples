import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const NestedTagSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedTag' },
)

export type NestedTag = Static<typeof NestedTagSchema>

export const NestedTenantSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedTenant' },
  ),
  Type.Null(),
])

export type NestedTenant = Static<typeof NestedTenantSchema>

export const ASNSchema = Type.Object(
  {
    asn: Type.Integer({
      minimum: 1,
      maximum: 4294967295,
      description: '32-bit autonomous system number',
    }),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    provider_count: Type.Optional(Type.Integer({ readOnly: true })),
    rir: Type.Integer(),
    site_count: Type.Optional(Type.Integer({ readOnly: true })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ASN' },
)

export type ASN = Static<typeof ASNSchema>

export const NestedRIRSchema = Type.Object(
  {
    aggregate_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedRIR' },
)

export type NestedRIR = Static<typeof NestedRIRSchema>

export const AggregateSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    date_added: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    family: Type.Optional(
      Type.Object(
        {
          label: Type.Union([Type.Literal('IPv4'), Type.Literal('IPv6')]),
          value: Type.Union([Type.Literal(4), Type.Literal(6)]),
        },
        { readOnly: true },
      ),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    prefix: Type.String(),
    rir: NestedRIRSchema,
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Aggregate' },
)

export type Aggregate = Static<typeof AggregateSchema>

export const NestedVRFSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
      rd: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 21,
            description: 'Unique route distinguisher (as defined in RFC 4364)',
          }),
          Type.Null(),
        ]),
      ),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedVRF' },
  ),
  Type.Null(),
])

export type NestedVRF = Static<typeof NestedVRFSchema>

export const AvailableIPSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    family: Type.Optional(Type.Integer({ readOnly: true })),
    vrf: Type.Optional(NestedVRFSchema),
  },
  { ref: 'AvailableIP' },
)

export type AvailableIP = Static<typeof AvailableIPSchema>

export const AvailablePrefixSchema = Type.Object(
  {
    family: Type.Optional(Type.Integer({ readOnly: true })),
    prefix: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    vrf: Type.Optional(NestedVRFSchema),
  },
  { ref: 'AvailablePrefix' },
)

export type AvailablePrefix = Static<typeof AvailablePrefixSchema>

export const NestedVLANGroupSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'NestedVLANGroup' },
)

export type NestedVLANGroup = Static<typeof NestedVLANGroupSchema>

export const AvailableVLANSchema = Type.Object(
  {
    group: Type.Optional(NestedVLANGroupSchema),
    vid: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'AvailableVLAN' },
)

export type AvailableVLAN = Static<typeof AvailableVLANSchema>

export const GenericObjectSchema = Type.Object(
  {
    object: Type.Optional(Type.Object({}, { readOnly: true })),
    object_id: Type.Integer(),
    object_type: Type.String(),
  },
  { ref: 'GenericObject' },
)

export type GenericObject = Static<typeof GenericObjectSchema>

export const CableSchema = Type.Object(
  {
    a_terminations: Type.Optional(Type.Array(GenericObjectSchema)),
    b_terminations: Type.Optional(Type.Array(GenericObjectSchema)),
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 100 })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    length: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    length_unit: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Kilometers'),
          Type.Literal('Meters'),
          Type.Literal('Centimeters'),
          Type.Literal('Miles'),
          Type.Literal('Feet'),
          Type.Literal('Inches'),
        ]),
        value: Type.Union([
          Type.Literal('km'),
          Type.Literal('m'),
          Type.Literal('cm'),
          Type.Literal('mi'),
          Type.Literal('ft'),
          Type.Literal('in'),
        ]),
      }),
    ),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Connected'),
          Type.Literal('Planned'),
          Type.Literal('Decommissioning'),
        ]),
        value: Type.Union([
          Type.Literal('connected'),
          Type.Literal('planned'),
          Type.Literal('decommissioning'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    type: Type.Optional(
      Type.Union([
        Type.Literal('cat3'),
        Type.Literal('cat5'),
        Type.Literal('cat5e'),
        Type.Literal('cat6'),
        Type.Literal('cat6a'),
        Type.Literal('cat7'),
        Type.Literal('cat7a'),
        Type.Literal('cat8'),
        Type.Literal('dac-active'),
        Type.Literal('dac-passive'),
        Type.Literal('mrj21-trunk'),
        Type.Literal('coaxial'),
        Type.Literal('mmf'),
        Type.Literal('mmf-om1'),
        Type.Literal('mmf-om2'),
        Type.Literal('mmf-om3'),
        Type.Literal('mmf-om4'),
        Type.Literal('mmf-om5'),
        Type.Literal('smf'),
        Type.Literal('smf-os1'),
        Type.Literal('smf-os2'),
        Type.Literal('aoc'),
        Type.Literal('power'),
      ]),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Cable' },
)

export type Cable = Static<typeof CableSchema>

export const CableTerminationSchema = Type.Object(
  {
    cable: Type.Integer(),
    cable_end: Type.Union([Type.Literal('A'), Type.Literal('B')]),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    termination: Type.Optional(Type.Object({}, { readOnly: true })),
    termination_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    termination_type: Type.String(),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'CableTermination' },
)

export type CableTermination = Static<typeof CableTerminationSchema>

export const NestedProviderSchema = Type.Object(
  {
    circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedProvider' },
)

export type NestedProvider = Static<typeof NestedProviderSchema>

export const NestedProviderNetworkSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedProviderNetwork' },
  ),
  Type.Null(),
])

export type NestedProviderNetwork = Static<typeof NestedProviderNetworkSchema>

export const NestedSiteSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedSite' },
  ),
  Type.Null(),
])

export type NestedSite = Static<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    port_speed: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    provider_network: NestedProviderNetworkSchema,
    site: NestedSiteSchema,
    upstream_speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: 'Upstream speed, if different from port speed',
        }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    xconnect_id: Type.Optional(Type.String({ maxLength: 50 })),
  },
  { ref: 'CircuitCircuitTermination' },
)

export type CircuitCircuitTermination = Static<typeof CircuitCircuitTerminationSchema>

export const NestedCircuitTypeSchema = Type.Object(
  {
    circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedCircuitType' },
)

export type NestedCircuitType = Static<typeof NestedCircuitTypeSchema>

export const CircuitSchema = Type.Object(
  {
    cid: Type.String({ minLength: 1, maxLength: 100 }),
    comments: Type.Optional(Type.String()),
    commit_rate: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    install_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    provider: NestedProviderSchema,
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Planned'),
          Type.Literal('Provisioning'),
          Type.Literal('Active'),
          Type.Literal('Offline'),
          Type.Literal('Deprovisioning'),
          Type.Literal('Decommissioned'),
        ]),
        value: Type.Union([
          Type.Literal('planned'),
          Type.Literal('provisioning'),
          Type.Literal('active'),
          Type.Literal('offline'),
          Type.Literal('deprovisioning'),
          Type.Literal('decommissioned'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    termination_a: Type.Optional(CircuitCircuitTerminationSchema),
    termination_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    termination_z: Type.Optional(CircuitCircuitTerminationSchema),
    type: NestedCircuitTypeSchema,
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Circuit' },
)

export type Circuit = Static<typeof CircuitSchema>

export const NestedCableSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 100 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedCable' },
)

export type NestedCable = Static<typeof NestedCableSchema>

export const NestedCircuitSchema = Type.Object(
  {
    cid: Type.String({ minLength: 1, maxLength: 100 }),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedCircuit' },
)

export type NestedCircuit = Static<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    circuit: NestedCircuitSchema,
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    port_speed: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    pp_info: Type.Optional(Type.String({ maxLength: 100 })),
    provider_network: Type.Optional(NestedProviderNetworkSchema),
    site: Type.Optional(NestedSiteSchema),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    term_side: Type.Union([Type.Literal('A'), Type.Literal('Z')]),
    upstream_speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: 'Upstream speed, if different from port speed',
        }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    xconnect_id: Type.Optional(Type.String({ maxLength: 50 })),
  },
  { ref: 'CircuitTermination' },
)

export type CircuitTermination = Static<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = Type.Object(
  {
    circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'CircuitType' },
)

export type CircuitType = Static<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = Type.Object(
  {
    cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedClusterGroup' },
)

export type NestedClusterGroup = Static<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = Type.Object(
  {
    cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedClusterType' },
)

export type NestedClusterType = Static<typeof NestedClusterTypeSchema>

export const ClusterSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    group: Type.Optional(NestedClusterGroupSchema),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    site: Type.Optional(NestedSiteSchema),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Planned'),
          Type.Literal('Staging'),
          Type.Literal('Active'),
          Type.Literal('Decommissioning'),
          Type.Literal('Offline'),
        ]),
        value: Type.Union([
          Type.Literal('planned'),
          Type.Literal('staging'),
          Type.Literal('active'),
          Type.Literal('decommissioning'),
          Type.Literal('offline'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    type: NestedClusterTypeSchema,
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'Cluster' },
)

export type Cluster = Static<typeof ClusterSchema>

export const ClusterGroupSchema = Type.Object(
  {
    cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ClusterGroup' },
)

export type ClusterGroup = Static<typeof ClusterGroupSchema>

export const ClusterTypeSchema = Type.Object(
  {
    cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ClusterType' },
)

export type ClusterType = Static<typeof ClusterTypeSchema>

export const ModuleNestedModuleBaySchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ModuleNestedModuleBay' },
)

export type ModuleNestedModuleBay = Static<typeof ModuleNestedModuleBaySchema>

export const ComponentNestedModuleSchema = Type.Union([
  Type.Object(
    {
      device: Type.Integer(),
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      module_bay: Type.Optional(ModuleNestedModuleBaySchema),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'ComponentNestedModule' },
  ),
  Type.Null(),
])

export type ComponentNestedModule = Static<typeof ComponentNestedModuleSchema>

export const NestedClusterSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
      virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
    },
    { ref: 'NestedCluster' },
  ),
  Type.Null(),
])

export type NestedCluster = Static<typeof NestedClusterSchema>

export const NestedManufacturerSchema = Type.Object(
  {
    devicetype_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedManufacturer' },
)

export type NestedManufacturer = Static<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = Type.Object(
  {
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    manufacturer: Type.Optional(NestedManufacturerSchema),
    model: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedDeviceType' },
)

export type NestedDeviceType = Static<typeof NestedDeviceTypeSchema>

export const NestedLocationSchema = Type.Union([
  Type.Object(
    {
      _depth: Type.Optional(Type.Integer({ readOnly: true })),
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      rack_count: Type.Optional(Type.Integer({ readOnly: true })),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedLocation' },
  ),
  Type.Null(),
])

export type NestedLocation = Static<typeof NestedLocationSchema>

export const NestedPlatformSchema = Type.Union([
  Type.Object(
    {
      device_count: Type.Optional(Type.Integer({ readOnly: true })),
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
      virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
    },
    { ref: 'NestedPlatform' },
  ),
  Type.Null(),
])

export type NestedPlatform = Static<typeof NestedPlatformSchema>

export const NestedRegionSchema = Type.Union([
  Type.Object(
    {
      _depth: Type.Optional(Type.Integer({ readOnly: true })),
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      site_count: Type.Optional(Type.Integer({ readOnly: true })),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedRegion' },
  ),
  Type.Null(),
])

export type NestedRegion = Static<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = Type.Object(
  {
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'NestedDeviceRole' },
)

export type NestedDeviceRole = Static<typeof NestedDeviceRoleSchema>

export const NestedSiteGroupSchema = Type.Union([
  Type.Object(
    {
      _depth: Type.Optional(Type.Integer({ readOnly: true })),
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      site_count: Type.Optional(Type.Integer({ readOnly: true })),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedSiteGroup' },
  ),
  Type.Null(),
])

export type NestedSiteGroup = Static<typeof NestedSiteGroupSchema>

export const NestedTenantGroupSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tenant_count: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedTenantGroup' },
)

export type NestedTenantGroup = Static<typeof NestedTenantGroupSchema>

export const ConfigContextSchema = Type.Object(
  {
    cluster_groups: Type.Optional(Type.Array(NestedClusterGroupSchema, { uniqueItems: true })),
    cluster_types: Type.Optional(Type.Array(NestedClusterTypeSchema, { uniqueItems: true })),
    clusters: Type.Optional(Type.Array(NestedClusterSchema, { uniqueItems: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    data: Type.Object({}),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_types: Type.Optional(Type.Array(NestedDeviceTypeSchema, { uniqueItems: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    is_active: Type.Optional(Type.Boolean()),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    locations: Type.Optional(Type.Array(NestedLocationSchema, { uniqueItems: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    platforms: Type.Optional(Type.Array(NestedPlatformSchema, { uniqueItems: true })),
    regions: Type.Optional(Type.Array(NestedRegionSchema, { uniqueItems: true })),
    roles: Type.Optional(Type.Array(NestedDeviceRoleSchema, { uniqueItems: true })),
    site_groups: Type.Optional(Type.Array(NestedSiteGroupSchema, { uniqueItems: true })),
    sites: Type.Optional(Type.Array(NestedSiteSchema, { uniqueItems: true })),
    tags: Type.Optional(Type.Array(Type.String({ pattern: '^[-\\w]+$' }), { uniqueItems: true })),
    tenant_groups: Type.Optional(Type.Array(NestedTenantGroupSchema, { uniqueItems: true })),
    tenants: Type.Optional(Type.Array(NestedTenantSchema, { uniqueItems: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    weight: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
  },
  { ref: 'ConfigContext' },
)

export type ConfigContext = Static<typeof ConfigContextSchema>

export const NestedDeviceSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedDevice' },
)

export type NestedDevice = Static<typeof NestedDeviceSchema>

export const ConsolePortSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    module: Type.Optional(ComponentNestedModuleSchema),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    speed: Type.Optional(
      Type.Union([
        Type.Object({
          label: Type.Union([
            Type.Literal('1200 bps'),
            Type.Literal('2400 bps'),
            Type.Literal('4800 bps'),
            Type.Literal('9600 bps'),
            Type.Literal('19.2 kbps'),
            Type.Literal('38.4 kbps'),
            Type.Literal('57.6 kbps'),
            Type.Literal('115.2 kbps'),
          ]),
          value: Type.Union([
            Type.Literal(1200),
            Type.Literal(2400),
            Type.Literal(4800),
            Type.Literal(9600),
            Type.Literal(19200),
            Type.Literal(38400),
            Type.Literal(57600),
            Type.Literal(115200),
          ]),
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('DE-9'),
          Type.Literal('DB-25'),
          Type.Literal('RJ-11'),
          Type.Literal('RJ-12'),
          Type.Literal('RJ-45'),
          Type.Literal('Mini-DIN 8'),
          Type.Literal('USB Type A'),
          Type.Literal('USB Type B'),
          Type.Literal('USB Type C'),
          Type.Literal('USB Mini A'),
          Type.Literal('USB Mini B'),
          Type.Literal('USB Micro A'),
          Type.Literal('USB Micro B'),
          Type.Literal('USB Micro AB'),
          Type.Literal('Other'),
        ]),
        value: Type.Union([
          Type.Literal('de-9'),
          Type.Literal('db-25'),
          Type.Literal('rj-11'),
          Type.Literal('rj-12'),
          Type.Literal('rj-45'),
          Type.Literal('mini-din-8'),
          Type.Literal('usb-a'),
          Type.Literal('usb-b'),
          Type.Literal('usb-c'),
          Type.Literal('usb-mini-a'),
          Type.Literal('usb-mini-b'),
          Type.Literal('usb-micro-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-micro-ab'),
          Type.Literal('other'),
        ]),
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ConsolePort' },
)

export type ConsolePort = Static<typeof ConsolePortSchema>

export const NestedModuleTypeSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      manufacturer: Type.Optional(NestedManufacturerSchema),
      model: Type.String({ minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedModuleType' },
  ),
  Type.Null(),
])

export type NestedModuleType = Static<typeof NestedModuleTypeSchema>

export const ConsolePortTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(NestedDeviceTypeSchema),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_type: Type.Optional(NestedModuleTypeSchema),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('DE-9'),
          Type.Literal('DB-25'),
          Type.Literal('RJ-11'),
          Type.Literal('RJ-12'),
          Type.Literal('RJ-45'),
          Type.Literal('Mini-DIN 8'),
          Type.Literal('USB Type A'),
          Type.Literal('USB Type B'),
          Type.Literal('USB Type C'),
          Type.Literal('USB Mini A'),
          Type.Literal('USB Mini B'),
          Type.Literal('USB Micro A'),
          Type.Literal('USB Micro B'),
          Type.Literal('USB Micro AB'),
          Type.Literal('Other'),
        ]),
        value: Type.Union([
          Type.Literal('de-9'),
          Type.Literal('db-25'),
          Type.Literal('rj-11'),
          Type.Literal('rj-12'),
          Type.Literal('rj-45'),
          Type.Literal('mini-din-8'),
          Type.Literal('usb-a'),
          Type.Literal('usb-b'),
          Type.Literal('usb-c'),
          Type.Literal('usb-mini-a'),
          Type.Literal('usb-mini-b'),
          Type.Literal('usb-micro-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-micro-ab'),
          Type.Literal('other'),
        ]),
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ConsolePortTemplate' },
)

export type ConsolePortTemplate = Static<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    module: Type.Optional(ComponentNestedModuleSchema),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    speed: Type.Optional(
      Type.Union([
        Type.Object({
          label: Type.Union([
            Type.Literal('1200 bps'),
            Type.Literal('2400 bps'),
            Type.Literal('4800 bps'),
            Type.Literal('9600 bps'),
            Type.Literal('19.2 kbps'),
            Type.Literal('38.4 kbps'),
            Type.Literal('57.6 kbps'),
            Type.Literal('115.2 kbps'),
          ]),
          value: Type.Union([
            Type.Literal(1200),
            Type.Literal(2400),
            Type.Literal(4800),
            Type.Literal(9600),
            Type.Literal(19200),
            Type.Literal(38400),
            Type.Literal(57600),
            Type.Literal(115200),
          ]),
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('DE-9'),
          Type.Literal('DB-25'),
          Type.Literal('RJ-11'),
          Type.Literal('RJ-12'),
          Type.Literal('RJ-45'),
          Type.Literal('Mini-DIN 8'),
          Type.Literal('USB Type A'),
          Type.Literal('USB Type B'),
          Type.Literal('USB Type C'),
          Type.Literal('USB Mini A'),
          Type.Literal('USB Mini B'),
          Type.Literal('USB Micro A'),
          Type.Literal('USB Micro B'),
          Type.Literal('USB Micro AB'),
          Type.Literal('Other'),
        ]),
        value: Type.Union([
          Type.Literal('de-9'),
          Type.Literal('db-25'),
          Type.Literal('rj-11'),
          Type.Literal('rj-12'),
          Type.Literal('rj-45'),
          Type.Literal('mini-din-8'),
          Type.Literal('usb-a'),
          Type.Literal('usb-b'),
          Type.Literal('usb-c'),
          Type.Literal('usb-mini-a'),
          Type.Literal('usb-mini-b'),
          Type.Literal('usb-micro-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-micro-ab'),
          Type.Literal('other'),
        ]),
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ConsoleServerPort' },
)

export type ConsoleServerPort = Static<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(NestedDeviceTypeSchema),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_type: Type.Optional(NestedModuleTypeSchema),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('DE-9'),
          Type.Literal('DB-25'),
          Type.Literal('RJ-11'),
          Type.Literal('RJ-12'),
          Type.Literal('RJ-45'),
          Type.Literal('Mini-DIN 8'),
          Type.Literal('USB Type A'),
          Type.Literal('USB Type B'),
          Type.Literal('USB Type C'),
          Type.Literal('USB Mini A'),
          Type.Literal('USB Mini B'),
          Type.Literal('USB Micro A'),
          Type.Literal('USB Micro B'),
          Type.Literal('USB Micro AB'),
          Type.Literal('Other'),
        ]),
        value: Type.Union([
          Type.Literal('de-9'),
          Type.Literal('db-25'),
          Type.Literal('rj-11'),
          Type.Literal('rj-12'),
          Type.Literal('rj-45'),
          Type.Literal('mini-din-8'),
          Type.Literal('usb-a'),
          Type.Literal('usb-b'),
          Type.Literal('usb-c'),
          Type.Literal('usb-mini-a'),
          Type.Literal('usb-mini-b'),
          Type.Literal('usb-micro-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-micro-ab'),
          Type.Literal('other'),
        ]),
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ConsoleServerPortTemplate' },
)

export type ConsoleServerPortTemplate = Static<typeof ConsoleServerPortTemplateSchema>

export const NestedContactGroupSchema = Type.Union([
  Type.Object(
    {
      _depth: Type.Optional(Type.Integer({ readOnly: true })),
      contact_count: Type.Optional(Type.Integer({ readOnly: true })),
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedContactGroup' },
  ),
  Type.Null(),
])

export type NestedContactGroup = Static<typeof NestedContactGroupSchema>

export const ContactSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ maxLength: 200 })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    group: Type.Optional(NestedContactGroupSchema),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    phone: Type.Optional(Type.String({ maxLength: 50 })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    title: Type.Optional(Type.String({ maxLength: 100 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Contact' },
)

export type Contact = Static<typeof ContactSchema>

export const NestedContactSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedContact' },
)

export type NestedContact = Static<typeof NestedContactSchema>

export const NestedContactRoleSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedContactRole' },
  ),
  Type.Null(),
])

export type NestedContactRole = Static<typeof NestedContactRoleSchema>

export const ContactAssignmentSchema = Type.Object(
  {
    contact: NestedContactSchema,
    content_type: Type.String(),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    object: Type.Optional(Type.Object({}, { readOnly: true })),
    object_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    priority: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Primary'),
          Type.Literal('Secondary'),
          Type.Literal('Tertiary'),
          Type.Literal('Inactive'),
        ]),
        value: Type.Union([
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('tertiary'),
          Type.Literal('inactive'),
        ]),
      }),
    ),
    role: Type.Optional(NestedContactRoleSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ContactAssignment' },
)

export type ContactAssignment = Static<typeof ContactAssignmentSchema>

export const ContactGroupSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    contact_count: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(NestedContactGroupSchema),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ContactGroup' },
)

export type ContactGroup = Static<typeof ContactGroupSchema>

export const ContactRoleSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ContactRole' },
)

export type ContactRole = Static<typeof ContactRoleSchema>

export const ContentTypeSchema = Type.Object(
  {
    app_label: Type.String({ minLength: 1, maxLength: 100 }),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    model: Type.String({ minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ContentType' },
)

export type ContentType = Static<typeof ContentTypeSchema>

export const CustomFieldSchema = Type.Object(
  {
    choices: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ minLength: 1, maxLength: 100 }), {
          description: 'Comma-separated list of available choices (for selection fields)',
        }),
        Type.Null(),
      ]),
    ),
    content_types: Type.Array(Type.String(), { uniqueItems: true }),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    data_type: Type.Optional(Type.String({ readOnly: true })),
    default: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
          },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    filter_logic: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('Disabled'), Type.Literal('Loose'), Type.Literal('Exact')]),
        value: Type.Union([Type.Literal('disabled'), Type.Literal('loose'), Type.Literal('exact')]),
      }),
    ),
    group_name: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'Custom fields within the same group will be displayed together',
      }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          "Name of the field as displayed to users (if not provided, the field's name will be used)",
      }),
    ),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({
      pattern: '^[a-z0-9_]+$',
      minLength: 1,
      maxLength: 50,
      description: 'Internal field name',
    }),
    object_type: Type.Optional(Type.String()),
    required: Type.Optional(
      Type.Boolean({
        description:
          'If true, this field is required when creating new objects or editing an existing object.',
      }),
    ),
    search_weight: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 32767,
        description:
          'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
      }),
    ),
    type: Type.Object({
      label: Type.Union([
        Type.Literal('Text'),
        Type.Literal('Text (long)'),
        Type.Literal('Integer'),
        Type.Literal('Decimal'),
        Type.Literal('Boolean (true/false)'),
        Type.Literal('Date'),
        Type.Literal('URL'),
        Type.Literal('JSON'),
        Type.Literal('Selection'),
        Type.Literal('Multiple selection'),
        Type.Literal('Object'),
        Type.Literal('Multiple objects'),
      ]),
      value: Type.Union([
        Type.Literal('text'),
        Type.Literal('longtext'),
        Type.Literal('integer'),
        Type.Literal('decimal'),
        Type.Literal('boolean'),
        Type.Literal('date'),
        Type.Literal('url'),
        Type.Literal('json'),
        Type.Literal('select'),
        Type.Literal('multiselect'),
        Type.Literal('object'),
        Type.Literal('multiobject'),
      ]),
    }),
    ui_visibility: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Read/Write'),
          Type.Literal('Read-only'),
          Type.Literal('Hidden'),
        ]),
        value: Type.Union([
          Type.Literal('read-write'),
          Type.Literal('read-only'),
          Type.Literal('hidden'),
        ]),
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    validation_maximum: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum allowed value (for numeric fields)',
        }),
        Type.Null(),
      ]),
    ),
    validation_minimum: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Minimum allowed value (for numeric fields)',
        }),
        Type.Null(),
      ]),
    ),
    validation_regex: Type.Optional(
      Type.String({
        maxLength: 500,
        description:
          'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
      }),
    ),
    weight: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 32767,
        description: 'Fields with higher weights appear lower in a form.',
      }),
    ),
  },
  { ref: 'CustomField' },
)

export type CustomField = Static<typeof CustomFieldSchema>

export const CustomLinkSchema = Type.Object(
  {
    button_class: Type.Optional(
      Type.Union(
        [
          Type.Literal('outline-dark'),
          Type.Literal('blue'),
          Type.Literal('indigo'),
          Type.Literal('purple'),
          Type.Literal('pink'),
          Type.Literal('red'),
          Type.Literal('orange'),
          Type.Literal('yellow'),
          Type.Literal('green'),
          Type.Literal('teal'),
          Type.Literal('cyan'),
          Type.Literal('gray'),
          Type.Literal('black'),
          Type.Literal('white'),
          Type.Literal('ghost-dark'),
        ],
        {
          description:
            'The class of the first link in a group will be used for the dropdown button',
        },
      ),
    ),
    content_types: Type.Array(Type.String(), { uniqueItems: true }),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    enabled: Type.Optional(Type.Boolean()),
    group_name: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'Links with the same group will appear as a dropdown menu',
      }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_text: Type.String({ minLength: 1, description: 'Jinja2 template code for link text' }),
    link_url: Type.String({ minLength: 1, description: 'Jinja2 template code for link URL' }),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    new_window: Type.Optional(Type.Boolean({ description: 'Force link to open in a new window' })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    weight: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
  },
  { ref: 'CustomLink' },
)

export type CustomLink = Static<typeof CustomLinkSchema>

export const NestedIPAddressSchema = Type.Object(
  {
    address: Type.String({ description: 'IPv4 or IPv6 address (with mask)' }),
    display: Type.Optional(Type.String({ readOnly: true })),
    family: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedIPAddress' },
)

export type NestedIPAddress = Static<typeof NestedIPAddressSchema>

export const NestedRackSchema = Type.Union([
  Type.Object(
    {
      device_count: Type.Optional(Type.Integer({ readOnly: true })),
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedRack' },
  ),
  Type.Null(),
])

export type NestedRack = Static<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      master: NestedDeviceSchema,
      member_count: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 64 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedVirtualChassis' },
  ),
  Type.Null(),
])

export type NestedVirtualChassis = Static<typeof NestedVirtualChassisSchema>

export const DeviceSchema = Type.Object(
  {
    airflow: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Front to rear'),
          Type.Literal('Rear to front'),
          Type.Literal('Left to right'),
          Type.Literal('Right to left'),
          Type.Literal('Side to rear'),
          Type.Literal('Passive'),
          Type.Literal('Mixed'),
        ]),
        value: Type.Union([
          Type.Literal('front-to-rear'),
          Type.Literal('rear-to-front'),
          Type.Literal('left-to-right'),
          Type.Literal('right-to-left'),
          Type.Literal('side-to-rear'),
          Type.Literal('passive'),
          Type.Literal('mixed'),
        ]),
      }),
    ),
    asset_tag: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: 'A unique tag used to identify this device' }),
        Type.Null(),
      ]),
    ),
    cluster: Type.Optional(NestedClusterSchema),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_role: NestedDeviceRoleSchema,
    device_type: NestedDeviceTypeSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    face: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('Front'), Type.Literal('Rear')]),
        value: Type.Union([Type.Literal('front'), Type.Literal('rear')]),
      }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    local_context_data: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    location: Type.Optional(NestedLocationSchema),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
    parent_device: Type.Optional(NestedDeviceSchema),
    platform: Type.Optional(NestedPlatformSchema),
    position: Type.Optional(Type.Union([Type.Number({ minimum: 0.5 }), Type.Null()])),
    primary_ip: Type.Optional(NestedIPAddressSchema),
    primary_ip4: Type.Optional(NestedIPAddressSchema),
    primary_ip6: Type.Optional(NestedIPAddressSchema),
    rack: Type.Optional(NestedRackSchema),
    serial: Type.Optional(Type.String({ maxLength: 50 })),
    site: NestedSiteSchema,
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Offline'),
          Type.Literal('Active'),
          Type.Literal('Planned'),
          Type.Literal('Staged'),
          Type.Literal('Failed'),
          Type.Literal('Inventory'),
          Type.Literal('Decommissioning'),
        ]),
        value: Type.Union([
          Type.Literal('offline'),
          Type.Literal('active'),
          Type.Literal('planned'),
          Type.Literal('staged'),
          Type.Literal('failed'),
          Type.Literal('inventory'),
          Type.Literal('decommissioning'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vc_position: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()]),
    ),
    vc_priority: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()]),
    ),
    virtual_chassis: Type.Optional(NestedVirtualChassisSchema),
  },
  { ref: 'Device' },
)

export type Device = Static<typeof DeviceSchema>

export const DeviceBaySchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    installed_device: Type.Optional(NestedDeviceSchema),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'DeviceBay' },
)

export type DeviceBay = Static<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: NestedDeviceTypeSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'DeviceBayTemplate' },
)

export type DeviceBayTemplate = Static<typeof DeviceBayTemplateSchema>

export const DeviceNAPALMSchema = Type.Object({ method: Type.Object({}) }, { ref: 'DeviceNAPALM' })

export type DeviceNAPALM = Static<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
    vm_role: Type.Optional(
      Type.Boolean({ description: 'Virtual machines may be assigned to this role' }),
    ),
  },
  { ref: 'DeviceRole' },
)

export type DeviceRole = Static<typeof DeviceRoleSchema>

export const DeviceTypeSchema = Type.Object(
  {
    airflow: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Front to rear'),
          Type.Literal('Rear to front'),
          Type.Literal('Left to right'),
          Type.Literal('Right to left'),
          Type.Literal('Side to rear'),
          Type.Literal('Passive'),
          Type.Literal('Mixed'),
        ]),
        value: Type.Union([
          Type.Literal('front-to-rear'),
          Type.Literal('rear-to-front'),
          Type.Literal('left-to-right'),
          Type.Literal('right-to-left'),
          Type.Literal('side-to-rear'),
          Type.Literal('passive'),
          Type.Literal('mixed'),
        ]),
      }),
    ),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    front_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    is_full_depth: Type.Optional(
      Type.Boolean({ description: 'Device consumes both front and rear rack faces' }),
    ),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    manufacturer: NestedManufacturerSchema,
    model: Type.String({ minLength: 1, maxLength: 100 }),
    part_number: Type.Optional(
      Type.String({ maxLength: 50, description: 'Discrete part number (optional)' }),
    ),
    rear_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    subdevice_role: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('Parent'), Type.Literal('Child')]),
        value: Type.Union([Type.Literal('parent'), Type.Literal('child')]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    u_height: Type.Optional(Type.Number({ minimum: 0, default: 1 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    weight: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    weight_unit: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Kilograms'),
          Type.Literal('Grams'),
          Type.Literal('Pounds'),
          Type.Literal('Ounces'),
        ]),
        value: Type.Union([
          Type.Literal('kg'),
          Type.Literal('g'),
          Type.Literal('lb'),
          Type.Literal('oz'),
        ]),
      }),
    ),
  },
  { ref: 'DeviceType' },
)

export type DeviceType = Static<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = Type.Object(
  {
    airflow: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Front to rear'),
          Type.Literal('Rear to front'),
          Type.Literal('Left to right'),
          Type.Literal('Right to left'),
          Type.Literal('Side to rear'),
          Type.Literal('Passive'),
          Type.Literal('Mixed'),
        ]),
        value: Type.Union([
          Type.Literal('front-to-rear'),
          Type.Literal('rear-to-front'),
          Type.Literal('left-to-right'),
          Type.Literal('right-to-left'),
          Type.Literal('side-to-rear'),
          Type.Literal('passive'),
          Type.Literal('mixed'),
        ]),
      }),
    ),
    asset_tag: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: 'A unique tag used to identify this device' }),
        Type.Null(),
      ]),
    ),
    cluster: Type.Optional(NestedClusterSchema),
    comments: Type.Optional(Type.String()),
    config_context: Type.Optional(Type.Object({}, { readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_role: NestedDeviceRoleSchema,
    device_type: NestedDeviceTypeSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    face: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('Front'), Type.Literal('Rear')]),
        value: Type.Union([Type.Literal('front'), Type.Literal('rear')]),
      }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    local_context_data: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    location: Type.Optional(NestedLocationSchema),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
    parent_device: Type.Optional(NestedDeviceSchema),
    platform: Type.Optional(NestedPlatformSchema),
    position: Type.Optional(Type.Union([Type.Number({ minimum: 0.5 }), Type.Null()])),
    primary_ip: Type.Optional(NestedIPAddressSchema),
    primary_ip4: Type.Optional(NestedIPAddressSchema),
    primary_ip6: Type.Optional(NestedIPAddressSchema),
    rack: Type.Optional(NestedRackSchema),
    serial: Type.Optional(Type.String({ maxLength: 50 })),
    site: NestedSiteSchema,
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Offline'),
          Type.Literal('Active'),
          Type.Literal('Planned'),
          Type.Literal('Staged'),
          Type.Literal('Failed'),
          Type.Literal('Inventory'),
          Type.Literal('Decommissioning'),
        ]),
        value: Type.Union([
          Type.Literal('offline'),
          Type.Literal('active'),
          Type.Literal('planned'),
          Type.Literal('staged'),
          Type.Literal('failed'),
          Type.Literal('inventory'),
          Type.Literal('decommissioning'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vc_position: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()]),
    ),
    vc_priority: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()]),
    ),
    virtual_chassis: Type.Optional(NestedVirtualChassisSchema),
  },
  { ref: 'DeviceWithConfigContext' },
)

export type DeviceWithConfigContext = Static<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = Type.Object(
  {
    as_attachment: Type.Optional(Type.Boolean({ description: 'Download file as attachment' })),
    content_types: Type.Array(Type.String(), { uniqueItems: true }),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    file_extension: Type.Optional(
      Type.String({ maxLength: 15, description: 'Extension to append to the rendered filename' }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    mime_type: Type.Optional(
      Type.String({ maxLength: 50, description: 'Defaults to <code>text/plain</code>' }),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    template_code: Type.String({
      minLength: 1,
      description:
        'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ExportTemplate' },
)

export type ExportTemplate = Static<typeof ExportTemplateSchema>

export const FHRPGroupSchema = Type.Object(
  {
    auth_key: Type.Optional(Type.String({ maxLength: 255 })),
    auth_type: Type.Optional(Type.Union([Type.Literal('plaintext'), Type.Literal('md5')])),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    group_id: Type.Integer({ minimum: 0, maximum: 32767 }),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    ip_addresses: Type.Optional(Type.Array(NestedIPAddressSchema, { readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.Optional(Type.String({ maxLength: 100 })),
    protocol: Type.Union([
      Type.Literal('vrrp2'),
      Type.Literal('vrrp3'),
      Type.Literal('carp'),
      Type.Literal('clusterxl'),
      Type.Literal('hsrp'),
      Type.Literal('glbp'),
      Type.Literal('other'),
    ]),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'FHRPGroup' },
)

export type FHRPGroup = Static<typeof FHRPGroupSchema>

export const NestedFHRPGroupSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    group_id: Type.Integer({ minimum: 0, maximum: 32767 }),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    protocol: Type.Union([
      Type.Literal('vrrp2'),
      Type.Literal('vrrp3'),
      Type.Literal('carp'),
      Type.Literal('clusterxl'),
      Type.Literal('hsrp'),
      Type.Literal('glbp'),
      Type.Literal('other'),
    ]),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedFHRPGroup' },
)

export type NestedFHRPGroup = Static<typeof NestedFHRPGroupSchema>

export const FHRPGroupAssignmentSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    group: NestedFHRPGroupSchema,
    id: Type.Optional(Type.Integer({ readOnly: true })),
    interface: Type.Optional(Type.Object({}, { readOnly: true })),
    interface_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    interface_type: Type.String(),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    priority: Type.Integer({ minimum: 0, maximum: 255 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'FHRPGroupAssignment' },
)

export type FHRPGroupAssignment = Static<typeof FHRPGroupAssignmentSchema>

export const FrontPortRearPortSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'FrontPortRearPort' },
)

export type FrontPortRearPort = Static<typeof FrontPortRearPortSchema>

export const FrontPortSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    module: Type.Optional(ComponentNestedModuleSchema),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    rear_port: FrontPortRearPortSchema,
    rear_port_position: Type.Optional(Type.Integer({ minimum: 1, maximum: 1024 })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Object({
      label: Type.Union([
        Type.Literal('8P8C'),
        Type.Literal('8P6C'),
        Type.Literal('8P4C'),
        Type.Literal('8P2C'),
        Type.Literal('6P6C'),
        Type.Literal('6P4C'),
        Type.Literal('6P2C'),
        Type.Literal('4P4C'),
        Type.Literal('4P2C'),
        Type.Literal('GG45'),
        Type.Literal('TERA 4P'),
        Type.Literal('TERA 2P'),
        Type.Literal('TERA 1P'),
        Type.Literal('110 Punch'),
        Type.Literal('BNC'),
        Type.Literal('F Connector'),
        Type.Literal('N Connector'),
        Type.Literal('MRJ21'),
        Type.Literal('FC'),
        Type.Literal('LC'),
        Type.Literal('LC/PC'),
        Type.Literal('LC/UPC'),
        Type.Literal('LC/APC'),
        Type.Literal('LSH'),
        Type.Literal('LSH/PC'),
        Type.Literal('LSH/UPC'),
        Type.Literal('LSH/APC'),
        Type.Literal('MPO'),
        Type.Literal('MTRJ'),
        Type.Literal('SC'),
        Type.Literal('SC/PC'),
        Type.Literal('SC/UPC'),
        Type.Literal('SC/APC'),
        Type.Literal('ST'),
        Type.Literal('CS'),
        Type.Literal('SN'),
        Type.Literal('SMA 905'),
        Type.Literal('SMA 906'),
        Type.Literal('URM-P2'),
        Type.Literal('URM-P4'),
        Type.Literal('URM-P8'),
        Type.Literal('Splice'),
        Type.Literal('Other'),
      ]),
      value: Type.Union([
        Type.Literal('8p8c'),
        Type.Literal('8p6c'),
        Type.Literal('8p4c'),
        Type.Literal('8p2c'),
        Type.Literal('6p6c'),
        Type.Literal('6p4c'),
        Type.Literal('6p2c'),
        Type.Literal('4p4c'),
        Type.Literal('4p2c'),
        Type.Literal('gg45'),
        Type.Literal('tera-4p'),
        Type.Literal('tera-2p'),
        Type.Literal('tera-1p'),
        Type.Literal('110-punch'),
        Type.Literal('bnc'),
        Type.Literal('f'),
        Type.Literal('n'),
        Type.Literal('mrj21'),
        Type.Literal('fc'),
        Type.Literal('lc'),
        Type.Literal('lc-pc'),
        Type.Literal('lc-upc'),
        Type.Literal('lc-apc'),
        Type.Literal('lsh'),
        Type.Literal('lsh-pc'),
        Type.Literal('lsh-upc'),
        Type.Literal('lsh-apc'),
        Type.Literal('mpo'),
        Type.Literal('mtrj'),
        Type.Literal('sc'),
        Type.Literal('sc-pc'),
        Type.Literal('sc-upc'),
        Type.Literal('sc-apc'),
        Type.Literal('st'),
        Type.Literal('cs'),
        Type.Literal('sn'),
        Type.Literal('sma-905'),
        Type.Literal('sma-906'),
        Type.Literal('urm-p2'),
        Type.Literal('urm-p4'),
        Type.Literal('urm-p8'),
        Type.Literal('splice'),
        Type.Literal('other'),
      ]),
    }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'FrontPort' },
)

export type FrontPort = Static<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedRearPortTemplate' },
)

export type NestedRearPortTemplate = Static<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(NestedDeviceTypeSchema),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_type: Type.Optional(NestedModuleTypeSchema),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    rear_port: NestedRearPortTemplateSchema,
    rear_port_position: Type.Optional(Type.Integer({ minimum: 1, maximum: 1024 })),
    type: Type.Object({
      label: Type.Union([
        Type.Literal('8P8C'),
        Type.Literal('8P6C'),
        Type.Literal('8P4C'),
        Type.Literal('8P2C'),
        Type.Literal('6P6C'),
        Type.Literal('6P4C'),
        Type.Literal('6P2C'),
        Type.Literal('4P4C'),
        Type.Literal('4P2C'),
        Type.Literal('GG45'),
        Type.Literal('TERA 4P'),
        Type.Literal('TERA 2P'),
        Type.Literal('TERA 1P'),
        Type.Literal('110 Punch'),
        Type.Literal('BNC'),
        Type.Literal('F Connector'),
        Type.Literal('N Connector'),
        Type.Literal('MRJ21'),
        Type.Literal('FC'),
        Type.Literal('LC'),
        Type.Literal('LC/PC'),
        Type.Literal('LC/UPC'),
        Type.Literal('LC/APC'),
        Type.Literal('LSH'),
        Type.Literal('LSH/PC'),
        Type.Literal('LSH/UPC'),
        Type.Literal('LSH/APC'),
        Type.Literal('MPO'),
        Type.Literal('MTRJ'),
        Type.Literal('SC'),
        Type.Literal('SC/PC'),
        Type.Literal('SC/UPC'),
        Type.Literal('SC/APC'),
        Type.Literal('ST'),
        Type.Literal('CS'),
        Type.Literal('SN'),
        Type.Literal('SMA 905'),
        Type.Literal('SMA 906'),
        Type.Literal('URM-P2'),
        Type.Literal('URM-P4'),
        Type.Literal('URM-P8'),
        Type.Literal('Splice'),
        Type.Literal('Other'),
      ]),
      value: Type.Union([
        Type.Literal('8p8c'),
        Type.Literal('8p6c'),
        Type.Literal('8p4c'),
        Type.Literal('8p2c'),
        Type.Literal('6p6c'),
        Type.Literal('6p4c'),
        Type.Literal('6p2c'),
        Type.Literal('4p4c'),
        Type.Literal('4p2c'),
        Type.Literal('gg45'),
        Type.Literal('tera-4p'),
        Type.Literal('tera-2p'),
        Type.Literal('tera-1p'),
        Type.Literal('110-punch'),
        Type.Literal('bnc'),
        Type.Literal('f'),
        Type.Literal('n'),
        Type.Literal('mrj21'),
        Type.Literal('fc'),
        Type.Literal('lc'),
        Type.Literal('lc-pc'),
        Type.Literal('lc-upc'),
        Type.Literal('lc-apc'),
        Type.Literal('lsh'),
        Type.Literal('lsh-pc'),
        Type.Literal('lsh-upc'),
        Type.Literal('lsh-apc'),
        Type.Literal('mpo'),
        Type.Literal('mtrj'),
        Type.Literal('sc'),
        Type.Literal('sc-pc'),
        Type.Literal('sc-upc'),
        Type.Literal('sc-apc'),
        Type.Literal('st'),
        Type.Literal('cs'),
        Type.Literal('sn'),
        Type.Literal('sma-905'),
        Type.Literal('sma-906'),
        Type.Literal('urm-p2'),
        Type.Literal('urm-p4'),
        Type.Literal('urm-p8'),
        Type.Literal('splice'),
        Type.Literal('other'),
      ]),
    }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'FrontPortTemplate' },
)

export type FrontPortTemplate = Static<typeof FrontPortTemplateSchema>

export const GroupSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 150 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    user_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const IPAddressSchema = Type.Object(
  {
    address: Type.String({ description: 'IPv4 or IPv6 address (with mask)' }),
    assigned_object: Type.Optional(Type.Object({}, { readOnly: true })),
    assigned_object_id: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 9223372036854776000 }), Type.Null()]),
    ),
    assigned_object_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    dns_name: Type.Optional(
      Type.String({
        pattern: '^([0-9A-Za-z_-]+|\\*)(\\.[0-9A-Za-z_-]+)*\\.?$',
        maxLength: 255,
        description: 'Hostname or FQDN (not case-sensitive)',
      }),
    ),
    family: Type.Optional(
      Type.Object(
        {
          label: Type.Union([Type.Literal('IPv4'), Type.Literal('IPv6')]),
          value: Type.Union([Type.Literal(4), Type.Literal(6)]),
        },
        { readOnly: true },
      ),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    nat_inside: Type.Optional(NestedIPAddressSchema),
    nat_outside: Type.Optional(Type.Array(NestedIPAddressSchema, { readOnly: true })),
    role: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Loopback'),
          Type.Literal('Secondary'),
          Type.Literal('Anycast'),
          Type.Literal('VIP'),
          Type.Literal('VRRP'),
          Type.Literal('HSRP'),
          Type.Literal('GLBP'),
          Type.Literal('CARP'),
        ]),
        value: Type.Union([
          Type.Literal('loopback'),
          Type.Literal('secondary'),
          Type.Literal('anycast'),
          Type.Literal('vip'),
          Type.Literal('vrrp'),
          Type.Literal('hsrp'),
          Type.Literal('glbp'),
          Type.Literal('carp'),
        ]),
      }),
    ),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Active'),
          Type.Literal('Reserved'),
          Type.Literal('Deprecated'),
          Type.Literal('DHCP'),
          Type.Literal('SLAAC'),
        ]),
        value: Type.Union([
          Type.Literal('active'),
          Type.Literal('reserved'),
          Type.Literal('deprecated'),
          Type.Literal('dhcp'),
          Type.Literal('slaac'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vrf: Type.Optional(NestedVRFSchema),
  },
  { ref: 'IPAddress' },
)

export type IPAddress = Static<typeof IPAddressSchema>

export const IPNetworkSchema = Type.Object({}, { ref: 'IPNetwork' })

export type IPNetwork = Static<typeof IPNetworkSchema>

export const NestedRoleSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
      vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
    },
    { ref: 'NestedRole' },
  ),
  Type.Null(),
])

export type NestedRole = Static<typeof NestedRoleSchema>

export const IPRangeSchema = Type.Object(
  {
    children: Type.Optional(Type.Integer({ readOnly: true })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    end_address: Type.String({ description: 'IPv4 or IPv6 address (with mask)' }),
    family: Type.Optional(
      Type.Object(
        {
          label: Type.Union([Type.Literal('IPv4'), Type.Literal('IPv6')]),
          value: Type.Union([Type.Literal(4), Type.Literal(6)]),
        },
        { readOnly: true },
      ),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    role: Type.Optional(NestedRoleSchema),
    size: Type.Optional(Type.Integer({ readOnly: true })),
    start_address: Type.String({ description: 'IPv4 or IPv6 address (with mask)' }),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Active'),
          Type.Literal('Reserved'),
          Type.Literal('Deprecated'),
        ]),
        value: Type.Union([
          Type.Literal('active'),
          Type.Literal('reserved'),
          Type.Literal('deprecated'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vrf: Type.Optional(NestedVRFSchema),
  },
  { ref: 'IPRange' },
)

export type IPRange = Static<typeof IPRangeSchema>

export const ImageAttachmentSchema = Type.Object(
  {
    content_type: Type.String(),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    image_height: Type.Integer({ minimum: 0, maximum: 32767 }),
    image_width: Type.Integer({ minimum: 0, maximum: 32767 }),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.Optional(Type.String({ maxLength: 50 })),
    object_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    parent: Type.Optional(Type.Object({}, { readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ImageAttachment' },
)

export type ImageAttachment = Static<typeof ImageAttachmentSchema>

export const NestedInterfaceSchema = Type.Union([
  Type.Object(
    {
      _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
      cable: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      device: Type.Optional(NestedDeviceSchema),
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 64 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedInterface' },
  ),
  Type.Null(),
])

export type NestedInterface = Static<typeof NestedInterfaceSchema>

export const NestedL2VPNSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    identifier: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: -9223372036854776000, maximum: 9223372036854776000 }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    type: Type.Union([
      Type.Literal('vpws'),
      Type.Literal('vpls'),
      Type.Literal('vxlan'),
      Type.Literal('vxlan-evpn'),
      Type.Literal('mpls-evpn'),
      Type.Literal('pbb-evpn'),
      Type.Literal('epl'),
      Type.Literal('evpl'),
      Type.Literal('ep-lan'),
      Type.Literal('evp-lan'),
      Type.Literal('ep-tree'),
      Type.Literal('evp-tree'),
    ]),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedL2VPN' },
)

export type NestedL2VPN = Static<typeof NestedL2VPNSchema>

export const NestedL2VPNTerminationSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    l2vpn: NestedL2VPNSchema,
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedL2VPNTermination' },
)

export type NestedL2VPNTermination = Static<typeof NestedL2VPNTerminationSchema>

export const NestedVLANSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 64 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
      vid: Type.Integer({ minimum: 1, maximum: 4094 }),
    },
    { ref: 'NestedVLAN' },
  ),
  Type.Null(),
])

export type NestedVLAN = Static<typeof NestedVLANSchema>

export const NestedVirtualDeviceContextSchema = Type.Object(
  {
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    identifier: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'Numeric identifier unique to the parent device',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedVirtualDeviceContext' },
)

export type NestedVirtualDeviceContext = Static<typeof NestedVirtualDeviceContextSchema>

export const NestedWirelessLANSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    ssid: Type.String({ minLength: 1, maxLength: 32 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedWirelessLAN' },
)

export type NestedWirelessLAN = Static<typeof NestedWirelessLANSchema>

export const NestedWirelessLinkSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    ssid: Type.Optional(Type.String({ maxLength: 32 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedWirelessLink' },
)

export type NestedWirelessLink = Static<typeof NestedWirelessLinkSchema>

export const InterfaceSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    bridge: Type.Optional(NestedInterfaceSchema),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    count_fhrp_groups: Type.Optional(Type.Integer({ readOnly: true })),
    count_ipaddresses: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    duplex: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('Half'), Type.Literal('Full'), Type.Literal('Auto')]),
        value: Type.Union([Type.Literal('half'), Type.Literal('full'), Type.Literal('auto')]),
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    l2vpn_termination: Type.Optional(NestedL2VPNTerminationSchema),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    lag: Type.Optional(NestedInterfaceSchema),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mac_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    mgmt_only: Type.Optional(
      Type.Boolean({ description: 'This interface is used only for out-of-band management' }),
    ),
    mode: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Access'),
          Type.Literal('Tagged'),
          Type.Literal('Tagged (All)'),
        ]),
        value: Type.Union([
          Type.Literal('access'),
          Type.Literal('tagged'),
          Type.Literal('tagged-all'),
        ]),
      }),
    ),
    module: Type.Optional(ComponentNestedModuleSchema),
    mtu: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65536 }), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    parent: Type.Optional(NestedInterfaceSchema),
    poe_mode: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('PD'), Type.Literal('PSE')]),
        value: Type.Union([Type.Literal('pd'), Type.Literal('pse')]),
      }),
    ),
    poe_type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('802.3af (Type 1)'),
          Type.Literal('802.3at (Type 2)'),
          Type.Literal('802.3az (Type 2)'),
          Type.Literal('802.3bt (Type 3)'),
          Type.Literal('802.3bt (Type 4)'),
          Type.Literal('Passive 24V (2-pair)'),
          Type.Literal('Passive 24V (4-pair)'),
          Type.Literal('Passive 48V (2-pair)'),
          Type.Literal('Passive 48V (4-pair)'),
        ]),
        value: Type.Union([
          Type.Literal('type1-ieee802.3af'),
          Type.Literal('type2-ieee802.3at'),
          Type.Literal('type2-ieee802.3az'),
          Type.Literal('type3-ieee802.3bt'),
          Type.Literal('type4-ieee802.3bt'),
          Type.Literal('passive-24v-2pair'),
          Type.Literal('passive-24v-4pair'),
          Type.Literal('passive-48v-2pair'),
          Type.Literal('passive-48v-4pair'),
        ]),
      }),
    ),
    rf_channel: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('1 (2412 MHz)'),
          Type.Literal('2 (2417 MHz)'),
          Type.Literal('3 (2422 MHz)'),
          Type.Literal('4 (2427 MHz)'),
          Type.Literal('5 (2432 MHz)'),
          Type.Literal('6 (2437 MHz)'),
          Type.Literal('7 (2442 MHz)'),
          Type.Literal('8 (2447 MHz)'),
          Type.Literal('9 (2452 MHz)'),
          Type.Literal('10 (2457 MHz)'),
          Type.Literal('11 (2462 MHz)'),
          Type.Literal('12 (2467 MHz)'),
          Type.Literal('13 (2472 MHz)'),
          Type.Literal('32 (5160/20 MHz)'),
          Type.Literal('34 (5170/40 MHz)'),
          Type.Literal('36 (5180/20 MHz)'),
          Type.Literal('38 (5190/40 MHz)'),
          Type.Literal('40 (5200/20 MHz)'),
          Type.Literal('42 (5210/80 MHz)'),
          Type.Literal('44 (5220/20 MHz)'),
          Type.Literal('46 (5230/40 MHz)'),
          Type.Literal('48 (5240/20 MHz)'),
          Type.Literal('50 (5250/160 MHz)'),
          Type.Literal('52 (5260/20 MHz)'),
          Type.Literal('54 (5270/40 MHz)'),
          Type.Literal('56 (5280/20 MHz)'),
          Type.Literal('58 (5290/80 MHz)'),
          Type.Literal('60 (5300/20 MHz)'),
          Type.Literal('62 (5310/40 MHz)'),
          Type.Literal('64 (5320/20 MHz)'),
          Type.Literal('100 (5500/20 MHz)'),
          Type.Literal('102 (5510/40 MHz)'),
          Type.Literal('104 (5520/20 MHz)'),
          Type.Literal('106 (5530/80 MHz)'),
          Type.Literal('108 (5540/20 MHz)'),
          Type.Literal('110 (5550/40 MHz)'),
          Type.Literal('112 (5560/20 MHz)'),
          Type.Literal('114 (5570/160 MHz)'),
          Type.Literal('116 (5580/20 MHz)'),
          Type.Literal('118 (5590/40 MHz)'),
          Type.Literal('120 (5600/20 MHz)'),
          Type.Literal('122 (5610/80 MHz)'),
          Type.Literal('124 (5620/20 MHz)'),
          Type.Literal('126 (5630/40 MHz)'),
          Type.Literal('128 (5640/20 MHz)'),
          Type.Literal('132 (5660/20 MHz)'),
          Type.Literal('134 (5670/40 MHz)'),
          Type.Literal('136 (5680/20 MHz)'),
          Type.Literal('138 (5690/80 MHz)'),
          Type.Literal('140 (5700/20 MHz)'),
          Type.Literal('142 (5710/40 MHz)'),
          Type.Literal('144 (5720/20 MHz)'),
          Type.Literal('149 (5745/20 MHz)'),
          Type.Literal('151 (5755/40 MHz)'),
          Type.Literal('153 (5765/20 MHz)'),
          Type.Literal('155 (5775/80 MHz)'),
          Type.Literal('157 (5785/20 MHz)'),
          Type.Literal('159 (5795/40 MHz)'),
          Type.Literal('161 (5805/20 MHz)'),
          Type.Literal('163 (5815/160 MHz)'),
          Type.Literal('165 (5825/20 MHz)'),
          Type.Literal('167 (5835/40 MHz)'),
          Type.Literal('169 (5845/20 MHz)'),
          Type.Literal('171 (5855/80 MHz)'),
          Type.Literal('173 (5865/20 MHz)'),
          Type.Literal('175 (5875/40 MHz)'),
          Type.Literal('177 (5885/20 MHz)'),
          Type.Literal('1 (5955/20 MHz)'),
          Type.Literal('3 (5965/40 MHz)'),
          Type.Literal('5 (5975/20 MHz)'),
          Type.Literal('7 (5985/80 MHz)'),
          Type.Literal('9 (5995/20 MHz)'),
          Type.Literal('11 (6005/40 MHz)'),
          Type.Literal('13 (6015/20 MHz)'),
          Type.Literal('15 (6025/160 MHz)'),
          Type.Literal('17 (6035/20 MHz)'),
          Type.Literal('19 (6045/40 MHz)'),
          Type.Literal('21 (6055/20 MHz)'),
          Type.Literal('23 (6065/80 MHz)'),
          Type.Literal('25 (6075/20 MHz)'),
          Type.Literal('27 (6085/40 MHz)'),
          Type.Literal('29 (6095/20 MHz)'),
          Type.Literal('31 (6105/320 MHz)'),
          Type.Literal('33 (6115/20 MHz)'),
          Type.Literal('35 (6125/40 MHz)'),
          Type.Literal('37 (6135/20 MHz)'),
          Type.Literal('39 (6145/80 MHz)'),
          Type.Literal('41 (6155/20 MHz)'),
          Type.Literal('43 (6165/40 MHz)'),
          Type.Literal('45 (6175/20 MHz)'),
          Type.Literal('47 (6185/160 MHz)'),
          Type.Literal('49 (6195/20 MHz)'),
          Type.Literal('51 (6205/40 MHz)'),
          Type.Literal('53 (6215/20 MHz)'),
          Type.Literal('55 (6225/80 MHz)'),
          Type.Literal('57 (6235/20 MHz)'),
          Type.Literal('59 (6245/40 MHz)'),
          Type.Literal('61 (6255/20 MHz)'),
          Type.Literal('65 (6275/20 MHz)'),
          Type.Literal('67 (6285/40 MHz)'),
          Type.Literal('69 (6295/20 MHz)'),
          Type.Literal('71 (6305/80 MHz)'),
          Type.Literal('73 (6315/20 MHz)'),
          Type.Literal('75 (6325/40 MHz)'),
          Type.Literal('77 (6335/20 MHz)'),
          Type.Literal('79 (6345/160 MHz)'),
          Type.Literal('81 (6355/20 MHz)'),
          Type.Literal('83 (6365/40 MHz)'),
          Type.Literal('85 (6375/20 MHz)'),
          Type.Literal('87 (6385/80 MHz)'),
          Type.Literal('89 (6395/20 MHz)'),
          Type.Literal('91 (6405/40 MHz)'),
          Type.Literal('93 (6415/20 MHz)'),
          Type.Literal('95 (6425/320 MHz)'),
          Type.Literal('97 (6435/20 MHz)'),
          Type.Literal('99 (6445/40 MHz)'),
          Type.Literal('101 (6455/20 MHz)'),
          Type.Literal('103 (6465/80 MHz)'),
          Type.Literal('105 (6475/20 MHz)'),
          Type.Literal('107 (6485/40 MHz)'),
          Type.Literal('109 (6495/20 MHz)'),
          Type.Literal('111 (6505/160 MHz)'),
          Type.Literal('113 (6515/20 MHz)'),
          Type.Literal('115 (6525/40 MHz)'),
          Type.Literal('117 (6535/20 MHz)'),
          Type.Literal('119 (6545/80 MHz)'),
          Type.Literal('121 (6555/20 MHz)'),
          Type.Literal('123 (6565/40 MHz)'),
          Type.Literal('125 (6575/20 MHz)'),
          Type.Literal('129 (6595/20 MHz)'),
          Type.Literal('131 (6605/40 MHz)'),
          Type.Literal('133 (6615/20 MHz)'),
          Type.Literal('135 (6625/80 MHz)'),
          Type.Literal('137 (6635/20 MHz)'),
          Type.Literal('139 (6645/40 MHz)'),
          Type.Literal('141 (6655/20 MHz)'),
          Type.Literal('143 (6665/160 MHz)'),
          Type.Literal('145 (6675/20 MHz)'),
          Type.Literal('147 (6685/40 MHz)'),
          Type.Literal('149 (6695/20 MHz)'),
          Type.Literal('151 (6705/80 MHz)'),
          Type.Literal('153 (6715/20 MHz)'),
          Type.Literal('155 (6725/40 MHz)'),
          Type.Literal('157 (6735/20 MHz)'),
          Type.Literal('159 (6745/320 MHz)'),
          Type.Literal('161 (6755/20 MHz)'),
          Type.Literal('163 (6765/40 MHz)'),
          Type.Literal('165 (6775/20 MHz)'),
          Type.Literal('167 (6785/80 MHz)'),
          Type.Literal('169 (6795/20 MHz)'),
          Type.Literal('171 (6805/40 MHz)'),
          Type.Literal('173 (6815/20 MHz)'),
          Type.Literal('175 (6825/160 MHz)'),
          Type.Literal('177 (6835/20 MHz)'),
          Type.Literal('179 (6845/40 MHz)'),
          Type.Literal('181 (6855/20 MHz)'),
          Type.Literal('183 (6865/80 MHz)'),
          Type.Literal('185 (6875/20 MHz)'),
          Type.Literal('187 (6885/40 MHz)'),
          Type.Literal('189 (6895/20 MHz)'),
          Type.Literal('193 (6915/20 MHz)'),
          Type.Literal('195 (6925/40 MHz)'),
          Type.Literal('197 (6935/20 MHz)'),
          Type.Literal('199 (6945/80 MHz)'),
          Type.Literal('201 (6955/20 MHz)'),
          Type.Literal('203 (6965/40 MHz)'),
          Type.Literal('205 (6975/20 MHz)'),
          Type.Literal('207 (6985/160 MHz)'),
          Type.Literal('209 (6995/20 MHz)'),
          Type.Literal('211 (7005/40 MHz)'),
          Type.Literal('213 (7015/20 MHz)'),
          Type.Literal('215 (7025/80 MHz)'),
          Type.Literal('217 (7035/20 MHz)'),
          Type.Literal('219 (7045/40 MHz)'),
          Type.Literal('221 (7055/20 MHz)'),
          Type.Literal('225 (7075/20 MHz)'),
          Type.Literal('227 (7085/40 MHz)'),
          Type.Literal('229 (7095/20 MHz)'),
          Type.Literal('233 (7115/20 MHz)'),
          Type.Literal('1 (58.32/2.16 GHz)'),
          Type.Literal('2 (60.48/2.16 GHz)'),
          Type.Literal('3 (62.64/2.16 GHz)'),
          Type.Literal('4 (64.80/2.16 GHz)'),
          Type.Literal('5 (66.96/2.16 GHz)'),
          Type.Literal('6 (69.12/2.16 GHz)'),
          Type.Literal('9 (59.40/4.32 GHz)'),
          Type.Literal('10 (61.56/4.32 GHz)'),
          Type.Literal('11 (63.72/4.32 GHz)'),
          Type.Literal('12 (65.88/4.32 GHz)'),
          Type.Literal('13 (68.04/4.32 GHz)'),
          Type.Literal('17 (60.48/6.48 GHz)'),
          Type.Literal('18 (62.64/6.48 GHz)'),
          Type.Literal('19 (64.80/6.48 GHz)'),
          Type.Literal('20 (66.96/6.48 GHz)'),
          Type.Literal('25 (61.56/8.64 GHz)'),
          Type.Literal('26 (63.72/8.64 GHz)'),
          Type.Literal('27 (65.88/8.64 GHz)'),
        ]),
        value: Type.Union([
          Type.Literal('2.4g-1-2412-22'),
          Type.Literal('2.4g-2-2417-22'),
          Type.Literal('2.4g-3-2422-22'),
          Type.Literal('2.4g-4-2427-22'),
          Type.Literal('2.4g-5-2432-22'),
          Type.Literal('2.4g-6-2437-22'),
          Type.Literal('2.4g-7-2442-22'),
          Type.Literal('2.4g-8-2447-22'),
          Type.Literal('2.4g-9-2452-22'),
          Type.Literal('2.4g-10-2457-22'),
          Type.Literal('2.4g-11-2462-22'),
          Type.Literal('2.4g-12-2467-22'),
          Type.Literal('2.4g-13-2472-22'),
          Type.Literal('5g-32-5160-20'),
          Type.Literal('5g-34-5170-40'),
          Type.Literal('5g-36-5180-20'),
          Type.Literal('5g-38-5190-40'),
          Type.Literal('5g-40-5200-20'),
          Type.Literal('5g-42-5210-80'),
          Type.Literal('5g-44-5220-20'),
          Type.Literal('5g-46-5230-40'),
          Type.Literal('5g-48-5240-20'),
          Type.Literal('5g-50-5250-160'),
          Type.Literal('5g-52-5260-20'),
          Type.Literal('5g-54-5270-40'),
          Type.Literal('5g-56-5280-20'),
          Type.Literal('5g-58-5290-80'),
          Type.Literal('5g-60-5300-20'),
          Type.Literal('5g-62-5310-40'),
          Type.Literal('5g-64-5320-20'),
          Type.Literal('5g-100-5500-20'),
          Type.Literal('5g-102-5510-40'),
          Type.Literal('5g-104-5520-20'),
          Type.Literal('5g-106-5530-80'),
          Type.Literal('5g-108-5540-20'),
          Type.Literal('5g-110-5550-40'),
          Type.Literal('5g-112-5560-20'),
          Type.Literal('5g-114-5570-160'),
          Type.Literal('5g-116-5580-20'),
          Type.Literal('5g-118-5590-40'),
          Type.Literal('5g-120-5600-20'),
          Type.Literal('5g-122-5610-80'),
          Type.Literal('5g-124-5620-20'),
          Type.Literal('5g-126-5630-40'),
          Type.Literal('5g-128-5640-20'),
          Type.Literal('5g-132-5660-20'),
          Type.Literal('5g-134-5670-40'),
          Type.Literal('5g-136-5680-20'),
          Type.Literal('5g-138-5690-80'),
          Type.Literal('5g-140-5700-20'),
          Type.Literal('5g-142-5710-40'),
          Type.Literal('5g-144-5720-20'),
          Type.Literal('5g-149-5745-20'),
          Type.Literal('5g-151-5755-40'),
          Type.Literal('5g-153-5765-20'),
          Type.Literal('5g-155-5775-80'),
          Type.Literal('5g-157-5785-20'),
          Type.Literal('5g-159-5795-40'),
          Type.Literal('5g-161-5805-20'),
          Type.Literal('5g-163-5815-160'),
          Type.Literal('5g-165-5825-20'),
          Type.Literal('5g-167-5835-40'),
          Type.Literal('5g-169-5845-20'),
          Type.Literal('5g-171-5855-80'),
          Type.Literal('5g-173-5865-20'),
          Type.Literal('5g-175-5875-40'),
          Type.Literal('5g-177-5885-20'),
          Type.Literal('6g-1-5955-20'),
          Type.Literal('6g-3-5965-40'),
          Type.Literal('6g-5-5975-20'),
          Type.Literal('6g-7-5985-80'),
          Type.Literal('6g-9-5995-20'),
          Type.Literal('6g-11-6005-40'),
          Type.Literal('6g-13-6015-20'),
          Type.Literal('6g-15-6025-160'),
          Type.Literal('6g-17-6035-20'),
          Type.Literal('6g-19-6045-40'),
          Type.Literal('6g-21-6055-20'),
          Type.Literal('6g-23-6065-80'),
          Type.Literal('6g-25-6075-20'),
          Type.Literal('6g-27-6085-40'),
          Type.Literal('6g-29-6095-20'),
          Type.Literal('6g-31-6105-320'),
          Type.Literal('6g-33-6115-20'),
          Type.Literal('6g-35-6125-40'),
          Type.Literal('6g-37-6135-20'),
          Type.Literal('6g-39-6145-80'),
          Type.Literal('6g-41-6155-20'),
          Type.Literal('6g-43-6165-40'),
          Type.Literal('6g-45-6175-20'),
          Type.Literal('6g-47-6185-160'),
          Type.Literal('6g-49-6195-20'),
          Type.Literal('6g-51-6205-40'),
          Type.Literal('6g-53-6215-20'),
          Type.Literal('6g-55-6225-80'),
          Type.Literal('6g-57-6235-20'),
          Type.Literal('6g-59-6245-40'),
          Type.Literal('6g-61-6255-20'),
          Type.Literal('6g-65-6275-20'),
          Type.Literal('6g-67-6285-40'),
          Type.Literal('6g-69-6295-20'),
          Type.Literal('6g-71-6305-80'),
          Type.Literal('6g-73-6315-20'),
          Type.Literal('6g-75-6325-40'),
          Type.Literal('6g-77-6335-20'),
          Type.Literal('6g-79-6345-160'),
          Type.Literal('6g-81-6355-20'),
          Type.Literal('6g-83-6365-40'),
          Type.Literal('6g-85-6375-20'),
          Type.Literal('6g-87-6385-80'),
          Type.Literal('6g-89-6395-20'),
          Type.Literal('6g-91-6405-40'),
          Type.Literal('6g-93-6415-20'),
          Type.Literal('6g-95-6425-320'),
          Type.Literal('6g-97-6435-20'),
          Type.Literal('6g-99-6445-40'),
          Type.Literal('6g-101-6455-20'),
          Type.Literal('6g-103-6465-80'),
          Type.Literal('6g-105-6475-20'),
          Type.Literal('6g-107-6485-40'),
          Type.Literal('6g-109-6495-20'),
          Type.Literal('6g-111-6505-160'),
          Type.Literal('6g-113-6515-20'),
          Type.Literal('6g-115-6525-40'),
          Type.Literal('6g-117-6535-20'),
          Type.Literal('6g-119-6545-80'),
          Type.Literal('6g-121-6555-20'),
          Type.Literal('6g-123-6565-40'),
          Type.Literal('6g-125-6575-20'),
          Type.Literal('6g-129-6595-20'),
          Type.Literal('6g-131-6605-40'),
          Type.Literal('6g-133-6615-20'),
          Type.Literal('6g-135-6625-80'),
          Type.Literal('6g-137-6635-20'),
          Type.Literal('6g-139-6645-40'),
          Type.Literal('6g-141-6655-20'),
          Type.Literal('6g-143-6665-160'),
          Type.Literal('6g-145-6675-20'),
          Type.Literal('6g-147-6685-40'),
          Type.Literal('6g-149-6695-20'),
          Type.Literal('6g-151-6705-80'),
          Type.Literal('6g-153-6715-20'),
          Type.Literal('6g-155-6725-40'),
          Type.Literal('6g-157-6735-20'),
          Type.Literal('6g-159-6745-320'),
          Type.Literal('6g-161-6755-20'),
          Type.Literal('6g-163-6765-40'),
          Type.Literal('6g-165-6775-20'),
          Type.Literal('6g-167-6785-80'),
          Type.Literal('6g-169-6795-20'),
          Type.Literal('6g-171-6805-40'),
          Type.Literal('6g-173-6815-20'),
          Type.Literal('6g-175-6825-160'),
          Type.Literal('6g-177-6835-20'),
          Type.Literal('6g-179-6845-40'),
          Type.Literal('6g-181-6855-20'),
          Type.Literal('6g-183-6865-80'),
          Type.Literal('6g-185-6875-20'),
          Type.Literal('6g-187-6885-40'),
          Type.Literal('6g-189-6895-20'),
          Type.Literal('6g-193-6915-20'),
          Type.Literal('6g-195-6925-40'),
          Type.Literal('6g-197-6935-20'),
          Type.Literal('6g-199-6945-80'),
          Type.Literal('6g-201-6955-20'),
          Type.Literal('6g-203-6965-40'),
          Type.Literal('6g-205-6975-20'),
          Type.Literal('6g-207-6985-160'),
          Type.Literal('6g-209-6995-20'),
          Type.Literal('6g-211-7005-40'),
          Type.Literal('6g-213-7015-20'),
          Type.Literal('6g-215-7025-80'),
          Type.Literal('6g-217-7035-20'),
          Type.Literal('6g-219-7045-40'),
          Type.Literal('6g-221-7055-20'),
          Type.Literal('6g-225-7075-20'),
          Type.Literal('6g-227-7085-40'),
          Type.Literal('6g-229-7095-20'),
          Type.Literal('6g-233-7115-20'),
          Type.Literal('60g-1-58320-2160'),
          Type.Literal('60g-2-60480-2160'),
          Type.Literal('60g-3-62640-2160'),
          Type.Literal('60g-4-64800-2160'),
          Type.Literal('60g-5-66960-2160'),
          Type.Literal('60g-6-69120-2160'),
          Type.Literal('60g-9-59400-4320'),
          Type.Literal('60g-10-61560-4320'),
          Type.Literal('60g-11-63720-4320'),
          Type.Literal('60g-12-65880-4320'),
          Type.Literal('60g-13-68040-4320'),
          Type.Literal('60g-17-60480-6480'),
          Type.Literal('60g-18-62640-6480'),
          Type.Literal('60g-19-64800-6480'),
          Type.Literal('60g-20-66960-6480'),
          Type.Literal('60g-25-61560-6480'),
          Type.Literal('60g-26-63720-6480'),
          Type.Literal('60g-27-65880-6480'),
        ]),
      }),
    ),
    rf_channel_frequency: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    rf_channel_width: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    rf_role: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('Access point'), Type.Literal('Station')]),
        value: Type.Union([Type.Literal('ap'), Type.Literal('station')]),
      }),
    ),
    speed: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    tagged_vlans: Type.Optional(Type.Array(NestedVLANSchema, { uniqueItems: true })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tx_power: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 127 }), Type.Null()])),
    type: Type.Object({
      label: Type.Union([
        Type.Literal('Virtual'),
        Type.Literal('Bridge'),
        Type.Literal('Link Aggregation Group (LAG)'),
        Type.Literal('100BASE-FX (10/100ME FIBER)'),
        Type.Literal('100BASE-LFX (10/100ME FIBER)'),
        Type.Literal('100BASE-TX (10/100ME)'),
        Type.Literal('100BASE-T1 (10/100ME Single Pair)'),
        Type.Literal('1000BASE-T (1GE)'),
        Type.Literal('2.5GBASE-T (2.5GE)'),
        Type.Literal('5GBASE-T (5GE)'),
        Type.Literal('10GBASE-T (10GE)'),
        Type.Literal('10GBASE-CX4 (10GE)'),
        Type.Literal('GBIC (1GE)'),
        Type.Literal('SFP (1GE)'),
        Type.Literal('SFP+ (10GE)'),
        Type.Literal('XFP (10GE)'),
        Type.Literal('XENPAK (10GE)'),
        Type.Literal('X2 (10GE)'),
        Type.Literal('SFP28 (25GE)'),
        Type.Literal('SFP56 (50GE)'),
        Type.Literal('QSFP+ (40GE)'),
        Type.Literal('QSFP28 (50GE)'),
        Type.Literal('CFP (100GE)'),
        Type.Literal('CFP2 (100GE)'),
        Type.Literal('CFP2 (200GE)'),
        Type.Literal('CFP4 (100GE)'),
        Type.Literal('Cisco CPAK (100GE)'),
        Type.Literal('QSFP28 (100GE)'),
        Type.Literal('QSFP56 (200GE)'),
        Type.Literal('QSFP-DD (400GE)'),
        Type.Literal('OSFP (400GE)'),
        Type.Literal('QSFP-DD (800GE)'),
        Type.Literal('OSFP (800GE)'),
        Type.Literal('1000BASE-KX (1GE)'),
        Type.Literal('10GBASE-KR (10GE)'),
        Type.Literal('10GBASE-KX4 (10GE)'),
        Type.Literal('25GBASE-KR (25GE)'),
        Type.Literal('40GBASE-KR4 (40GE)'),
        Type.Literal('50GBASE-KR (50GE)'),
        Type.Literal('100GBASE-KP4 (100GE)'),
        Type.Literal('100GBASE-KR2 (100GE)'),
        Type.Literal('100GBASE-KR4 (100GE)'),
        Type.Literal('IEEE 802.11a'),
        Type.Literal('IEEE 802.11b/g'),
        Type.Literal('IEEE 802.11n'),
        Type.Literal('IEEE 802.11ac'),
        Type.Literal('IEEE 802.11ad'),
        Type.Literal('IEEE 802.11ax'),
        Type.Literal('IEEE 802.11ay'),
        Type.Literal('IEEE 802.15.1 (Bluetooth)'),
        Type.Literal('Other (Wireless)'),
        Type.Literal('GSM'),
        Type.Literal('CDMA'),
        Type.Literal('LTE'),
        Type.Literal('OC-3/STM-1'),
        Type.Literal('OC-12/STM-4'),
        Type.Literal('OC-48/STM-16'),
        Type.Literal('OC-192/STM-64'),
        Type.Literal('OC-768/STM-256'),
        Type.Literal('OC-1920/STM-640'),
        Type.Literal('OC-3840/STM-1234'),
        Type.Literal('SFP (1GFC)'),
        Type.Literal('SFP (2GFC)'),
        Type.Literal('SFP (4GFC)'),
        Type.Literal('SFP+ (8GFC)'),
        Type.Literal('SFP+ (16GFC)'),
        Type.Literal('SFP28 (32GFC)'),
        Type.Literal('QSFP+ (64GFC)'),
        Type.Literal('QSFP28 (128GFC)'),
        Type.Literal('SDR (2 Gbps)'),
        Type.Literal('DDR (4 Gbps)'),
        Type.Literal('QDR (8 Gbps)'),
        Type.Literal('FDR10 (10 Gbps)'),
        Type.Literal('FDR (13.5 Gbps)'),
        Type.Literal('EDR (25 Gbps)'),
        Type.Literal('HDR (50 Gbps)'),
        Type.Literal('NDR (100 Gbps)'),
        Type.Literal('XDR (250 Gbps)'),
        Type.Literal('T1 (1.544 Mbps)'),
        Type.Literal('E1 (2.048 Mbps)'),
        Type.Literal('T3 (45 Mbps)'),
        Type.Literal('E3 (34 Mbps)'),
        Type.Literal('xDSL'),
        Type.Literal('DOCSIS'),
        Type.Literal('GPON (2.5 Gbps / 1.25 Gps)'),
        Type.Literal('XG-PON (10 Gbps / 2.5 Gbps)'),
        Type.Literal('XGS-PON (10 Gbps)'),
        Type.Literal('NG-PON2 (TWDM-PON) (4x10 Gbps)'),
        Type.Literal('EPON (1 Gbps)'),
        Type.Literal('10G-EPON (10 Gbps)'),
        Type.Literal('Cisco StackWise'),
        Type.Literal('Cisco StackWise Plus'),
        Type.Literal('Cisco FlexStack'),
        Type.Literal('Cisco FlexStack Plus'),
        Type.Literal('Cisco StackWise-80'),
        Type.Literal('Cisco StackWise-160'),
        Type.Literal('Cisco StackWise-320'),
        Type.Literal('Cisco StackWise-480'),
        Type.Literal('Cisco StackWise-1T'),
        Type.Literal('Juniper VCP'),
        Type.Literal('Extreme SummitStack'),
        Type.Literal('Extreme SummitStack-128'),
        Type.Literal('Extreme SummitStack-256'),
        Type.Literal('Extreme SummitStack-512'),
        Type.Literal('Other'),
      ]),
      value: Type.Union([
        Type.Literal('virtual'),
        Type.Literal('bridge'),
        Type.Literal('lag'),
        Type.Literal('100base-fx'),
        Type.Literal('100base-lfx'),
        Type.Literal('100base-tx'),
        Type.Literal('100base-t1'),
        Type.Literal('1000base-t'),
        Type.Literal('2.5gbase-t'),
        Type.Literal('5gbase-t'),
        Type.Literal('10gbase-t'),
        Type.Literal('10gbase-cx4'),
        Type.Literal('1000base-x-gbic'),
        Type.Literal('1000base-x-sfp'),
        Type.Literal('10gbase-x-sfpp'),
        Type.Literal('10gbase-x-xfp'),
        Type.Literal('10gbase-x-xenpak'),
        Type.Literal('10gbase-x-x2'),
        Type.Literal('25gbase-x-sfp28'),
        Type.Literal('50gbase-x-sfp56'),
        Type.Literal('40gbase-x-qsfpp'),
        Type.Literal('50gbase-x-sfp28'),
        Type.Literal('100gbase-x-cfp'),
        Type.Literal('100gbase-x-cfp2'),
        Type.Literal('200gbase-x-cfp2'),
        Type.Literal('100gbase-x-cfp4'),
        Type.Literal('100gbase-x-cpak'),
        Type.Literal('100gbase-x-qsfp28'),
        Type.Literal('200gbase-x-qsfp56'),
        Type.Literal('400gbase-x-qsfpdd'),
        Type.Literal('400gbase-x-osfp'),
        Type.Literal('800gbase-x-qsfpdd'),
        Type.Literal('800gbase-x-osfp'),
        Type.Literal('1000base-kx'),
        Type.Literal('10gbase-kr'),
        Type.Literal('10gbase-kx4'),
        Type.Literal('25gbase-kr'),
        Type.Literal('40gbase-kr4'),
        Type.Literal('50gbase-kr'),
        Type.Literal('100gbase-kp4'),
        Type.Literal('100gbase-kr2'),
        Type.Literal('100gbase-kr4'),
        Type.Literal('ieee802.11a'),
        Type.Literal('ieee802.11g'),
        Type.Literal('ieee802.11n'),
        Type.Literal('ieee802.11ac'),
        Type.Literal('ieee802.11ad'),
        Type.Literal('ieee802.11ax'),
        Type.Literal('ieee802.11ay'),
        Type.Literal('ieee802.15.1'),
        Type.Literal('other-wireless'),
        Type.Literal('gsm'),
        Type.Literal('cdma'),
        Type.Literal('lte'),
        Type.Literal('sonet-oc3'),
        Type.Literal('sonet-oc12'),
        Type.Literal('sonet-oc48'),
        Type.Literal('sonet-oc192'),
        Type.Literal('sonet-oc768'),
        Type.Literal('sonet-oc1920'),
        Type.Literal('sonet-oc3840'),
        Type.Literal('1gfc-sfp'),
        Type.Literal('2gfc-sfp'),
        Type.Literal('4gfc-sfp'),
        Type.Literal('8gfc-sfpp'),
        Type.Literal('16gfc-sfpp'),
        Type.Literal('32gfc-sfp28'),
        Type.Literal('64gfc-qsfpp'),
        Type.Literal('128gfc-qsfp28'),
        Type.Literal('infiniband-sdr'),
        Type.Literal('infiniband-ddr'),
        Type.Literal('infiniband-qdr'),
        Type.Literal('infiniband-fdr10'),
        Type.Literal('infiniband-fdr'),
        Type.Literal('infiniband-edr'),
        Type.Literal('infiniband-hdr'),
        Type.Literal('infiniband-ndr'),
        Type.Literal('infiniband-xdr'),
        Type.Literal('t1'),
        Type.Literal('e1'),
        Type.Literal('t3'),
        Type.Literal('e3'),
        Type.Literal('xdsl'),
        Type.Literal('docsis'),
        Type.Literal('gpon'),
        Type.Literal('xg-pon'),
        Type.Literal('xgs-pon'),
        Type.Literal('ng-pon2'),
        Type.Literal('epon'),
        Type.Literal('10g-epon'),
        Type.Literal('cisco-stackwise'),
        Type.Literal('cisco-stackwise-plus'),
        Type.Literal('cisco-flexstack'),
        Type.Literal('cisco-flexstack-plus'),
        Type.Literal('cisco-stackwise-80'),
        Type.Literal('cisco-stackwise-160'),
        Type.Literal('cisco-stackwise-320'),
        Type.Literal('cisco-stackwise-480'),
        Type.Literal('cisco-stackwise-1t'),
        Type.Literal('juniper-vcp'),
        Type.Literal('extreme-summitstack'),
        Type.Literal('extreme-summitstack-128'),
        Type.Literal('extreme-summitstack-256'),
        Type.Literal('extreme-summitstack-512'),
        Type.Literal('other'),
      ]),
    }),
    untagged_vlan: Type.Optional(NestedVLANSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vdcs: Type.Optional(Type.Array(NestedVirtualDeviceContextSchema, { uniqueItems: true })),
    vrf: Type.Optional(NestedVRFSchema),
    wireless_lans: Type.Optional(Type.Array(NestedWirelessLANSchema, { uniqueItems: true })),
    wireless_link: Type.Optional(NestedWirelessLinkSchema),
    wwn: Type.Optional(
      Type.Union([Type.String({ description: '64-bit World Wide Name' }), Type.Null()]),
    ),
  },
  { ref: 'Interface' },
)

export type Interface = Static<typeof InterfaceSchema>

export const InterfaceTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(NestedDeviceTypeSchema),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    mgmt_only: Type.Optional(Type.Boolean()),
    module_type: Type.Optional(NestedModuleTypeSchema),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    poe_mode: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('PD'), Type.Literal('PSE')]),
        value: Type.Union([Type.Literal('pd'), Type.Literal('pse')]),
      }),
    ),
    poe_type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('802.3af (Type 1)'),
          Type.Literal('802.3at (Type 2)'),
          Type.Literal('802.3az (Type 2)'),
          Type.Literal('802.3bt (Type 3)'),
          Type.Literal('802.3bt (Type 4)'),
          Type.Literal('Passive 24V (2-pair)'),
          Type.Literal('Passive 24V (4-pair)'),
          Type.Literal('Passive 48V (2-pair)'),
          Type.Literal('Passive 48V (4-pair)'),
        ]),
        value: Type.Union([
          Type.Literal('type1-ieee802.3af'),
          Type.Literal('type2-ieee802.3at'),
          Type.Literal('type2-ieee802.3az'),
          Type.Literal('type3-ieee802.3bt'),
          Type.Literal('type4-ieee802.3bt'),
          Type.Literal('passive-24v-2pair'),
          Type.Literal('passive-24v-4pair'),
          Type.Literal('passive-48v-2pair'),
          Type.Literal('passive-48v-4pair'),
        ]),
      }),
    ),
    type: Type.Object({
      label: Type.Union([
        Type.Literal('Virtual'),
        Type.Literal('Bridge'),
        Type.Literal('Link Aggregation Group (LAG)'),
        Type.Literal('100BASE-FX (10/100ME FIBER)'),
        Type.Literal('100BASE-LFX (10/100ME FIBER)'),
        Type.Literal('100BASE-TX (10/100ME)'),
        Type.Literal('100BASE-T1 (10/100ME Single Pair)'),
        Type.Literal('1000BASE-T (1GE)'),
        Type.Literal('2.5GBASE-T (2.5GE)'),
        Type.Literal('5GBASE-T (5GE)'),
        Type.Literal('10GBASE-T (10GE)'),
        Type.Literal('10GBASE-CX4 (10GE)'),
        Type.Literal('GBIC (1GE)'),
        Type.Literal('SFP (1GE)'),
        Type.Literal('SFP+ (10GE)'),
        Type.Literal('XFP (10GE)'),
        Type.Literal('XENPAK (10GE)'),
        Type.Literal('X2 (10GE)'),
        Type.Literal('SFP28 (25GE)'),
        Type.Literal('SFP56 (50GE)'),
        Type.Literal('QSFP+ (40GE)'),
        Type.Literal('QSFP28 (50GE)'),
        Type.Literal('CFP (100GE)'),
        Type.Literal('CFP2 (100GE)'),
        Type.Literal('CFP2 (200GE)'),
        Type.Literal('CFP4 (100GE)'),
        Type.Literal('Cisco CPAK (100GE)'),
        Type.Literal('QSFP28 (100GE)'),
        Type.Literal('QSFP56 (200GE)'),
        Type.Literal('QSFP-DD (400GE)'),
        Type.Literal('OSFP (400GE)'),
        Type.Literal('QSFP-DD (800GE)'),
        Type.Literal('OSFP (800GE)'),
        Type.Literal('1000BASE-KX (1GE)'),
        Type.Literal('10GBASE-KR (10GE)'),
        Type.Literal('10GBASE-KX4 (10GE)'),
        Type.Literal('25GBASE-KR (25GE)'),
        Type.Literal('40GBASE-KR4 (40GE)'),
        Type.Literal('50GBASE-KR (50GE)'),
        Type.Literal('100GBASE-KP4 (100GE)'),
        Type.Literal('100GBASE-KR2 (100GE)'),
        Type.Literal('100GBASE-KR4 (100GE)'),
        Type.Literal('IEEE 802.11a'),
        Type.Literal('IEEE 802.11b/g'),
        Type.Literal('IEEE 802.11n'),
        Type.Literal('IEEE 802.11ac'),
        Type.Literal('IEEE 802.11ad'),
        Type.Literal('IEEE 802.11ax'),
        Type.Literal('IEEE 802.11ay'),
        Type.Literal('IEEE 802.15.1 (Bluetooth)'),
        Type.Literal('Other (Wireless)'),
        Type.Literal('GSM'),
        Type.Literal('CDMA'),
        Type.Literal('LTE'),
        Type.Literal('OC-3/STM-1'),
        Type.Literal('OC-12/STM-4'),
        Type.Literal('OC-48/STM-16'),
        Type.Literal('OC-192/STM-64'),
        Type.Literal('OC-768/STM-256'),
        Type.Literal('OC-1920/STM-640'),
        Type.Literal('OC-3840/STM-1234'),
        Type.Literal('SFP (1GFC)'),
        Type.Literal('SFP (2GFC)'),
        Type.Literal('SFP (4GFC)'),
        Type.Literal('SFP+ (8GFC)'),
        Type.Literal('SFP+ (16GFC)'),
        Type.Literal('SFP28 (32GFC)'),
        Type.Literal('QSFP+ (64GFC)'),
        Type.Literal('QSFP28 (128GFC)'),
        Type.Literal('SDR (2 Gbps)'),
        Type.Literal('DDR (4 Gbps)'),
        Type.Literal('QDR (8 Gbps)'),
        Type.Literal('FDR10 (10 Gbps)'),
        Type.Literal('FDR (13.5 Gbps)'),
        Type.Literal('EDR (25 Gbps)'),
        Type.Literal('HDR (50 Gbps)'),
        Type.Literal('NDR (100 Gbps)'),
        Type.Literal('XDR (250 Gbps)'),
        Type.Literal('T1 (1.544 Mbps)'),
        Type.Literal('E1 (2.048 Mbps)'),
        Type.Literal('T3 (45 Mbps)'),
        Type.Literal('E3 (34 Mbps)'),
        Type.Literal('xDSL'),
        Type.Literal('DOCSIS'),
        Type.Literal('GPON (2.5 Gbps / 1.25 Gps)'),
        Type.Literal('XG-PON (10 Gbps / 2.5 Gbps)'),
        Type.Literal('XGS-PON (10 Gbps)'),
        Type.Literal('NG-PON2 (TWDM-PON) (4x10 Gbps)'),
        Type.Literal('EPON (1 Gbps)'),
        Type.Literal('10G-EPON (10 Gbps)'),
        Type.Literal('Cisco StackWise'),
        Type.Literal('Cisco StackWise Plus'),
        Type.Literal('Cisco FlexStack'),
        Type.Literal('Cisco FlexStack Plus'),
        Type.Literal('Cisco StackWise-80'),
        Type.Literal('Cisco StackWise-160'),
        Type.Literal('Cisco StackWise-320'),
        Type.Literal('Cisco StackWise-480'),
        Type.Literal('Cisco StackWise-1T'),
        Type.Literal('Juniper VCP'),
        Type.Literal('Extreme SummitStack'),
        Type.Literal('Extreme SummitStack-128'),
        Type.Literal('Extreme SummitStack-256'),
        Type.Literal('Extreme SummitStack-512'),
        Type.Literal('Other'),
      ]),
      value: Type.Union([
        Type.Literal('virtual'),
        Type.Literal('bridge'),
        Type.Literal('lag'),
        Type.Literal('100base-fx'),
        Type.Literal('100base-lfx'),
        Type.Literal('100base-tx'),
        Type.Literal('100base-t1'),
        Type.Literal('1000base-t'),
        Type.Literal('2.5gbase-t'),
        Type.Literal('5gbase-t'),
        Type.Literal('10gbase-t'),
        Type.Literal('10gbase-cx4'),
        Type.Literal('1000base-x-gbic'),
        Type.Literal('1000base-x-sfp'),
        Type.Literal('10gbase-x-sfpp'),
        Type.Literal('10gbase-x-xfp'),
        Type.Literal('10gbase-x-xenpak'),
        Type.Literal('10gbase-x-x2'),
        Type.Literal('25gbase-x-sfp28'),
        Type.Literal('50gbase-x-sfp56'),
        Type.Literal('40gbase-x-qsfpp'),
        Type.Literal('50gbase-x-sfp28'),
        Type.Literal('100gbase-x-cfp'),
        Type.Literal('100gbase-x-cfp2'),
        Type.Literal('200gbase-x-cfp2'),
        Type.Literal('100gbase-x-cfp4'),
        Type.Literal('100gbase-x-cpak'),
        Type.Literal('100gbase-x-qsfp28'),
        Type.Literal('200gbase-x-qsfp56'),
        Type.Literal('400gbase-x-qsfpdd'),
        Type.Literal('400gbase-x-osfp'),
        Type.Literal('800gbase-x-qsfpdd'),
        Type.Literal('800gbase-x-osfp'),
        Type.Literal('1000base-kx'),
        Type.Literal('10gbase-kr'),
        Type.Literal('10gbase-kx4'),
        Type.Literal('25gbase-kr'),
        Type.Literal('40gbase-kr4'),
        Type.Literal('50gbase-kr'),
        Type.Literal('100gbase-kp4'),
        Type.Literal('100gbase-kr2'),
        Type.Literal('100gbase-kr4'),
        Type.Literal('ieee802.11a'),
        Type.Literal('ieee802.11g'),
        Type.Literal('ieee802.11n'),
        Type.Literal('ieee802.11ac'),
        Type.Literal('ieee802.11ad'),
        Type.Literal('ieee802.11ax'),
        Type.Literal('ieee802.11ay'),
        Type.Literal('ieee802.15.1'),
        Type.Literal('other-wireless'),
        Type.Literal('gsm'),
        Type.Literal('cdma'),
        Type.Literal('lte'),
        Type.Literal('sonet-oc3'),
        Type.Literal('sonet-oc12'),
        Type.Literal('sonet-oc48'),
        Type.Literal('sonet-oc192'),
        Type.Literal('sonet-oc768'),
        Type.Literal('sonet-oc1920'),
        Type.Literal('sonet-oc3840'),
        Type.Literal('1gfc-sfp'),
        Type.Literal('2gfc-sfp'),
        Type.Literal('4gfc-sfp'),
        Type.Literal('8gfc-sfpp'),
        Type.Literal('16gfc-sfpp'),
        Type.Literal('32gfc-sfp28'),
        Type.Literal('64gfc-qsfpp'),
        Type.Literal('128gfc-qsfp28'),
        Type.Literal('infiniband-sdr'),
        Type.Literal('infiniband-ddr'),
        Type.Literal('infiniband-qdr'),
        Type.Literal('infiniband-fdr10'),
        Type.Literal('infiniband-fdr'),
        Type.Literal('infiniband-edr'),
        Type.Literal('infiniband-hdr'),
        Type.Literal('infiniband-ndr'),
        Type.Literal('infiniband-xdr'),
        Type.Literal('t1'),
        Type.Literal('e1'),
        Type.Literal('t3'),
        Type.Literal('e3'),
        Type.Literal('xdsl'),
        Type.Literal('docsis'),
        Type.Literal('gpon'),
        Type.Literal('xg-pon'),
        Type.Literal('xgs-pon'),
        Type.Literal('ng-pon2'),
        Type.Literal('epon'),
        Type.Literal('10g-epon'),
        Type.Literal('cisco-stackwise'),
        Type.Literal('cisco-stackwise-plus'),
        Type.Literal('cisco-flexstack'),
        Type.Literal('cisco-flexstack-plus'),
        Type.Literal('cisco-stackwise-80'),
        Type.Literal('cisco-stackwise-160'),
        Type.Literal('cisco-stackwise-320'),
        Type.Literal('cisco-stackwise-480'),
        Type.Literal('cisco-stackwise-1t'),
        Type.Literal('juniper-vcp'),
        Type.Literal('extreme-summitstack'),
        Type.Literal('extreme-summitstack-128'),
        Type.Literal('extreme-summitstack-256'),
        Type.Literal('extreme-summitstack-512'),
        Type.Literal('other'),
      ]),
    }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'InterfaceTemplate' },
)

export type InterfaceTemplate = Static<typeof InterfaceTemplateSchema>

export const NestedInventoryItemRoleSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      inventoryitem_count: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedInventoryItemRole' },
  ),
  Type.Null(),
])

export type NestedInventoryItemRole = Static<typeof NestedInventoryItemRoleSchema>

export const InventoryItemSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    asset_tag: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: 'A unique tag used to identify this item' }),
        Type.Null(),
      ]),
    ),
    component: Type.Optional(Type.Object({}, { readOnly: true })),
    component_id: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 9223372036854776000 }), Type.Null()]),
    ),
    component_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    discovered: Type.Optional(
      Type.Boolean({ description: 'This item was automatically discovered' }),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    manufacturer: Type.Optional(NestedManufacturerSchema),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    part_id: Type.Optional(
      Type.String({ maxLength: 50, description: 'Manufacturer-assigned part identifier' }),
    ),
    role: Type.Optional(NestedInventoryItemRoleSchema),
    serial: Type.Optional(Type.String({ maxLength: 50 })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'InventoryItem' },
)

export type InventoryItem = Static<typeof InventoryItemSchema>

export const InventoryItemRoleSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    inventoryitem_count: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'InventoryItemRole' },
)

export type InventoryItemRole = Static<typeof InventoryItemRoleSchema>

export const InventoryItemTemplateSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    component: Type.Optional(Type.Object({}, { readOnly: true })),
    component_id: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 9223372036854776000 }), Type.Null()]),
    ),
    component_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: NestedDeviceTypeSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    manufacturer: Type.Optional(NestedManufacturerSchema),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    part_id: Type.Optional(
      Type.String({ maxLength: 50, description: 'Manufacturer-assigned part identifier' }),
    ),
    role: Type.Optional(NestedInventoryItemRoleSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'InventoryItemTemplate' },
)

export type InventoryItemTemplate = Static<typeof InventoryItemTemplateSchema>

export const NestedUserSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      minLength: 1,
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
  },
  { ref: 'NestedUser' },
)

export type NestedUser = Static<typeof NestedUserSchema>

export const JobResultSchema = Type.Object(
  {
    completed: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    data: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    interval: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: 'Recurrence interval (in minutes)',
        }),
        Type.Null(),
      ]),
    ),
    job_id: Type.String({ format: 'uuid' }),
    name: Type.String({ minLength: 1, maxLength: 255 }),
    obj_type: Type.Optional(Type.String({ readOnly: true })),
    scheduled: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    started: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    status: Type.Optional(
      Type.Object(
        {
          label: Type.Union([
            Type.Literal('Pending'),
            Type.Literal('Scheduled'),
            Type.Literal('Running'),
            Type.Literal('Completed'),
            Type.Literal('Errored'),
            Type.Literal('Failed'),
          ]),
          value: Type.Union([
            Type.Literal('pending'),
            Type.Literal('scheduled'),
            Type.Literal('running'),
            Type.Literal('completed'),
            Type.Literal('errored'),
            Type.Literal('failed'),
          ]),
        },
        { readOnly: true },
      ),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    user: Type.Optional(NestedUserSchema),
  },
  { ref: 'JobResult' },
)

export type JobResult = Static<typeof JobResultSchema>

export const JournalEntrySchema = Type.Object(
  {
    assigned_object: Type.Optional(Type.Object({}, { readOnly: true })),
    assigned_object_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    assigned_object_type: Type.String(),
    comments: Type.String({ minLength: 1 }),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    created_by: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    kind: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Info'),
          Type.Literal('Success'),
          Type.Literal('Warning'),
          Type.Literal('Danger'),
        ]),
        value: Type.Union([
          Type.Literal('info'),
          Type.Literal('success'),
          Type.Literal('warning'),
          Type.Literal('danger'),
        ]),
      }),
    ),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'JournalEntry' },
)

export type JournalEntry = Static<typeof JournalEntrySchema>

export const NestedRouteTargetSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({
      minLength: 1,
      maxLength: 21,
      description: 'Route target value (formatted in accordance with RFC 4360)',
    }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedRouteTarget' },
)

export type NestedRouteTarget = Static<typeof NestedRouteTargetSchema>

export const L2VPNSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    export_targets: Type.Optional(Type.Array(NestedRouteTargetSchema, { uniqueItems: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    identifier: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: -9223372036854776000, maximum: 9223372036854776000 }),
        Type.Null(),
      ]),
    ),
    import_targets: Type.Optional(Type.Array(NestedRouteTargetSchema, { uniqueItems: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('VPWS'),
          Type.Literal('VPLS'),
          Type.Literal('VXLAN'),
          Type.Literal('VXLAN-EVPN'),
          Type.Literal('MPLS EVPN'),
          Type.Literal('PBB EVPN'),
          Type.Literal('EPL'),
          Type.Literal('EVPL'),
          Type.Literal('Ethernet Private LAN'),
          Type.Literal('Ethernet Virtual Private LAN'),
          Type.Literal('Ethernet Private Tree'),
          Type.Literal('Ethernet Virtual Private Tree'),
        ]),
        value: Type.Union([
          Type.Literal('vpws'),
          Type.Literal('vpls'),
          Type.Literal('vxlan'),
          Type.Literal('vxlan-evpn'),
          Type.Literal('mpls-evpn'),
          Type.Literal('pbb-evpn'),
          Type.Literal('epl'),
          Type.Literal('evpl'),
          Type.Literal('ep-lan'),
          Type.Literal('evp-lan'),
          Type.Literal('ep-tree'),
          Type.Literal('evp-tree'),
        ]),
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'L2VPN' },
)

export type L2VPN = Static<typeof L2VPNSchema>

export const L2VPNTerminationSchema = Type.Object(
  {
    assigned_object: Type.Optional(Type.Object({}, { readOnly: true })),
    assigned_object_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    assigned_object_type: Type.String(),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    l2vpn: NestedL2VPNSchema,
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'L2VPNTermination' },
)

export type L2VPNTermination = Static<typeof L2VPNTerminationSchema>

export const LocationSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(NestedLocationSchema),
    rack_count: Type.Optional(Type.Integer({ readOnly: true })),
    site: NestedSiteSchema,
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Planned'),
          Type.Literal('Staging'),
          Type.Literal('Active'),
          Type.Literal('Decommissioning'),
          Type.Literal('Retired'),
        ]),
        value: Type.Union([
          Type.Literal('planned'),
          Type.Literal('staging'),
          Type.Literal('active'),
          Type.Literal('decommissioning'),
          Type.Literal('retired'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const ManufacturerSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    devicetype_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    inventoryitem_count: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    platform_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Manufacturer' },
)

export type Manufacturer = Static<typeof ManufacturerSchema>

export const NestedModuleSchema = Type.Object(
  {
    device: Type.Optional(NestedDeviceSchema),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    module_bay: Type.Optional(ModuleNestedModuleBaySchema),
    module_type: Type.Optional(NestedModuleTypeSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedModule' },
)

export type NestedModule = Static<typeof NestedModuleSchema>

export const NestedModuleBaySchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    module: Type.Optional(NestedModuleSchema),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedModuleBay' },
)

export type NestedModuleBay = Static<typeof NestedModuleBaySchema>

export const ModuleSchema = Type.Object(
  {
    asset_tag: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: 'A unique tag used to identify this device' }),
        Type.Null(),
      ]),
    ),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_bay: NestedModuleBaySchema,
    module_type: NestedModuleTypeSchema,
    serial: Type.Optional(Type.String({ maxLength: 50 })),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Offline'),
          Type.Literal('Active'),
          Type.Literal('Planned'),
          Type.Literal('Staged'),
          Type.Literal('Failed'),
          Type.Literal('Decommissioning'),
        ]),
        value: Type.Union([
          Type.Literal('offline'),
          Type.Literal('active'),
          Type.Literal('planned'),
          Type.Literal('staged'),
          Type.Literal('failed'),
          Type.Literal('decommissioning'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Module' },
)

export type Module = Static<typeof ModuleSchema>

export const ModuleBayNestedModuleSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      serial: Type.Optional(Type.String({ maxLength: 50 })),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'ModuleBayNestedModule' },
  ),
  Type.Null(),
])

export type ModuleBayNestedModule = Static<typeof ModuleBayNestedModuleSchema>

export const ModuleBaySchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    installed_module: Type.Optional(ModuleBayNestedModuleSchema),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    position: Type.Optional(
      Type.String({
        maxLength: 30,
        description: 'Identifier to reference when renaming installed components',
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ModuleBay' },
)

export type ModuleBay = Static<typeof ModuleBaySchema>

export const ModuleBayTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: NestedDeviceTypeSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    position: Type.Optional(
      Type.String({
        maxLength: 30,
        description: 'Identifier to reference when renaming installed components',
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ModuleBayTemplate' },
)

export type ModuleBayTemplate = Static<typeof ModuleBayTemplateSchema>

export const ModuleTypeSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    manufacturer: NestedManufacturerSchema,
    model: Type.String({ minLength: 1, maxLength: 100 }),
    part_number: Type.Optional(
      Type.String({ maxLength: 50, description: 'Discrete part number (optional)' }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    weight: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    weight_unit: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Kilograms'),
          Type.Literal('Grams'),
          Type.Literal('Pounds'),
          Type.Literal('Ounces'),
        ]),
        value: Type.Union([
          Type.Literal('kg'),
          Type.Literal('g'),
          Type.Literal('lb'),
          Type.Literal('oz'),
        ]),
      }),
    ),
  },
  { ref: 'ModuleType' },
)

export type ModuleType = Static<typeof ModuleTypeSchema>

export const NestedASNSchema = Type.Object(
  {
    asn: Type.Integer({
      minimum: 1,
      maximum: 4294967295,
      description: '32-bit autonomous system number',
    }),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedASN' },
)

export type NestedASN = Static<typeof NestedASNSchema>

export const NestedGroupSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 150 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedGroup' },
)

export type NestedGroup = Static<typeof NestedGroupSchema>

export const NestedPowerPanelSchema = Type.Object(
  {
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    powerfeed_count: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'NestedPowerPanel' },
)

export type NestedPowerPanel = Static<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = Type.Union([
  Type.Object(
    {
      _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
      cable: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      device: Type.Optional(NestedDeviceSchema),
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 64 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedPowerPort' },
  ),
  Type.Null(),
])

export type NestedPowerPort = Static<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({
        minLength: 1,
        maxLength: 64,
        description:
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
      }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedPowerPortTemplate' },
  ),
  Type.Null(),
])

export type NestedPowerPortTemplate = Static<typeof NestedPowerPortTemplateSchema>

export const NestedRackRoleSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      rack_count: Type.Optional(Type.Integer({ readOnly: true })),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedRackRole' },
  ),
  Type.Null(),
])

export type NestedRackRole = Static<typeof NestedRackRoleSchema>

export const NestedVirtualMachineSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 64 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    },
    { ref: 'NestedVirtualMachine' },
  ),
  Type.Null(),
])

export type NestedVirtualMachine = Static<typeof NestedVirtualMachineSchema>

export const NestedVMInterfaceSchema = Type.Union([
  Type.Object(
    {
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 64 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
      virtual_machine: Type.Optional(NestedVirtualMachineSchema),
    },
    { ref: 'NestedVMInterface' },
  ),
  Type.Null(),
])

export type NestedVMInterface = Static<typeof NestedVMInterfaceSchema>

export const NestedWirelessLANGroupSchema = Type.Union([
  Type.Object(
    {
      _depth: Type.Optional(Type.Integer({ readOnly: true })),
      display: Type.Optional(Type.String({ readOnly: true })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      name: Type.String({ minLength: 1, maxLength: 100 }),
      slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
      url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
      wirelesslan_count: Type.Optional(Type.Integer({ readOnly: true })),
    },
    { ref: 'NestedWirelessLANGroup' },
  ),
  Type.Null(),
])

export type NestedWirelessLANGroup = Static<typeof NestedWirelessLANGroupSchema>

export const ObjectChangeSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Object(
        {
          label: Type.Union([
            Type.Literal('Created'),
            Type.Literal('Updated'),
            Type.Literal('Deleted'),
          ]),
          value: Type.Union([
            Type.Literal('create'),
            Type.Literal('update'),
            Type.Literal('delete'),
          ]),
        },
        { readOnly: true },
      ),
    ),
    changed_object: Type.Optional(
      Type.Object(
        {},
        {
          description: '\nSerialize a nested representation of the changed object.\n',
          readOnly: true,
        },
      ),
    ),
    changed_object_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    changed_object_type: Type.Optional(Type.String({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    postchange_data: Type.Optional(Type.Union([Type.Object({}, { readOnly: true }), Type.Null()])),
    prechange_data: Type.Optional(Type.Union([Type.Object({}, { readOnly: true }), Type.Null()])),
    request_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    time: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    user: Type.Optional(NestedUserSchema),
    user_name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
  },
  { ref: 'ObjectChange' },
)

export type ObjectChange = Static<typeof ObjectChangeSchema>

export const ObjectPermissionSchema = Type.Object(
  {
    actions: Type.Array(Type.String({ minLength: 1, maxLength: 30 }), {
      description: 'The list of actions granted by this permission',
    }),
    constraints: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description: 'Queryset filter matching the applicable objects of the selected type(s)',
          },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    enabled: Type.Optional(Type.Boolean()),
    groups: Type.Optional(Type.Array(NestedGroupSchema, { uniqueItems: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    object_types: Type.Array(Type.String(), { uniqueItems: true }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    users: Type.Optional(Type.Array(NestedUserSchema, { uniqueItems: true })),
  },
  { ref: 'ObjectPermission' },
)

export type ObjectPermission = Static<typeof ObjectPermissionSchema>

export const PlatformSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    manufacturer: Type.Optional(NestedManufacturerSchema),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    napalm_args: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
          },
        ),
        Type.Null(),
      ]),
    ),
    napalm_driver: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'The name of the NAPALM driver to use when interacting with devices',
      }),
    ),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'Platform' },
)

export type Platform = Static<typeof PlatformSchema>

export const PowerFeedSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    amperage: Type.Optional(Type.Integer({ minimum: 1, maximum: 32767 })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    comments: Type.Optional(Type.String()),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    max_utilization: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum permissible draw (percentage)',
      }),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    phase: Type.Optional(
      Type.Object(
        {
          label: Type.Union([Type.Literal('Single phase'), Type.Literal('Three-phase')]),
          value: Type.Union([Type.Literal('single-phase'), Type.Literal('three-phase')]),
        },
        { default: { label: 'Single phase', value: 'single-phase' } },
      ),
    ),
    power_panel: NestedPowerPanelSchema,
    rack: Type.Optional(NestedRackSchema),
    status: Type.Optional(
      Type.Object(
        {
          label: Type.Union([
            Type.Literal('Offline'),
            Type.Literal('Active'),
            Type.Literal('Planned'),
            Type.Literal('Failed'),
          ]),
          value: Type.Union([
            Type.Literal('offline'),
            Type.Literal('active'),
            Type.Literal('planned'),
            Type.Literal('failed'),
          ]),
        },
        { default: { label: 'Active', value: 'active' } },
      ),
    ),
    supply: Type.Optional(
      Type.Object(
        {
          label: Type.Union([Type.Literal('AC'), Type.Literal('DC')]),
          value: Type.Union([Type.Literal('ac'), Type.Literal('dc')]),
        },
        { default: { label: 'AC', value: 'ac' } },
      ),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Optional(
      Type.Object(
        {
          label: Type.Union([Type.Literal('Primary'), Type.Literal('Redundant')]),
          value: Type.Union([Type.Literal('primary'), Type.Literal('redundant')]),
        },
        { default: { label: 'Primary', value: 'primary' } },
      ),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    voltage: Type.Optional(Type.Integer({ minimum: -32768, maximum: 32767 })),
  },
  { ref: 'PowerFeed' },
)

export type PowerFeed = Static<typeof PowerFeedSchema>

export const PowerOutletSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    feed_leg: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')]),
        value: Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')]),
      }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    module: Type.Optional(ComponentNestedModuleSchema),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    power_port: Type.Optional(NestedPowerPortSchema),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('C5'),
          Type.Literal('C7'),
          Type.Literal('C13'),
          Type.Literal('C15'),
          Type.Literal('C19'),
          Type.Literal('C21'),
          Type.Literal('P+N+E 4H'),
          Type.Literal('P+N+E 6H'),
          Type.Literal('P+N+E 9H'),
          Type.Literal('2P+E 4H'),
          Type.Literal('2P+E 6H'),
          Type.Literal('2P+E 9H'),
          Type.Literal('3P+E 4H'),
          Type.Literal('3P+E 6H'),
          Type.Literal('3P+E 9H'),
          Type.Literal('3P+N+E 4H'),
          Type.Literal('3P+N+E 6H'),
          Type.Literal('3P+N+E 9H'),
          Type.Literal('NEMA 1-15R'),
          Type.Literal('NEMA 5-15R'),
          Type.Literal('NEMA 5-20R'),
          Type.Literal('NEMA 5-30R'),
          Type.Literal('NEMA 5-50R'),
          Type.Literal('NEMA 6-15R'),
          Type.Literal('NEMA 6-20R'),
          Type.Literal('NEMA 6-30R'),
          Type.Literal('NEMA 6-50R'),
          Type.Literal('NEMA 10-30R'),
          Type.Literal('NEMA 10-50R'),
          Type.Literal('NEMA 14-20R'),
          Type.Literal('NEMA 14-30R'),
          Type.Literal('NEMA 14-50R'),
          Type.Literal('NEMA 14-60R'),
          Type.Literal('NEMA 15-15R'),
          Type.Literal('NEMA 15-20R'),
          Type.Literal('NEMA 15-30R'),
          Type.Literal('NEMA 15-50R'),
          Type.Literal('NEMA 15-60R'),
          Type.Literal('NEMA L1-15R'),
          Type.Literal('NEMA L5-15R'),
          Type.Literal('NEMA L5-20R'),
          Type.Literal('NEMA L5-30R'),
          Type.Literal('NEMA L5-50R'),
          Type.Literal('NEMA L6-15R'),
          Type.Literal('NEMA L6-20R'),
          Type.Literal('NEMA L6-30R'),
          Type.Literal('NEMA L6-50R'),
          Type.Literal('NEMA L10-30R'),
          Type.Literal('NEMA L14-20R'),
          Type.Literal('NEMA L14-30R'),
          Type.Literal('NEMA L14-50R'),
          Type.Literal('NEMA L14-60R'),
          Type.Literal('NEMA L15-20R'),
          Type.Literal('NEMA L15-30R'),
          Type.Literal('NEMA L15-50R'),
          Type.Literal('NEMA L15-60R'),
          Type.Literal('NEMA L21-20R'),
          Type.Literal('NEMA L21-30R'),
          Type.Literal('NEMA L22-30R'),
          Type.Literal('CS6360C'),
          Type.Literal('CS6364C'),
          Type.Literal('CS8164C'),
          Type.Literal('CS8264C'),
          Type.Literal('CS8364C'),
          Type.Literal('CS8464C'),
          Type.Literal('ITA Type E (CEE 7/5)'),
          Type.Literal('ITA Type F (CEE 7/3)'),
          Type.Literal('ITA Type G (BS 1363)'),
          Type.Literal('ITA Type H'),
          Type.Literal('ITA Type I'),
          Type.Literal('ITA Type J'),
          Type.Literal('ITA Type K'),
          Type.Literal('ITA Type L (CEI 23-50)'),
          Type.Literal('ITA Type M (BS 546)'),
          Type.Literal('ITA Type N'),
          Type.Literal('ITA Type O'),
          Type.Literal('ITA Multistandard'),
          Type.Literal('USB Type A'),
          Type.Literal('USB Micro B'),
          Type.Literal('USB Type C'),
          Type.Literal('DC Terminal'),
          Type.Literal('HDOT Cx'),
          Type.Literal('Saf-D-Grid'),
          Type.Literal('Neutrik powerCON (20A)'),
          Type.Literal('Neutrik powerCON (32A)'),
          Type.Literal('Neutrik powerCON TRUE1'),
          Type.Literal('Neutrik powerCON TRUE1 TOP'),
          Type.Literal('Ubiquiti SmartPower'),
          Type.Literal('Hardwired'),
          Type.Literal('Other'),
        ]),
        value: Type.Union([
          Type.Literal('iec-60320-c5'),
          Type.Literal('iec-60320-c7'),
          Type.Literal('iec-60320-c13'),
          Type.Literal('iec-60320-c15'),
          Type.Literal('iec-60320-c19'),
          Type.Literal('iec-60320-c21'),
          Type.Literal('iec-60309-p-n-e-4h'),
          Type.Literal('iec-60309-p-n-e-6h'),
          Type.Literal('iec-60309-p-n-e-9h'),
          Type.Literal('iec-60309-2p-e-4h'),
          Type.Literal('iec-60309-2p-e-6h'),
          Type.Literal('iec-60309-2p-e-9h'),
          Type.Literal('iec-60309-3p-e-4h'),
          Type.Literal('iec-60309-3p-e-6h'),
          Type.Literal('iec-60309-3p-e-9h'),
          Type.Literal('iec-60309-3p-n-e-4h'),
          Type.Literal('iec-60309-3p-n-e-6h'),
          Type.Literal('iec-60309-3p-n-e-9h'),
          Type.Literal('nema-1-15r'),
          Type.Literal('nema-5-15r'),
          Type.Literal('nema-5-20r'),
          Type.Literal('nema-5-30r'),
          Type.Literal('nema-5-50r'),
          Type.Literal('nema-6-15r'),
          Type.Literal('nema-6-20r'),
          Type.Literal('nema-6-30r'),
          Type.Literal('nema-6-50r'),
          Type.Literal('nema-10-30r'),
          Type.Literal('nema-10-50r'),
          Type.Literal('nema-14-20r'),
          Type.Literal('nema-14-30r'),
          Type.Literal('nema-14-50r'),
          Type.Literal('nema-14-60r'),
          Type.Literal('nema-15-15r'),
          Type.Literal('nema-15-20r'),
          Type.Literal('nema-15-30r'),
          Type.Literal('nema-15-50r'),
          Type.Literal('nema-15-60r'),
          Type.Literal('nema-l1-15r'),
          Type.Literal('nema-l5-15r'),
          Type.Literal('nema-l5-20r'),
          Type.Literal('nema-l5-30r'),
          Type.Literal('nema-l5-50r'),
          Type.Literal('nema-l6-15r'),
          Type.Literal('nema-l6-20r'),
          Type.Literal('nema-l6-30r'),
          Type.Literal('nema-l6-50r'),
          Type.Literal('nema-l10-30r'),
          Type.Literal('nema-l14-20r'),
          Type.Literal('nema-l14-30r'),
          Type.Literal('nema-l14-50r'),
          Type.Literal('nema-l14-60r'),
          Type.Literal('nema-l15-20r'),
          Type.Literal('nema-l15-30r'),
          Type.Literal('nema-l15-50r'),
          Type.Literal('nema-l15-60r'),
          Type.Literal('nema-l21-20r'),
          Type.Literal('nema-l21-30r'),
          Type.Literal('nema-l22-30r'),
          Type.Literal('CS6360C'),
          Type.Literal('CS6364C'),
          Type.Literal('CS8164C'),
          Type.Literal('CS8264C'),
          Type.Literal('CS8364C'),
          Type.Literal('CS8464C'),
          Type.Literal('ita-e'),
          Type.Literal('ita-f'),
          Type.Literal('ita-g'),
          Type.Literal('ita-h'),
          Type.Literal('ita-i'),
          Type.Literal('ita-j'),
          Type.Literal('ita-k'),
          Type.Literal('ita-l'),
          Type.Literal('ita-m'),
          Type.Literal('ita-n'),
          Type.Literal('ita-o'),
          Type.Literal('ita-multistandard'),
          Type.Literal('usb-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-c'),
          Type.Literal('dc-terminal'),
          Type.Literal('hdot-cx'),
          Type.Literal('saf-d-grid'),
          Type.Literal('neutrik-powercon-20a'),
          Type.Literal('neutrik-powercon-32a'),
          Type.Literal('neutrik-powercon-true1'),
          Type.Literal('neutrik-powercon-true1-top'),
          Type.Literal('ubiquiti-smartpower'),
          Type.Literal('hardwired'),
          Type.Literal('other'),
        ]),
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PowerOutlet' },
)

export type PowerOutlet = Static<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(NestedDeviceTypeSchema),
    display: Type.Optional(Type.String({ readOnly: true })),
    feed_leg: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')]),
        value: Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')]),
      }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_type: Type.Optional(NestedModuleTypeSchema),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    power_port: Type.Optional(NestedPowerPortTemplateSchema),
    type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('C5'),
          Type.Literal('C7'),
          Type.Literal('C13'),
          Type.Literal('C15'),
          Type.Literal('C19'),
          Type.Literal('C21'),
          Type.Literal('P+N+E 4H'),
          Type.Literal('P+N+E 6H'),
          Type.Literal('P+N+E 9H'),
          Type.Literal('2P+E 4H'),
          Type.Literal('2P+E 6H'),
          Type.Literal('2P+E 9H'),
          Type.Literal('3P+E 4H'),
          Type.Literal('3P+E 6H'),
          Type.Literal('3P+E 9H'),
          Type.Literal('3P+N+E 4H'),
          Type.Literal('3P+N+E 6H'),
          Type.Literal('3P+N+E 9H'),
          Type.Literal('NEMA 1-15R'),
          Type.Literal('NEMA 5-15R'),
          Type.Literal('NEMA 5-20R'),
          Type.Literal('NEMA 5-30R'),
          Type.Literal('NEMA 5-50R'),
          Type.Literal('NEMA 6-15R'),
          Type.Literal('NEMA 6-20R'),
          Type.Literal('NEMA 6-30R'),
          Type.Literal('NEMA 6-50R'),
          Type.Literal('NEMA 10-30R'),
          Type.Literal('NEMA 10-50R'),
          Type.Literal('NEMA 14-20R'),
          Type.Literal('NEMA 14-30R'),
          Type.Literal('NEMA 14-50R'),
          Type.Literal('NEMA 14-60R'),
          Type.Literal('NEMA 15-15R'),
          Type.Literal('NEMA 15-20R'),
          Type.Literal('NEMA 15-30R'),
          Type.Literal('NEMA 15-50R'),
          Type.Literal('NEMA 15-60R'),
          Type.Literal('NEMA L1-15R'),
          Type.Literal('NEMA L5-15R'),
          Type.Literal('NEMA L5-20R'),
          Type.Literal('NEMA L5-30R'),
          Type.Literal('NEMA L5-50R'),
          Type.Literal('NEMA L6-15R'),
          Type.Literal('NEMA L6-20R'),
          Type.Literal('NEMA L6-30R'),
          Type.Literal('NEMA L6-50R'),
          Type.Literal('NEMA L10-30R'),
          Type.Literal('NEMA L14-20R'),
          Type.Literal('NEMA L14-30R'),
          Type.Literal('NEMA L14-50R'),
          Type.Literal('NEMA L14-60R'),
          Type.Literal('NEMA L15-20R'),
          Type.Literal('NEMA L15-30R'),
          Type.Literal('NEMA L15-50R'),
          Type.Literal('NEMA L15-60R'),
          Type.Literal('NEMA L21-20R'),
          Type.Literal('NEMA L21-30R'),
          Type.Literal('NEMA L22-30R'),
          Type.Literal('CS6360C'),
          Type.Literal('CS6364C'),
          Type.Literal('CS8164C'),
          Type.Literal('CS8264C'),
          Type.Literal('CS8364C'),
          Type.Literal('CS8464C'),
          Type.Literal('ITA Type E (CEE 7/5)'),
          Type.Literal('ITA Type F (CEE 7/3)'),
          Type.Literal('ITA Type G (BS 1363)'),
          Type.Literal('ITA Type H'),
          Type.Literal('ITA Type I'),
          Type.Literal('ITA Type J'),
          Type.Literal('ITA Type K'),
          Type.Literal('ITA Type L (CEI 23-50)'),
          Type.Literal('ITA Type M (BS 546)'),
          Type.Literal('ITA Type N'),
          Type.Literal('ITA Type O'),
          Type.Literal('ITA Multistandard'),
          Type.Literal('USB Type A'),
          Type.Literal('USB Micro B'),
          Type.Literal('USB Type C'),
          Type.Literal('DC Terminal'),
          Type.Literal('HDOT Cx'),
          Type.Literal('Saf-D-Grid'),
          Type.Literal('Neutrik powerCON (20A)'),
          Type.Literal('Neutrik powerCON (32A)'),
          Type.Literal('Neutrik powerCON TRUE1'),
          Type.Literal('Neutrik powerCON TRUE1 TOP'),
          Type.Literal('Ubiquiti SmartPower'),
          Type.Literal('Hardwired'),
          Type.Literal('Other'),
        ]),
        value: Type.Union([
          Type.Literal('iec-60320-c5'),
          Type.Literal('iec-60320-c7'),
          Type.Literal('iec-60320-c13'),
          Type.Literal('iec-60320-c15'),
          Type.Literal('iec-60320-c19'),
          Type.Literal('iec-60320-c21'),
          Type.Literal('iec-60309-p-n-e-4h'),
          Type.Literal('iec-60309-p-n-e-6h'),
          Type.Literal('iec-60309-p-n-e-9h'),
          Type.Literal('iec-60309-2p-e-4h'),
          Type.Literal('iec-60309-2p-e-6h'),
          Type.Literal('iec-60309-2p-e-9h'),
          Type.Literal('iec-60309-3p-e-4h'),
          Type.Literal('iec-60309-3p-e-6h'),
          Type.Literal('iec-60309-3p-e-9h'),
          Type.Literal('iec-60309-3p-n-e-4h'),
          Type.Literal('iec-60309-3p-n-e-6h'),
          Type.Literal('iec-60309-3p-n-e-9h'),
          Type.Literal('nema-1-15r'),
          Type.Literal('nema-5-15r'),
          Type.Literal('nema-5-20r'),
          Type.Literal('nema-5-30r'),
          Type.Literal('nema-5-50r'),
          Type.Literal('nema-6-15r'),
          Type.Literal('nema-6-20r'),
          Type.Literal('nema-6-30r'),
          Type.Literal('nema-6-50r'),
          Type.Literal('nema-10-30r'),
          Type.Literal('nema-10-50r'),
          Type.Literal('nema-14-20r'),
          Type.Literal('nema-14-30r'),
          Type.Literal('nema-14-50r'),
          Type.Literal('nema-14-60r'),
          Type.Literal('nema-15-15r'),
          Type.Literal('nema-15-20r'),
          Type.Literal('nema-15-30r'),
          Type.Literal('nema-15-50r'),
          Type.Literal('nema-15-60r'),
          Type.Literal('nema-l1-15r'),
          Type.Literal('nema-l5-15r'),
          Type.Literal('nema-l5-20r'),
          Type.Literal('nema-l5-30r'),
          Type.Literal('nema-l5-50r'),
          Type.Literal('nema-l6-15r'),
          Type.Literal('nema-l6-20r'),
          Type.Literal('nema-l6-30r'),
          Type.Literal('nema-l6-50r'),
          Type.Literal('nema-l10-30r'),
          Type.Literal('nema-l14-20r'),
          Type.Literal('nema-l14-30r'),
          Type.Literal('nema-l14-50r'),
          Type.Literal('nema-l14-60r'),
          Type.Literal('nema-l15-20r'),
          Type.Literal('nema-l15-30r'),
          Type.Literal('nema-l15-50r'),
          Type.Literal('nema-l15-60r'),
          Type.Literal('nema-l21-20r'),
          Type.Literal('nema-l21-30r'),
          Type.Literal('nema-l22-30r'),
          Type.Literal('CS6360C'),
          Type.Literal('CS6364C'),
          Type.Literal('CS8164C'),
          Type.Literal('CS8264C'),
          Type.Literal('CS8364C'),
          Type.Literal('CS8464C'),
          Type.Literal('ita-e'),
          Type.Literal('ita-f'),
          Type.Literal('ita-g'),
          Type.Literal('ita-h'),
          Type.Literal('ita-i'),
          Type.Literal('ita-j'),
          Type.Literal('ita-k'),
          Type.Literal('ita-l'),
          Type.Literal('ita-m'),
          Type.Literal('ita-n'),
          Type.Literal('ita-o'),
          Type.Literal('ita-multistandard'),
          Type.Literal('usb-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-c'),
          Type.Literal('dc-terminal'),
          Type.Literal('hdot-cx'),
          Type.Literal('saf-d-grid'),
          Type.Literal('neutrik-powercon-20a'),
          Type.Literal('neutrik-powercon-32a'),
          Type.Literal('neutrik-powercon-true1'),
          Type.Literal('neutrik-powercon-true1-top'),
          Type.Literal('ubiquiti-smartpower'),
          Type.Literal('hardwired'),
          Type.Literal('other'),
        ]),
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PowerOutletTemplate' },
)

export type PowerOutletTemplate = Static<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    location: Type.Optional(NestedLocationSchema),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    powerfeed_count: Type.Optional(Type.Integer({ readOnly: true })),
    site: NestedSiteSchema,
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PowerPanel' },
)

export type PowerPanel = Static<typeof PowerPanelSchema>

export const PowerPortSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    allocated_draw: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 32767, description: 'Allocated power draw (watts)' }),
        Type.Null(),
      ]),
    ),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    maximum_draw: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 32767, description: 'Maximum power draw (watts)' }),
        Type.Null(),
      ]),
    ),
    module: Type.Optional(ComponentNestedModuleSchema),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('C6'),
          Type.Literal('C8'),
          Type.Literal('C14'),
          Type.Literal('C16'),
          Type.Literal('C20'),
          Type.Literal('C22'),
          Type.Literal('P+N+E 4H'),
          Type.Literal('P+N+E 6H'),
          Type.Literal('P+N+E 9H'),
          Type.Literal('2P+E 4H'),
          Type.Literal('2P+E 6H'),
          Type.Literal('2P+E 9H'),
          Type.Literal('3P+E 4H'),
          Type.Literal('3P+E 6H'),
          Type.Literal('3P+E 9H'),
          Type.Literal('3P+N+E 4H'),
          Type.Literal('3P+N+E 6H'),
          Type.Literal('3P+N+E 9H'),
          Type.Literal('NEMA 1-15P'),
          Type.Literal('NEMA 5-15P'),
          Type.Literal('NEMA 5-20P'),
          Type.Literal('NEMA 5-30P'),
          Type.Literal('NEMA 5-50P'),
          Type.Literal('NEMA 6-15P'),
          Type.Literal('NEMA 6-20P'),
          Type.Literal('NEMA 6-30P'),
          Type.Literal('NEMA 6-50P'),
          Type.Literal('NEMA 10-30P'),
          Type.Literal('NEMA 10-50P'),
          Type.Literal('NEMA 14-20P'),
          Type.Literal('NEMA 14-30P'),
          Type.Literal('NEMA 14-50P'),
          Type.Literal('NEMA 14-60P'),
          Type.Literal('NEMA 15-15P'),
          Type.Literal('NEMA 15-20P'),
          Type.Literal('NEMA 15-30P'),
          Type.Literal('NEMA 15-50P'),
          Type.Literal('NEMA 15-60P'),
          Type.Literal('NEMA L1-15P'),
          Type.Literal('NEMA L5-15P'),
          Type.Literal('NEMA L5-20P'),
          Type.Literal('NEMA L5-30P'),
          Type.Literal('NEMA L5-50P'),
          Type.Literal('NEMA L6-15P'),
          Type.Literal('NEMA L6-20P'),
          Type.Literal('NEMA L6-30P'),
          Type.Literal('NEMA L6-50P'),
          Type.Literal('NEMA L10-30P'),
          Type.Literal('NEMA L14-20P'),
          Type.Literal('NEMA L14-30P'),
          Type.Literal('NEMA L14-50P'),
          Type.Literal('NEMA L14-60P'),
          Type.Literal('NEMA L15-20P'),
          Type.Literal('NEMA L15-30P'),
          Type.Literal('NEMA L15-50P'),
          Type.Literal('NEMA L15-60P'),
          Type.Literal('NEMA L21-20P'),
          Type.Literal('NEMA L21-30P'),
          Type.Literal('NEMA L22-30P'),
          Type.Literal('CS6361C'),
          Type.Literal('CS6365C'),
          Type.Literal('CS8165C'),
          Type.Literal('CS8265C'),
          Type.Literal('CS8365C'),
          Type.Literal('CS8465C'),
          Type.Literal('ITA Type C (CEE 7/16)'),
          Type.Literal('ITA Type E (CEE 7/6)'),
          Type.Literal('ITA Type F (CEE 7/4)'),
          Type.Literal('ITA Type E/F (CEE 7/7)'),
          Type.Literal('ITA Type G (BS 1363)'),
          Type.Literal('ITA Type H'),
          Type.Literal('ITA Type I'),
          Type.Literal('ITA Type J'),
          Type.Literal('ITA Type K'),
          Type.Literal('ITA Type L (CEI 23-50)'),
          Type.Literal('ITA Type M (BS 546)'),
          Type.Literal('ITA Type N'),
          Type.Literal('ITA Type O'),
          Type.Literal('USB Type A'),
          Type.Literal('USB Type B'),
          Type.Literal('USB Type C'),
          Type.Literal('USB Mini A'),
          Type.Literal('USB Mini B'),
          Type.Literal('USB Micro A'),
          Type.Literal('USB Micro B'),
          Type.Literal('USB Micro AB'),
          Type.Literal('USB 3.0 Type B'),
          Type.Literal('USB 3.0 Micro B'),
          Type.Literal('DC Terminal'),
          Type.Literal('Saf-D-Grid'),
          Type.Literal('Neutrik powerCON (20A)'),
          Type.Literal('Neutrik powerCON (32A)'),
          Type.Literal('Neutrik powerCON TRUE1'),
          Type.Literal('Neutrik powerCON TRUE1 TOP'),
          Type.Literal('Ubiquiti SmartPower'),
          Type.Literal('Hardwired'),
          Type.Literal('Other'),
        ]),
        value: Type.Union([
          Type.Literal('iec-60320-c6'),
          Type.Literal('iec-60320-c8'),
          Type.Literal('iec-60320-c14'),
          Type.Literal('iec-60320-c16'),
          Type.Literal('iec-60320-c20'),
          Type.Literal('iec-60320-c22'),
          Type.Literal('iec-60309-p-n-e-4h'),
          Type.Literal('iec-60309-p-n-e-6h'),
          Type.Literal('iec-60309-p-n-e-9h'),
          Type.Literal('iec-60309-2p-e-4h'),
          Type.Literal('iec-60309-2p-e-6h'),
          Type.Literal('iec-60309-2p-e-9h'),
          Type.Literal('iec-60309-3p-e-4h'),
          Type.Literal('iec-60309-3p-e-6h'),
          Type.Literal('iec-60309-3p-e-9h'),
          Type.Literal('iec-60309-3p-n-e-4h'),
          Type.Literal('iec-60309-3p-n-e-6h'),
          Type.Literal('iec-60309-3p-n-e-9h'),
          Type.Literal('nema-1-15p'),
          Type.Literal('nema-5-15p'),
          Type.Literal('nema-5-20p'),
          Type.Literal('nema-5-30p'),
          Type.Literal('nema-5-50p'),
          Type.Literal('nema-6-15p'),
          Type.Literal('nema-6-20p'),
          Type.Literal('nema-6-30p'),
          Type.Literal('nema-6-50p'),
          Type.Literal('nema-10-30p'),
          Type.Literal('nema-10-50p'),
          Type.Literal('nema-14-20p'),
          Type.Literal('nema-14-30p'),
          Type.Literal('nema-14-50p'),
          Type.Literal('nema-14-60p'),
          Type.Literal('nema-15-15p'),
          Type.Literal('nema-15-20p'),
          Type.Literal('nema-15-30p'),
          Type.Literal('nema-15-50p'),
          Type.Literal('nema-15-60p'),
          Type.Literal('nema-l1-15p'),
          Type.Literal('nema-l5-15p'),
          Type.Literal('nema-l5-20p'),
          Type.Literal('nema-l5-30p'),
          Type.Literal('nema-l5-50p'),
          Type.Literal('nema-l6-15p'),
          Type.Literal('nema-l6-20p'),
          Type.Literal('nema-l6-30p'),
          Type.Literal('nema-l6-50p'),
          Type.Literal('nema-l10-30p'),
          Type.Literal('nema-l14-20p'),
          Type.Literal('nema-l14-30p'),
          Type.Literal('nema-l14-50p'),
          Type.Literal('nema-l14-60p'),
          Type.Literal('nema-l15-20p'),
          Type.Literal('nema-l15-30p'),
          Type.Literal('nema-l15-50p'),
          Type.Literal('nema-l15-60p'),
          Type.Literal('nema-l21-20p'),
          Type.Literal('nema-l21-30p'),
          Type.Literal('nema-l22-30p'),
          Type.Literal('cs6361c'),
          Type.Literal('cs6365c'),
          Type.Literal('cs8165c'),
          Type.Literal('cs8265c'),
          Type.Literal('cs8365c'),
          Type.Literal('cs8465c'),
          Type.Literal('ita-c'),
          Type.Literal('ita-e'),
          Type.Literal('ita-f'),
          Type.Literal('ita-ef'),
          Type.Literal('ita-g'),
          Type.Literal('ita-h'),
          Type.Literal('ita-i'),
          Type.Literal('ita-j'),
          Type.Literal('ita-k'),
          Type.Literal('ita-l'),
          Type.Literal('ita-m'),
          Type.Literal('ita-n'),
          Type.Literal('ita-o'),
          Type.Literal('usb-a'),
          Type.Literal('usb-b'),
          Type.Literal('usb-c'),
          Type.Literal('usb-mini-a'),
          Type.Literal('usb-mini-b'),
          Type.Literal('usb-micro-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-micro-ab'),
          Type.Literal('usb-3-b'),
          Type.Literal('usb-3-micro-b'),
          Type.Literal('dc-terminal'),
          Type.Literal('saf-d-grid'),
          Type.Literal('neutrik-powercon-20'),
          Type.Literal('neutrik-powercon-32'),
          Type.Literal('neutrik-powercon-true1'),
          Type.Literal('neutrik-powercon-true1-top'),
          Type.Literal('ubiquiti-smartpower'),
          Type.Literal('hardwired'),
          Type.Literal('other'),
        ]),
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PowerPort' },
)

export type PowerPort = Static<typeof PowerPortSchema>

export const PowerPortTemplateSchema = Type.Object(
  {
    allocated_draw: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 32767, description: 'Allocated power draw (watts)' }),
        Type.Null(),
      ]),
    ),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(NestedDeviceTypeSchema),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    maximum_draw: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 32767, description: 'Maximum power draw (watts)' }),
        Type.Null(),
      ]),
    ),
    module_type: Type.Optional(NestedModuleTypeSchema),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('C6'),
          Type.Literal('C8'),
          Type.Literal('C14'),
          Type.Literal('C16'),
          Type.Literal('C20'),
          Type.Literal('C22'),
          Type.Literal('P+N+E 4H'),
          Type.Literal('P+N+E 6H'),
          Type.Literal('P+N+E 9H'),
          Type.Literal('2P+E 4H'),
          Type.Literal('2P+E 6H'),
          Type.Literal('2P+E 9H'),
          Type.Literal('3P+E 4H'),
          Type.Literal('3P+E 6H'),
          Type.Literal('3P+E 9H'),
          Type.Literal('3P+N+E 4H'),
          Type.Literal('3P+N+E 6H'),
          Type.Literal('3P+N+E 9H'),
          Type.Literal('NEMA 1-15P'),
          Type.Literal('NEMA 5-15P'),
          Type.Literal('NEMA 5-20P'),
          Type.Literal('NEMA 5-30P'),
          Type.Literal('NEMA 5-50P'),
          Type.Literal('NEMA 6-15P'),
          Type.Literal('NEMA 6-20P'),
          Type.Literal('NEMA 6-30P'),
          Type.Literal('NEMA 6-50P'),
          Type.Literal('NEMA 10-30P'),
          Type.Literal('NEMA 10-50P'),
          Type.Literal('NEMA 14-20P'),
          Type.Literal('NEMA 14-30P'),
          Type.Literal('NEMA 14-50P'),
          Type.Literal('NEMA 14-60P'),
          Type.Literal('NEMA 15-15P'),
          Type.Literal('NEMA 15-20P'),
          Type.Literal('NEMA 15-30P'),
          Type.Literal('NEMA 15-50P'),
          Type.Literal('NEMA 15-60P'),
          Type.Literal('NEMA L1-15P'),
          Type.Literal('NEMA L5-15P'),
          Type.Literal('NEMA L5-20P'),
          Type.Literal('NEMA L5-30P'),
          Type.Literal('NEMA L5-50P'),
          Type.Literal('NEMA L6-15P'),
          Type.Literal('NEMA L6-20P'),
          Type.Literal('NEMA L6-30P'),
          Type.Literal('NEMA L6-50P'),
          Type.Literal('NEMA L10-30P'),
          Type.Literal('NEMA L14-20P'),
          Type.Literal('NEMA L14-30P'),
          Type.Literal('NEMA L14-50P'),
          Type.Literal('NEMA L14-60P'),
          Type.Literal('NEMA L15-20P'),
          Type.Literal('NEMA L15-30P'),
          Type.Literal('NEMA L15-50P'),
          Type.Literal('NEMA L15-60P'),
          Type.Literal('NEMA L21-20P'),
          Type.Literal('NEMA L21-30P'),
          Type.Literal('NEMA L22-30P'),
          Type.Literal('CS6361C'),
          Type.Literal('CS6365C'),
          Type.Literal('CS8165C'),
          Type.Literal('CS8265C'),
          Type.Literal('CS8365C'),
          Type.Literal('CS8465C'),
          Type.Literal('ITA Type C (CEE 7/16)'),
          Type.Literal('ITA Type E (CEE 7/6)'),
          Type.Literal('ITA Type F (CEE 7/4)'),
          Type.Literal('ITA Type E/F (CEE 7/7)'),
          Type.Literal('ITA Type G (BS 1363)'),
          Type.Literal('ITA Type H'),
          Type.Literal('ITA Type I'),
          Type.Literal('ITA Type J'),
          Type.Literal('ITA Type K'),
          Type.Literal('ITA Type L (CEI 23-50)'),
          Type.Literal('ITA Type M (BS 546)'),
          Type.Literal('ITA Type N'),
          Type.Literal('ITA Type O'),
          Type.Literal('USB Type A'),
          Type.Literal('USB Type B'),
          Type.Literal('USB Type C'),
          Type.Literal('USB Mini A'),
          Type.Literal('USB Mini B'),
          Type.Literal('USB Micro A'),
          Type.Literal('USB Micro B'),
          Type.Literal('USB Micro AB'),
          Type.Literal('USB 3.0 Type B'),
          Type.Literal('USB 3.0 Micro B'),
          Type.Literal('DC Terminal'),
          Type.Literal('Saf-D-Grid'),
          Type.Literal('Neutrik powerCON (20A)'),
          Type.Literal('Neutrik powerCON (32A)'),
          Type.Literal('Neutrik powerCON TRUE1'),
          Type.Literal('Neutrik powerCON TRUE1 TOP'),
          Type.Literal('Ubiquiti SmartPower'),
          Type.Literal('Hardwired'),
          Type.Literal('Other'),
        ]),
        value: Type.Union([
          Type.Literal('iec-60320-c6'),
          Type.Literal('iec-60320-c8'),
          Type.Literal('iec-60320-c14'),
          Type.Literal('iec-60320-c16'),
          Type.Literal('iec-60320-c20'),
          Type.Literal('iec-60320-c22'),
          Type.Literal('iec-60309-p-n-e-4h'),
          Type.Literal('iec-60309-p-n-e-6h'),
          Type.Literal('iec-60309-p-n-e-9h'),
          Type.Literal('iec-60309-2p-e-4h'),
          Type.Literal('iec-60309-2p-e-6h'),
          Type.Literal('iec-60309-2p-e-9h'),
          Type.Literal('iec-60309-3p-e-4h'),
          Type.Literal('iec-60309-3p-e-6h'),
          Type.Literal('iec-60309-3p-e-9h'),
          Type.Literal('iec-60309-3p-n-e-4h'),
          Type.Literal('iec-60309-3p-n-e-6h'),
          Type.Literal('iec-60309-3p-n-e-9h'),
          Type.Literal('nema-1-15p'),
          Type.Literal('nema-5-15p'),
          Type.Literal('nema-5-20p'),
          Type.Literal('nema-5-30p'),
          Type.Literal('nema-5-50p'),
          Type.Literal('nema-6-15p'),
          Type.Literal('nema-6-20p'),
          Type.Literal('nema-6-30p'),
          Type.Literal('nema-6-50p'),
          Type.Literal('nema-10-30p'),
          Type.Literal('nema-10-50p'),
          Type.Literal('nema-14-20p'),
          Type.Literal('nema-14-30p'),
          Type.Literal('nema-14-50p'),
          Type.Literal('nema-14-60p'),
          Type.Literal('nema-15-15p'),
          Type.Literal('nema-15-20p'),
          Type.Literal('nema-15-30p'),
          Type.Literal('nema-15-50p'),
          Type.Literal('nema-15-60p'),
          Type.Literal('nema-l1-15p'),
          Type.Literal('nema-l5-15p'),
          Type.Literal('nema-l5-20p'),
          Type.Literal('nema-l5-30p'),
          Type.Literal('nema-l5-50p'),
          Type.Literal('nema-l6-15p'),
          Type.Literal('nema-l6-20p'),
          Type.Literal('nema-l6-30p'),
          Type.Literal('nema-l6-50p'),
          Type.Literal('nema-l10-30p'),
          Type.Literal('nema-l14-20p'),
          Type.Literal('nema-l14-30p'),
          Type.Literal('nema-l14-50p'),
          Type.Literal('nema-l14-60p'),
          Type.Literal('nema-l15-20p'),
          Type.Literal('nema-l15-30p'),
          Type.Literal('nema-l15-50p'),
          Type.Literal('nema-l15-60p'),
          Type.Literal('nema-l21-20p'),
          Type.Literal('nema-l21-30p'),
          Type.Literal('nema-l22-30p'),
          Type.Literal('cs6361c'),
          Type.Literal('cs6365c'),
          Type.Literal('cs8165c'),
          Type.Literal('cs8265c'),
          Type.Literal('cs8365c'),
          Type.Literal('cs8465c'),
          Type.Literal('ita-c'),
          Type.Literal('ita-e'),
          Type.Literal('ita-f'),
          Type.Literal('ita-ef'),
          Type.Literal('ita-g'),
          Type.Literal('ita-h'),
          Type.Literal('ita-i'),
          Type.Literal('ita-j'),
          Type.Literal('ita-k'),
          Type.Literal('ita-l'),
          Type.Literal('ita-m'),
          Type.Literal('ita-n'),
          Type.Literal('ita-o'),
          Type.Literal('usb-a'),
          Type.Literal('usb-b'),
          Type.Literal('usb-c'),
          Type.Literal('usb-mini-a'),
          Type.Literal('usb-mini-b'),
          Type.Literal('usb-micro-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-micro-ab'),
          Type.Literal('usb-3-b'),
          Type.Literal('usb-3-micro-b'),
          Type.Literal('dc-terminal'),
          Type.Literal('saf-d-grid'),
          Type.Literal('neutrik-powercon-20'),
          Type.Literal('neutrik-powercon-32'),
          Type.Literal('neutrik-powercon-true1'),
          Type.Literal('neutrik-powercon-true1-top'),
          Type.Literal('ubiquiti-smartpower'),
          Type.Literal('hardwired'),
          Type.Literal('other'),
        ]),
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PowerPortTemplate' },
)

export type PowerPortTemplate = Static<typeof PowerPortTemplateSchema>

export const PrefixSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    children: Type.Optional(Type.Integer({ readOnly: true })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    family: Type.Optional(
      Type.Object(
        {
          label: Type.Union([Type.Literal('IPv4'), Type.Literal('IPv6')]),
          value: Type.Union([Type.Literal(4), Type.Literal(6)]),
        },
        { readOnly: true },
      ),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    is_pool: Type.Optional(
      Type.Boolean({ description: 'All IP addresses within this prefix are considered usable' }),
    ),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    mark_utilized: Type.Optional(Type.Boolean({ description: 'Treat as 100% utilized' })),
    prefix: Type.String({ description: 'IPv4 or IPv6 network with mask' }),
    role: Type.Optional(NestedRoleSchema),
    site: Type.Optional(NestedSiteSchema),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Container'),
          Type.Literal('Active'),
          Type.Literal('Reserved'),
          Type.Literal('Deprecated'),
        ]),
        value: Type.Union([
          Type.Literal('container'),
          Type.Literal('active'),
          Type.Literal('reserved'),
          Type.Literal('deprecated'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vlan: Type.Optional(NestedVLANSchema),
    vrf: Type.Optional(NestedVRFSchema),
  },
  { ref: 'Prefix' },
)

export type Prefix = Static<typeof PrefixSchema>

export const PrefixLengthSchema = Type.Object(
  { prefix_length: Type.Integer() },
  { ref: 'PrefixLength' },
)

export type PrefixLength = Static<typeof PrefixLengthSchema>

export const ProviderSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ maxLength: 30 })),
    asns: Type.Optional(Type.Array(NestedASNSchema, { uniqueItems: true })),
    circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Provider' },
)

export type Provider = Static<typeof ProviderSchema>

export const ProviderNetworkSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    provider: NestedProviderSchema,
    service_id: Type.Optional(Type.String({ maxLength: 100 })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ProviderNetwork' },
)

export type ProviderNetwork = Static<typeof ProviderNetworkSchema>

export const RIRSchema = Type.Object(
  {
    aggregate_count: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    is_private: Type.Optional(
      Type.Boolean({ description: 'IP space managed by this RIR is considered private' }),
    ),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'RIR' },
)

export type RIR = Static<typeof RIRSchema>

export const RackSchema = Type.Object(
  {
    asset_tag: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: 'A unique tag used to identify this rack' }),
        Type.Null(),
      ]),
    ),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    desc_units: Type.Optional(Type.Boolean({ description: 'Units are numbered top-to-bottom' })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    facility_id: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    location: Type.Optional(NestedLocationSchema),
    max_weight: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: 'Maximum load capacity for the rack',
        }),
        Type.Null(),
      ]),
    ),
    mounting_depth: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description:
            'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    outer_depth: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'Outer dimension of rack (depth)',
        }),
        Type.Null(),
      ]),
    ),
    outer_unit: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('Millimeters'), Type.Literal('Inches')]),
        value: Type.Union([Type.Literal('mm'), Type.Literal('in')]),
      }),
    ),
    outer_width: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'Outer dimension of rack (width)',
        }),
        Type.Null(),
      ]),
    ),
    powerfeed_count: Type.Optional(Type.Integer({ readOnly: true })),
    role: Type.Optional(NestedRackRoleSchema),
    serial: Type.Optional(Type.String({ maxLength: 50 })),
    site: NestedSiteSchema,
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Reserved'),
          Type.Literal('Available'),
          Type.Literal('Planned'),
          Type.Literal('Active'),
          Type.Literal('Deprecated'),
        ]),
        value: Type.Union([
          Type.Literal('reserved'),
          Type.Literal('available'),
          Type.Literal('planned'),
          Type.Literal('active'),
          Type.Literal('deprecated'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('2-post frame'),
          Type.Literal('4-post frame'),
          Type.Literal('4-post cabinet'),
          Type.Literal('Wall-mounted frame'),
          Type.Literal('Wall-mounted frame (vertical)'),
          Type.Literal('Wall-mounted cabinet'),
          Type.Literal('Wall-mounted cabinet (vertical)'),
        ]),
        value: Type.Union([
          Type.Literal('2-post-frame'),
          Type.Literal('4-post-frame'),
          Type.Literal('4-post-cabinet'),
          Type.Literal('wall-frame'),
          Type.Literal('wall-frame-vertical'),
          Type.Literal('wall-cabinet'),
          Type.Literal('wall-cabinet-vertical'),
        ]),
      }),
    ),
    u_height: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 100, description: 'Height in rack units' }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    weight: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    weight_unit: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Kilograms'),
          Type.Literal('Grams'),
          Type.Literal('Pounds'),
          Type.Literal('Ounces'),
        ]),
        value: Type.Union([
          Type.Literal('kg'),
          Type.Literal('g'),
          Type.Literal('lb'),
          Type.Literal('oz'),
        ]),
      }),
    ),
    width: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('10 inches'),
          Type.Literal('19 inches'),
          Type.Literal('21 inches'),
          Type.Literal('23 inches'),
        ]),
        value: Type.Union([Type.Literal(10), Type.Literal(19), Type.Literal(21), Type.Literal(23)]),
      }),
    ),
  },
  { ref: 'Rack' },
)

export type Rack = Static<typeof RackSchema>

export const RackReservationSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.String({ minLength: 1, maxLength: 200 }),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    rack: NestedRackSchema,
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    units: Type.Array(Type.Integer({ minimum: 0, maximum: 32767 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    user: NestedUserSchema,
  },
  { ref: 'RackReservation' },
)

export type RackReservation = Static<typeof RackReservationSchema>

export const RackRoleSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    rack_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'RackRole' },
)

export type RackRole = Static<typeof RackRoleSchema>

export const RackUnitSchema = Type.Object(
  {
    device: Type.Optional(NestedDeviceSchema),
    display: Type.Optional(Type.String({ readOnly: true })),
    face: Type.Optional(
      Type.Object(
        {
          label: Type.Union([Type.Literal('Front'), Type.Literal('Rear')]),
          value: Type.Union([Type.Literal('front'), Type.Literal('rear')]),
        },
        { readOnly: true },
      ),
    ),
    id: Type.Optional(Type.Number({ readOnly: true })),
    name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    occupied: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'RackUnit' },
)

export type RackUnit = Static<typeof RackUnitSchema>

export const RearPortSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    module: Type.Optional(ComponentNestedModuleSchema),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    positions: Type.Optional(Type.Integer({ minimum: 1, maximum: 1024 })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Object({
      label: Type.Union([
        Type.Literal('8P8C'),
        Type.Literal('8P6C'),
        Type.Literal('8P4C'),
        Type.Literal('8P2C'),
        Type.Literal('6P6C'),
        Type.Literal('6P4C'),
        Type.Literal('6P2C'),
        Type.Literal('4P4C'),
        Type.Literal('4P2C'),
        Type.Literal('GG45'),
        Type.Literal('TERA 4P'),
        Type.Literal('TERA 2P'),
        Type.Literal('TERA 1P'),
        Type.Literal('110 Punch'),
        Type.Literal('BNC'),
        Type.Literal('F Connector'),
        Type.Literal('N Connector'),
        Type.Literal('MRJ21'),
        Type.Literal('FC'),
        Type.Literal('LC'),
        Type.Literal('LC/PC'),
        Type.Literal('LC/UPC'),
        Type.Literal('LC/APC'),
        Type.Literal('LSH'),
        Type.Literal('LSH/PC'),
        Type.Literal('LSH/UPC'),
        Type.Literal('LSH/APC'),
        Type.Literal('MPO'),
        Type.Literal('MTRJ'),
        Type.Literal('SC'),
        Type.Literal('SC/PC'),
        Type.Literal('SC/UPC'),
        Type.Literal('SC/APC'),
        Type.Literal('ST'),
        Type.Literal('CS'),
        Type.Literal('SN'),
        Type.Literal('SMA 905'),
        Type.Literal('SMA 906'),
        Type.Literal('URM-P2'),
        Type.Literal('URM-P4'),
        Type.Literal('URM-P8'),
        Type.Literal('Splice'),
        Type.Literal('Other'),
      ]),
      value: Type.Union([
        Type.Literal('8p8c'),
        Type.Literal('8p6c'),
        Type.Literal('8p4c'),
        Type.Literal('8p2c'),
        Type.Literal('6p6c'),
        Type.Literal('6p4c'),
        Type.Literal('6p2c'),
        Type.Literal('4p4c'),
        Type.Literal('4p2c'),
        Type.Literal('gg45'),
        Type.Literal('tera-4p'),
        Type.Literal('tera-2p'),
        Type.Literal('tera-1p'),
        Type.Literal('110-punch'),
        Type.Literal('bnc'),
        Type.Literal('f'),
        Type.Literal('n'),
        Type.Literal('mrj21'),
        Type.Literal('fc'),
        Type.Literal('lc'),
        Type.Literal('lc-pc'),
        Type.Literal('lc-upc'),
        Type.Literal('lc-apc'),
        Type.Literal('lsh'),
        Type.Literal('lsh-pc'),
        Type.Literal('lsh-upc'),
        Type.Literal('lsh-apc'),
        Type.Literal('mpo'),
        Type.Literal('mtrj'),
        Type.Literal('sc'),
        Type.Literal('sc-pc'),
        Type.Literal('sc-upc'),
        Type.Literal('sc-apc'),
        Type.Literal('st'),
        Type.Literal('cs'),
        Type.Literal('sn'),
        Type.Literal('sma-905'),
        Type.Literal('sma-906'),
        Type.Literal('urm-p2'),
        Type.Literal('urm-p4'),
        Type.Literal('urm-p8'),
        Type.Literal('splice'),
        Type.Literal('other'),
      ]),
    }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'RearPort' },
)

export type RearPort = Static<typeof RearPortSchema>

export const RearPortTemplateSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(NestedDeviceTypeSchema),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_type: Type.Optional(NestedModuleTypeSchema),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    positions: Type.Optional(Type.Integer({ minimum: 1, maximum: 1024 })),
    type: Type.Object({
      label: Type.Union([
        Type.Literal('8P8C'),
        Type.Literal('8P6C'),
        Type.Literal('8P4C'),
        Type.Literal('8P2C'),
        Type.Literal('6P6C'),
        Type.Literal('6P4C'),
        Type.Literal('6P2C'),
        Type.Literal('4P4C'),
        Type.Literal('4P2C'),
        Type.Literal('GG45'),
        Type.Literal('TERA 4P'),
        Type.Literal('TERA 2P'),
        Type.Literal('TERA 1P'),
        Type.Literal('110 Punch'),
        Type.Literal('BNC'),
        Type.Literal('F Connector'),
        Type.Literal('N Connector'),
        Type.Literal('MRJ21'),
        Type.Literal('FC'),
        Type.Literal('LC'),
        Type.Literal('LC/PC'),
        Type.Literal('LC/UPC'),
        Type.Literal('LC/APC'),
        Type.Literal('LSH'),
        Type.Literal('LSH/PC'),
        Type.Literal('LSH/UPC'),
        Type.Literal('LSH/APC'),
        Type.Literal('MPO'),
        Type.Literal('MTRJ'),
        Type.Literal('SC'),
        Type.Literal('SC/PC'),
        Type.Literal('SC/UPC'),
        Type.Literal('SC/APC'),
        Type.Literal('ST'),
        Type.Literal('CS'),
        Type.Literal('SN'),
        Type.Literal('SMA 905'),
        Type.Literal('SMA 906'),
        Type.Literal('URM-P2'),
        Type.Literal('URM-P4'),
        Type.Literal('URM-P8'),
        Type.Literal('Splice'),
        Type.Literal('Other'),
      ]),
      value: Type.Union([
        Type.Literal('8p8c'),
        Type.Literal('8p6c'),
        Type.Literal('8p4c'),
        Type.Literal('8p2c'),
        Type.Literal('6p6c'),
        Type.Literal('6p4c'),
        Type.Literal('6p2c'),
        Type.Literal('4p4c'),
        Type.Literal('4p2c'),
        Type.Literal('gg45'),
        Type.Literal('tera-4p'),
        Type.Literal('tera-2p'),
        Type.Literal('tera-1p'),
        Type.Literal('110-punch'),
        Type.Literal('bnc'),
        Type.Literal('f'),
        Type.Literal('n'),
        Type.Literal('mrj21'),
        Type.Literal('fc'),
        Type.Literal('lc'),
        Type.Literal('lc-pc'),
        Type.Literal('lc-upc'),
        Type.Literal('lc-apc'),
        Type.Literal('lsh'),
        Type.Literal('lsh-pc'),
        Type.Literal('lsh-upc'),
        Type.Literal('lsh-apc'),
        Type.Literal('mpo'),
        Type.Literal('mtrj'),
        Type.Literal('sc'),
        Type.Literal('sc-pc'),
        Type.Literal('sc-upc'),
        Type.Literal('sc-apc'),
        Type.Literal('st'),
        Type.Literal('cs'),
        Type.Literal('sn'),
        Type.Literal('sma-905'),
        Type.Literal('sma-906'),
        Type.Literal('urm-p2'),
        Type.Literal('urm-p4'),
        Type.Literal('urm-p8'),
        Type.Literal('splice'),
        Type.Literal('other'),
      ]),
    }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'RearPortTemplate' },
)

export type RearPortTemplate = Static<typeof RearPortTemplateSchema>

export const RegionSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(NestedRegionSchema),
    site_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Region' },
)

export type Region = Static<typeof RegionSchema>

export const RoleSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
    weight: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
  },
  { ref: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const RouteTargetSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 21,
      description: 'Route target value (formatted in accordance with RFC 4360)',
    }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'RouteTarget' },
)

export type RouteTarget = Static<typeof RouteTargetSchema>

export const SavedFilterSchema = Type.Object(
  {
    content_types: Type.Array(Type.String(), { uniqueItems: true }),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    enabled: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parameters: Type.Object({}),
    shared: Type.Optional(Type.Boolean()),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    user: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    weight: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
  },
  { ref: 'SavedFilter' },
)

export type SavedFilter = Static<typeof SavedFilterSchema>

export const ServiceSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Optional(NestedDeviceSchema),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    ipaddresses: Type.Optional(Type.Array(NestedIPAddressSchema, { uniqueItems: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 })),
    protocol: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('TCP'), Type.Literal('UDP'), Type.Literal('SCTP')]),
        value: Type.Union([Type.Literal('tcp'), Type.Literal('udp'), Type.Literal('sctp')]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtual_machine: Type.Optional(NestedVirtualMachineSchema),
  },
  { ref: 'Service' },
)

export type Service = Static<typeof ServiceSchema>

export const ServiceTemplateSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 })),
    protocol: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('TCP'), Type.Literal('UDP'), Type.Literal('SCTP')]),
        value: Type.Union([Type.Literal('tcp'), Type.Literal('udp'), Type.Literal('sctp')]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'ServiceTemplate' },
)

export type ServiceTemplate = Static<typeof ServiceTemplateSchema>

export const SiteSchema = Type.Object(
  {
    asns: Type.Optional(Type.Array(NestedASNSchema, { uniqueItems: true })),
    circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    facility: Type.Optional(
      Type.String({ maxLength: 50, description: 'Local facility ID or description' }),
    ),
    group: Type.Optional(NestedSiteGroupSchema),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    latitude: Type.Optional(
      Type.Union([Type.Number({ description: 'GPS coordinate (latitude)' }), Type.Null()]),
    ),
    longitude: Type.Optional(
      Type.Union([Type.Number({ description: 'GPS coordinate (longitude)' }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    physical_address: Type.Optional(Type.String({ maxLength: 200 })),
    prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
    rack_count: Type.Optional(Type.Integer({ readOnly: true })),
    region: Type.Optional(NestedRegionSchema),
    shipping_address: Type.Optional(Type.String({ maxLength: 200 })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Planned'),
          Type.Literal('Staging'),
          Type.Literal('Active'),
          Type.Literal('Decommissioning'),
          Type.Literal('Retired'),
        ]),
        value: Type.Union([
          Type.Literal('planned'),
          Type.Literal('staging'),
          Type.Literal('active'),
          Type.Literal('decommissioning'),
          Type.Literal('retired'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    time_zone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
    vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'Site' },
)

export type Site = Static<typeof SiteSchema>

export const SiteGroupSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(NestedSiteGroupSchema),
    site_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'SiteGroup' },
)

export type SiteGroup = Static<typeof SiteGroupSchema>

export const TagSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ minLength: 1, maxLength: 100 }),
    tagged_items: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const TenantSchema = Type.Object(
  {
    circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
    cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    group: Type.Optional(NestedTenantGroupSchema),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    ipaddress_count: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
    rack_count: Type.Optional(Type.Integer({ readOnly: true })),
    site_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
    vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
    vrf_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'Tenant' },
)

export type Tenant = Static<typeof TenantSchema>

export const TenantGroupSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(NestedTenantGroupSchema),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant_count: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'TenantGroup' },
)

export type TenantGroup = Static<typeof TenantGroupSchema>

export const TokenSchema = Type.Object(
  {
    allowed_ips: Type.Optional(Type.Array(IPNetworkSchema, { default: [] })),
    created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    key: Type.Optional(Type.String({ minLength: 40, maxLength: 40 })),
    last_used: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    user: NestedUserSchema,
    write_enabled: Type.Optional(
      Type.Boolean({ description: 'Permit create/update/delete operations using this key' }),
    ),
  },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>

export const UserSchema = Type.Object(
  {
    date_joined: Type.Optional(Type.String({ format: 'date-time' })),
    display: Type.Optional(Type.String({ readOnly: true })),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    first_name: Type.Optional(Type.String({ maxLength: 150 })),
    groups: Type.Optional(Type.Array(NestedGroupSchema, { uniqueItems: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    is_staff: Type.Optional(
      Type.Boolean({ description: 'Designates whether the user can log into this admin site.' }),
    ),
    last_name: Type.Optional(Type.String({ maxLength: 150 })),
    password: Type.String({ minLength: 1, maxLength: 128 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      minLength: 1,
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const VLANSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    group: Type.Optional(NestedVLANGroupSchema),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    l2vpn_termination: Type.Optional(NestedL2VPNTerminationSchema),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
    role: Type.Optional(NestedRoleSchema),
    site: Type.Optional(NestedSiteSchema),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Active'),
          Type.Literal('Reserved'),
          Type.Literal('Deprecated'),
        ]),
        value: Type.Union([
          Type.Literal('active'),
          Type.Literal('reserved'),
          Type.Literal('deprecated'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vid: Type.Integer({ minimum: 1, maximum: 4094 }),
  },
  { ref: 'VLAN' },
)

export type VLAN = Static<typeof VLANSchema>

export const VLANGroupSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    max_vid: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 4094,
        description: 'Highest permissible ID of a child VLAN',
      }),
    ),
    min_vid: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 4094,
        description: 'Lowest permissible ID of a child VLAN',
      }),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    scope: Type.Optional(Type.Object({}, { readOnly: true })),
    scope_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    scope_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'VLANGroup' },
)

export type VLANGroup = Static<typeof VLANGroupSchema>

export const VMInterfaceSchema = Type.Object(
  {
    bridge: Type.Optional(NestedVMInterfaceSchema),
    count_fhrp_groups: Type.Optional(Type.Integer({ readOnly: true })),
    count_ipaddresses: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    enabled: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    l2vpn_termination: Type.Optional(NestedL2VPNTerminationSchema),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    mac_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mode: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Access'),
          Type.Literal('Tagged'),
          Type.Literal('Tagged (All)'),
        ]),
        value: Type.Union([
          Type.Literal('access'),
          Type.Literal('tagged'),
          Type.Literal('tagged-all'),
        ]),
      }),
    ),
    mtu: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65536 }), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    parent: Type.Optional(NestedVMInterfaceSchema),
    tagged_vlans: Type.Optional(Type.Array(NestedVLANSchema, { uniqueItems: true })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    untagged_vlan: Type.Optional(NestedVLANSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtual_machine: NestedVirtualMachineSchema,
    vrf: Type.Optional(NestedVRFSchema),
  },
  { ref: 'VMInterface' },
)

export type VMInterface = Static<typeof VMInterfaceSchema>

export const VRFSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    enforce_unique: Type.Optional(
      Type.Boolean({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' }),
    ),
    export_targets: Type.Optional(Type.Array(NestedRouteTargetSchema, { uniqueItems: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    import_targets: Type.Optional(Type.Array(NestedRouteTargetSchema, { uniqueItems: true })),
    ipaddress_count: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
    rd: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 21,
          description: 'Unique route distinguisher (as defined in RFC 4364)',
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'VRF' },
)

export type VRF = Static<typeof VRFSchema>

export const VirtualChassisSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    domain: Type.Optional(Type.String({ maxLength: 30 })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    master: Type.Optional(NestedDeviceSchema),
    member_count: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'VirtualChassis' },
)

export type VirtualChassis = Static<typeof VirtualChassisSchema>

export const VirtualDeviceContextSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: NestedDeviceSchema,
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    identifier: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'Numeric identifier unique to the parent device',
        }),
        Type.Null(),
      ]),
    ),
    interface_count: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    primary_ip: Type.Optional(NestedIPAddressSchema),
    primary_ip4: Type.Optional(NestedIPAddressSchema),
    primary_ip6: Type.Optional(NestedIPAddressSchema),
    status: Type.Union([Type.Literal('active'), Type.Literal('planned'), Type.Literal('offline')]),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'VirtualDeviceContext' },
)

export type VirtualDeviceContext = Static<typeof VirtualDeviceContextSchema>

export const VirtualMachineWithConfigContextSchema = Type.Object(
  {
    cluster: Type.Optional(NestedClusterSchema),
    comments: Type.Optional(Type.String()),
    config_context: Type.Optional(Type.Object({}, { readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Optional(NestedDeviceSchema),
    disk: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    local_context_data: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    memory: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    platform: Type.Optional(NestedPlatformSchema),
    primary_ip: Type.Optional(NestedIPAddressSchema),
    primary_ip4: Type.Optional(NestedIPAddressSchema),
    primary_ip6: Type.Optional(NestedIPAddressSchema),
    role: Type.Optional(NestedDeviceRoleSchema),
    site: Type.Optional(NestedSiteSchema),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Offline'),
          Type.Literal('Active'),
          Type.Literal('Planned'),
          Type.Literal('Staged'),
          Type.Literal('Failed'),
          Type.Literal('Decommissioning'),
        ]),
        value: Type.Union([
          Type.Literal('offline'),
          Type.Literal('active'),
          Type.Literal('planned'),
          Type.Literal('staged'),
          Type.Literal('failed'),
          Type.Literal('decommissioning'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vcpus: Type.Optional(Type.Union([Type.Number({ minimum: 0.01 }), Type.Null()])),
  },
  { ref: 'VirtualMachineWithConfigContext' },
)

export type VirtualMachineWithConfigContext = Static<typeof VirtualMachineWithConfigContextSchema>

export const WebhookSchema = Type.Object(
  {
    additional_headers: Type.Optional(
      Type.String({
        description:
          'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
      }),
    ),
    body_template: Type.Optional(
      Type.String({
        description:
          'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
      }),
    ),
    ca_file_path: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4096,
          description:
            'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
        }),
        Type.Null(),
      ]),
    ),
    conditions: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'A set of conditions which determine whether the webhook will be generated.',
          },
        ),
        Type.Null(),
      ]),
    ),
    content_types: Type.Array(Type.String(), { uniqueItems: true }),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    enabled: Type.Optional(Type.Boolean()),
    http_content_type: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 100,
        description:
          'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
      }),
    ),
    http_method: Type.Optional(
      Type.Union([
        Type.Literal('GET'),
        Type.Literal('POST'),
        Type.Literal('PUT'),
        Type.Literal('PATCH'),
        Type.Literal('DELETE'),
      ]),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 150 }),
    payload_url: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
    }),
    secret: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
      }),
    ),
    ssl_verification: Type.Optional(
      Type.Boolean({ description: 'Enable SSL certificate verification. Disable with caution!' }),
    ),
    type_create: Type.Optional(
      Type.Boolean({ description: 'Call this webhook when a matching object is created.' }),
    ),
    type_delete: Type.Optional(
      Type.Boolean({ description: 'Call this webhook when a matching object is deleted.' }),
    ),
    type_update: Type.Optional(
      Type.Boolean({ description: 'Call this webhook when a matching object is updated.' }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const WirelessLANSchema = Type.Object(
  {
    auth_cipher: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('Auto'), Type.Literal('TKIP'), Type.Literal('AES')]),
        value: Type.Union([Type.Literal('auto'), Type.Literal('tkip'), Type.Literal('aes')]),
      }),
    ),
    auth_psk: Type.Optional(Type.String({ maxLength: 64 })),
    auth_type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Open'),
          Type.Literal('WEP'),
          Type.Literal('WPA Personal (PSK)'),
          Type.Literal('WPA Enterprise'),
        ]),
        value: Type.Union([
          Type.Literal('open'),
          Type.Literal('wep'),
          Type.Literal('wpa-personal'),
          Type.Literal('wpa-enterprise'),
        ]),
      }),
    ),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    group: Type.Optional(NestedWirelessLANGroupSchema),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    ssid: Type.String({ minLength: 1, maxLength: 32 }),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Active'),
          Type.Literal('Reserved'),
          Type.Literal('Disabled'),
          Type.Literal('Deprecated'),
        ]),
        value: Type.Union([
          Type.Literal('active'),
          Type.Literal('reserved'),
          Type.Literal('disabled'),
          Type.Literal('deprecated'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vlan: Type.Optional(NestedVLANSchema),
  },
  { ref: 'WirelessLAN' },
)

export type WirelessLAN = Static<typeof WirelessLANSchema>

export const WirelessLANGroupSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(NestedWirelessLANGroupSchema),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    wirelesslan_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'WirelessLANGroup' },
)

export type WirelessLANGroup = Static<typeof WirelessLANGroupSchema>

export const WirelessLinkSchema = Type.Object(
  {
    auth_cipher: Type.Optional(
      Type.Object({
        label: Type.Union([Type.Literal('Auto'), Type.Literal('TKIP'), Type.Literal('AES')]),
        value: Type.Union([Type.Literal('auto'), Type.Literal('tkip'), Type.Literal('aes')]),
      }),
    ),
    auth_psk: Type.Optional(Type.String({ maxLength: 64 })),
    auth_type: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Open'),
          Type.Literal('WEP'),
          Type.Literal('WPA Personal (PSK)'),
          Type.Literal('WPA Enterprise'),
        ]),
        value: Type.Union([
          Type.Literal('open'),
          Type.Literal('wep'),
          Type.Literal('wpa-personal'),
          Type.Literal('wpa-enterprise'),
        ]),
      }),
    ),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    interface_a: NestedInterfaceSchema,
    interface_b: NestedInterfaceSchema,
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    ssid: Type.Optional(Type.String({ maxLength: 32 })),
    status: Type.Optional(
      Type.Object({
        label: Type.Union([
          Type.Literal('Connected'),
          Type.Literal('Planned'),
          Type.Literal('Decommissioning'),
        ]),
        value: Type.Union([
          Type.Literal('connected'),
          Type.Literal('planned'),
          Type.Literal('decommissioning'),
        ]),
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(NestedTenantSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WirelessLink' },
)

export type WirelessLink = Static<typeof WirelessLinkSchema>

export const WritableASNSchema = Type.Object(
  {
    asn: Type.Integer({
      minimum: 1,
      maximum: 4294967295,
      description: '32-bit autonomous system number',
    }),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    provider_count: Type.Optional(Type.Integer({ readOnly: true })),
    rir: Type.Integer(),
    site_count: Type.Optional(Type.Integer({ readOnly: true })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableASN' },
)

export type WritableASN = Static<typeof WritableASNSchema>

export const WritableAggregateSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    date_added: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    family: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    prefix: Type.String(),
    rir: Type.Integer(),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableAggregate' },
)

export type WritableAggregate = Static<typeof WritableAggregateSchema>

export const WritableAvailableIPSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    family: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'WritableAvailableIP' },
)

export type WritableAvailableIP = Static<typeof WritableAvailableIPSchema>

export const WritableCableSchema = Type.Object(
  {
    a_terminations: Type.Optional(Type.Array(GenericObjectSchema)),
    b_terminations: Type.Optional(Type.Array(GenericObjectSchema)),
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 100 })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    length: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    length_unit: Type.Optional(
      Type.Union([
        Type.Literal('km'),
        Type.Literal('m'),
        Type.Literal('cm'),
        Type.Literal('mi'),
        Type.Literal('ft'),
        Type.Literal('in'),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('connected'),
        Type.Literal('planned'),
        Type.Literal('decommissioning'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    type: Type.Optional(
      Type.Union([
        Type.Literal('cat3'),
        Type.Literal('cat5'),
        Type.Literal('cat5e'),
        Type.Literal('cat6'),
        Type.Literal('cat6a'),
        Type.Literal('cat7'),
        Type.Literal('cat7a'),
        Type.Literal('cat8'),
        Type.Literal('dac-active'),
        Type.Literal('dac-passive'),
        Type.Literal('mrj21-trunk'),
        Type.Literal('coaxial'),
        Type.Literal('mmf'),
        Type.Literal('mmf-om1'),
        Type.Literal('mmf-om2'),
        Type.Literal('mmf-om3'),
        Type.Literal('mmf-om4'),
        Type.Literal('mmf-om5'),
        Type.Literal('smf'),
        Type.Literal('smf-os1'),
        Type.Literal('smf-os2'),
        Type.Literal('aoc'),
        Type.Literal('power'),
      ]),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableCable' },
)

export type WritableCable = Static<typeof WritableCableSchema>

export const WritableCircuitSchema = Type.Object(
  {
    cid: Type.String({ minLength: 1, maxLength: 100 }),
    comments: Type.Optional(Type.String()),
    commit_rate: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    install_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    provider: Type.Integer(),
    status: Type.Optional(
      Type.Union([
        Type.Literal('planned'),
        Type.Literal('provisioning'),
        Type.Literal('active'),
        Type.Literal('offline'),
        Type.Literal('deprovisioning'),
        Type.Literal('decommissioned'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    termination_a: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    termination_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    termination_z: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    type: Type.Integer(),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableCircuit' },
)

export type WritableCircuit = Static<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    circuit: Type.Integer(),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    port_speed: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    pp_info: Type.Optional(Type.String({ maxLength: 100 })),
    provider_network: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    site: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    term_side: Type.Union([Type.Literal('A'), Type.Literal('Z')]),
    upstream_speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: 'Upstream speed, if different from port speed',
        }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    xconnect_id: Type.Optional(Type.String({ maxLength: 50 })),
  },
  { ref: 'WritableCircuitTermination' },
)

export type WritableCircuitTermination = Static<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    group: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    site: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    status: Type.Optional(
      Type.Union([
        Type.Literal('planned'),
        Type.Literal('staging'),
        Type.Literal('active'),
        Type.Literal('decommissioning'),
        Type.Literal('offline'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    type: Type.Integer(),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'WritableCluster' },
)

export type WritableCluster = Static<typeof WritableClusterSchema>

export const WritableConfigContextSchema = Type.Object(
  {
    cluster_groups: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    cluster_types: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    clusters: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    data: Type.Object({}),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_types: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    is_active: Type.Optional(Type.Boolean()),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    locations: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    platforms: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    regions: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    roles: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    site_groups: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    sites: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    tags: Type.Optional(Type.Array(Type.String({ pattern: '^[-\\w]+$' }), { uniqueItems: true })),
    tenant_groups: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    tenants: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    weight: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
  },
  { ref: 'WritableConfigContext' },
)

export type WritableConfigContext = Static<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    module: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    speed: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal(1200),
            Type.Literal(2400),
            Type.Literal(4800),
            Type.Literal(9600),
            Type.Literal(19200),
            Type.Literal(38400),
            Type.Literal(57600),
            Type.Literal(115200),
          ],
          { description: 'Port speed in bits per second' },
        ),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('de-9'),
          Type.Literal('db-25'),
          Type.Literal('rj-11'),
          Type.Literal('rj-12'),
          Type.Literal('rj-45'),
          Type.Literal('mini-din-8'),
          Type.Literal('usb-a'),
          Type.Literal('usb-b'),
          Type.Literal('usb-c'),
          Type.Literal('usb-mini-a'),
          Type.Literal('usb-mini-b'),
          Type.Literal('usb-micro-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-micro-ab'),
          Type.Literal('other'),
        ],
        { description: 'Physical port type' },
      ),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableConsolePort' },
)

export type WritableConsolePort = Static<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    type: Type.Optional(
      Type.Union([
        Type.Literal('de-9'),
        Type.Literal('db-25'),
        Type.Literal('rj-11'),
        Type.Literal('rj-12'),
        Type.Literal('rj-45'),
        Type.Literal('mini-din-8'),
        Type.Literal('usb-a'),
        Type.Literal('usb-b'),
        Type.Literal('usb-c'),
        Type.Literal('usb-mini-a'),
        Type.Literal('usb-mini-b'),
        Type.Literal('usb-micro-a'),
        Type.Literal('usb-micro-b'),
        Type.Literal('usb-micro-ab'),
        Type.Literal('other'),
      ]),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableConsolePortTemplate' },
)

export type WritableConsolePortTemplate = Static<typeof WritableConsolePortTemplateSchema>

export const WritableConsoleServerPortSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    module: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    speed: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal(1200),
            Type.Literal(2400),
            Type.Literal(4800),
            Type.Literal(9600),
            Type.Literal(19200),
            Type.Literal(38400),
            Type.Literal(57600),
            Type.Literal(115200),
          ],
          { description: 'Port speed in bits per second' },
        ),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('de-9'),
          Type.Literal('db-25'),
          Type.Literal('rj-11'),
          Type.Literal('rj-12'),
          Type.Literal('rj-45'),
          Type.Literal('mini-din-8'),
          Type.Literal('usb-a'),
          Type.Literal('usb-b'),
          Type.Literal('usb-c'),
          Type.Literal('usb-mini-a'),
          Type.Literal('usb-mini-b'),
          Type.Literal('usb-micro-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-micro-ab'),
          Type.Literal('other'),
        ],
        { description: 'Physical port type' },
      ),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableConsoleServerPort' },
)

export type WritableConsoleServerPort = Static<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    type: Type.Optional(
      Type.Union([
        Type.Literal('de-9'),
        Type.Literal('db-25'),
        Type.Literal('rj-11'),
        Type.Literal('rj-12'),
        Type.Literal('rj-45'),
        Type.Literal('mini-din-8'),
        Type.Literal('usb-a'),
        Type.Literal('usb-b'),
        Type.Literal('usb-c'),
        Type.Literal('usb-mini-a'),
        Type.Literal('usb-mini-b'),
        Type.Literal('usb-micro-a'),
        Type.Literal('usb-micro-b'),
        Type.Literal('usb-micro-ab'),
        Type.Literal('other'),
      ]),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableConsoleServerPortTemplate' },
)

export type WritableConsoleServerPortTemplate = Static<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableContactSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ maxLength: 200 })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    group: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    phone: Type.Optional(Type.String({ maxLength: 50 })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    title: Type.Optional(Type.String({ maxLength: 100 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableContact' },
)

export type WritableContact = Static<typeof WritableContactSchema>

export const WritableContactAssignmentSchema = Type.Object(
  {
    contact: Type.Integer(),
    content_type: Type.String(),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    object: Type.Optional(Type.Object({}, { readOnly: true })),
    object_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    priority: Type.Optional(
      Type.Union([
        Type.Literal('primary'),
        Type.Literal('secondary'),
        Type.Literal('tertiary'),
        Type.Literal('inactive'),
      ]),
    ),
    role: Type.Integer(),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableContactAssignment' },
)

export type WritableContactAssignment = Static<typeof WritableContactAssignmentSchema>

export const WritableContactGroupSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    contact_count: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableContactGroup' },
)

export type WritableContactGroup = Static<typeof WritableContactGroupSchema>

export const WritableCreateAvailableVLANSchema = Type.Object(
  {
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    role: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    site: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('reserved'), Type.Literal('deprecated')]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'WritableCreateAvailableVLAN' },
)

export type WritableCreateAvailableVLAN = Static<typeof WritableCreateAvailableVLANSchema>

export const WritableCustomFieldSchema = Type.Object(
  {
    choices: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ minLength: 1, maxLength: 100 }), {
          description: 'Comma-separated list of available choices (for selection fields)',
        }),
        Type.Null(),
      ]),
    ),
    content_types: Type.Array(Type.String(), { uniqueItems: true }),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    data_type: Type.Optional(Type.String({ readOnly: true })),
    default: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
          },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    filter_logic: Type.Optional(
      Type.Union([Type.Literal('disabled'), Type.Literal('loose'), Type.Literal('exact')], {
        description:
          'Loose matches any instance of a given string; exact matches the entire field.',
      }),
    ),
    group_name: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'Custom fields within the same group will be displayed together',
      }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          "Name of the field as displayed to users (if not provided, the field's name will be used)",
      }),
    ),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({
      pattern: '^[a-z0-9_]+$',
      minLength: 1,
      maxLength: 50,
      description: 'Internal field name',
    }),
    object_type: Type.Optional(Type.String()),
    required: Type.Optional(
      Type.Boolean({
        description:
          'If true, this field is required when creating new objects or editing an existing object.',
      }),
    ),
    search_weight: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 32767,
        description:
          'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('longtext'),
          Type.Literal('integer'),
          Type.Literal('decimal'),
          Type.Literal('boolean'),
          Type.Literal('date'),
          Type.Literal('url'),
          Type.Literal('json'),
          Type.Literal('select'),
          Type.Literal('multiselect'),
          Type.Literal('object'),
          Type.Literal('multiobject'),
        ],
        { description: 'The type of data this custom field holds' },
      ),
    ),
    ui_visibility: Type.Optional(
      Type.Union([Type.Literal('read-write'), Type.Literal('read-only'), Type.Literal('hidden')], {
        description: 'Specifies the visibility of custom field in the UI',
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    validation_maximum: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum allowed value (for numeric fields)',
        }),
        Type.Null(),
      ]),
    ),
    validation_minimum: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Minimum allowed value (for numeric fields)',
        }),
        Type.Null(),
      ]),
    ),
    validation_regex: Type.Optional(
      Type.String({
        maxLength: 500,
        description:
          'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
      }),
    ),
    weight: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 32767,
        description: 'Fields with higher weights appear lower in a form.',
      }),
    ),
  },
  { ref: 'WritableCustomField' },
)

export type WritableCustomField = Static<typeof WritableCustomFieldSchema>

export const WritableDeviceBaySchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    installed_device: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableDeviceBay' },
)

export type WritableDeviceBay = Static<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableDeviceBayTemplate' },
)

export type WritableDeviceBayTemplate = Static<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceTypeSchema = Type.Object(
  {
    airflow: Type.Optional(
      Type.Union([
        Type.Literal('front-to-rear'),
        Type.Literal('rear-to-front'),
        Type.Literal('left-to-right'),
        Type.Literal('right-to-left'),
        Type.Literal('side-to-rear'),
        Type.Literal('passive'),
        Type.Literal('mixed'),
      ]),
    ),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    front_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    is_full_depth: Type.Optional(
      Type.Boolean({ description: 'Device consumes both front and rear rack faces' }),
    ),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    manufacturer: Type.Integer(),
    model: Type.String({ minLength: 1, maxLength: 100 }),
    part_number: Type.Optional(
      Type.String({ maxLength: 50, description: 'Discrete part number (optional)' }),
    ),
    rear_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    subdevice_role: Type.Optional(
      Type.Union([Type.Literal('parent'), Type.Literal('child')], {
        description:
          'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    u_height: Type.Optional(Type.Number({ minimum: 0, default: 1 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    weight: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    weight_unit: Type.Optional(
      Type.Union([Type.Literal('kg'), Type.Literal('g'), Type.Literal('lb'), Type.Literal('oz')]),
    ),
  },
  { ref: 'WritableDeviceType' },
)

export type WritableDeviceType = Static<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = Type.Object(
  {
    airflow: Type.Optional(
      Type.Union([
        Type.Literal('front-to-rear'),
        Type.Literal('rear-to-front'),
        Type.Literal('left-to-right'),
        Type.Literal('right-to-left'),
        Type.Literal('side-to-rear'),
        Type.Literal('passive'),
        Type.Literal('mixed'),
      ]),
    ),
    asset_tag: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: 'A unique tag used to identify this device' }),
        Type.Null(),
      ]),
    ),
    cluster: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    comments: Type.Optional(Type.String()),
    config_context: Type.Optional(Type.Object({}, { readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_role: Type.Integer(),
    device_type: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    face: Type.Optional(Type.Union([Type.Literal('front'), Type.Literal('rear')])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    local_context_data: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    location: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
    parent_device: Type.Optional(NestedDeviceSchema),
    platform: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    position: Type.Optional(Type.Union([Type.Number({ minimum: 0.5 }), Type.Null()])),
    primary_ip: Type.Optional(Type.String({ readOnly: true })),
    primary_ip4: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    primary_ip6: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rack: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    serial: Type.Optional(Type.String({ maxLength: 50 })),
    site: Type.Integer(),
    status: Type.Optional(
      Type.Union([
        Type.Literal('offline'),
        Type.Literal('active'),
        Type.Literal('planned'),
        Type.Literal('staged'),
        Type.Literal('failed'),
        Type.Literal('inventory'),
        Type.Literal('decommissioning'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vc_position: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()]),
    ),
    vc_priority: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()]),
    ),
    virtual_chassis: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'WritableDeviceWithConfigContext' },
)

export type WritableDeviceWithConfigContext = Static<typeof WritableDeviceWithConfigContextSchema>

export const WritableFHRPGroupAssignmentSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    group: Type.Integer(),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    interface: Type.Optional(Type.Object({}, { readOnly: true })),
    interface_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    interface_type: Type.String(),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    priority: Type.Integer({ minimum: 0, maximum: 255 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableFHRPGroupAssignment' },
)

export type WritableFHRPGroupAssignment = Static<typeof WritableFHRPGroupAssignmentSchema>

export const WritableFrontPortSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    module: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    rear_port: Type.Integer(),
    rear_port_position: Type.Optional(Type.Integer({ minimum: 1, maximum: 1024 })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Union([
      Type.Literal('8p8c'),
      Type.Literal('8p6c'),
      Type.Literal('8p4c'),
      Type.Literal('8p2c'),
      Type.Literal('6p6c'),
      Type.Literal('6p4c'),
      Type.Literal('6p2c'),
      Type.Literal('4p4c'),
      Type.Literal('4p2c'),
      Type.Literal('gg45'),
      Type.Literal('tera-4p'),
      Type.Literal('tera-2p'),
      Type.Literal('tera-1p'),
      Type.Literal('110-punch'),
      Type.Literal('bnc'),
      Type.Literal('f'),
      Type.Literal('n'),
      Type.Literal('mrj21'),
      Type.Literal('fc'),
      Type.Literal('lc'),
      Type.Literal('lc-pc'),
      Type.Literal('lc-upc'),
      Type.Literal('lc-apc'),
      Type.Literal('lsh'),
      Type.Literal('lsh-pc'),
      Type.Literal('lsh-upc'),
      Type.Literal('lsh-apc'),
      Type.Literal('mpo'),
      Type.Literal('mtrj'),
      Type.Literal('sc'),
      Type.Literal('sc-pc'),
      Type.Literal('sc-upc'),
      Type.Literal('sc-apc'),
      Type.Literal('st'),
      Type.Literal('cs'),
      Type.Literal('sn'),
      Type.Literal('sma-905'),
      Type.Literal('sma-906'),
      Type.Literal('urm-p2'),
      Type.Literal('urm-p4'),
      Type.Literal('urm-p8'),
      Type.Literal('splice'),
      Type.Literal('other'),
    ]),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableFrontPort' },
)

export type WritableFrontPort = Static<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    rear_port: Type.Integer(),
    rear_port_position: Type.Optional(Type.Integer({ minimum: 1, maximum: 1024 })),
    type: Type.Union([
      Type.Literal('8p8c'),
      Type.Literal('8p6c'),
      Type.Literal('8p4c'),
      Type.Literal('8p2c'),
      Type.Literal('6p6c'),
      Type.Literal('6p4c'),
      Type.Literal('6p2c'),
      Type.Literal('4p4c'),
      Type.Literal('4p2c'),
      Type.Literal('gg45'),
      Type.Literal('tera-4p'),
      Type.Literal('tera-2p'),
      Type.Literal('tera-1p'),
      Type.Literal('110-punch'),
      Type.Literal('bnc'),
      Type.Literal('f'),
      Type.Literal('n'),
      Type.Literal('mrj21'),
      Type.Literal('fc'),
      Type.Literal('lc'),
      Type.Literal('lc-pc'),
      Type.Literal('lc-upc'),
      Type.Literal('lc-apc'),
      Type.Literal('lsh'),
      Type.Literal('lsh-pc'),
      Type.Literal('lsh-upc'),
      Type.Literal('lsh-apc'),
      Type.Literal('mpo'),
      Type.Literal('mtrj'),
      Type.Literal('sc'),
      Type.Literal('sc-pc'),
      Type.Literal('sc-upc'),
      Type.Literal('sc-apc'),
      Type.Literal('st'),
      Type.Literal('cs'),
      Type.Literal('sn'),
      Type.Literal('sma-905'),
      Type.Literal('sma-906'),
      Type.Literal('urm-p2'),
      Type.Literal('urm-p4'),
      Type.Literal('urm-p8'),
      Type.Literal('splice'),
      Type.Literal('other'),
    ]),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableFrontPortTemplate' },
)

export type WritableFrontPortTemplate = Static<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = Type.Object(
  {
    address: Type.String({ description: 'IPv4 or IPv6 address (with mask)' }),
    assigned_object: Type.Optional(Type.Object({}, { readOnly: true })),
    assigned_object_id: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 9223372036854776000 }), Type.Null()]),
    ),
    assigned_object_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    dns_name: Type.Optional(
      Type.String({
        pattern: '^([0-9A-Za-z_-]+|\\*)(\\.[0-9A-Za-z_-]+)*\\.?$',
        maxLength: 255,
        description: 'Hostname or FQDN (not case-sensitive)',
      }),
    ),
    family: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    nat_inside: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The IP for which this address is the "outside" IP' }),
        Type.Null(),
      ]),
    ),
    nat_outside: Type.Optional(Type.Array(NestedIPAddressSchema, { readOnly: true })),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('loopback'),
          Type.Literal('secondary'),
          Type.Literal('anycast'),
          Type.Literal('vip'),
          Type.Literal('vrrp'),
          Type.Literal('hsrp'),
          Type.Literal('glbp'),
          Type.Literal('carp'),
        ],
        { description: 'The functional role of this IP' },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('active'),
          Type.Literal('reserved'),
          Type.Literal('deprecated'),
          Type.Literal('dhcp'),
          Type.Literal('slaac'),
        ],
        { description: 'The operational status of this IP' },
      ),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vrf: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'WritableIPAddress' },
)

export type WritableIPAddress = Static<typeof WritableIPAddressSchema>

export const WritableIPRangeSchema = Type.Object(
  {
    children: Type.Optional(Type.Integer({ readOnly: true })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    end_address: Type.String({ description: 'IPv4 or IPv6 address (with mask)' }),
    family: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    role: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The primary function of this range' }),
        Type.Null(),
      ]),
    ),
    size: Type.Optional(Type.Integer({ readOnly: true })),
    start_address: Type.String({ description: 'IPv4 or IPv6 address (with mask)' }),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('reserved'), Type.Literal('deprecated')], {
        description: 'Operational status of this range',
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vrf: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'WritableIPRange' },
)

export type WritableIPRange = Static<typeof WritableIPRangeSchema>

export const WritableInterfaceSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    bridge: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    count_fhrp_groups: Type.Optional(Type.Integer({ readOnly: true })),
    count_ipaddresses: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    duplex: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('half'), Type.Literal('full'), Type.Literal('auto')]),
        Type.Null(),
      ]),
    ),
    enabled: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    l2vpn_termination: Type.Optional(Type.String({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    lag: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mac_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    mgmt_only: Type.Optional(
      Type.Boolean({ description: 'This interface is used only for out-of-band management' }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('access'), Type.Literal('tagged'), Type.Literal('tagged-all')]),
    ),
    module: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mtu: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65536 }), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    poe_mode: Type.Optional(Type.Union([Type.Literal('pd'), Type.Literal('pse')])),
    poe_type: Type.Optional(
      Type.Union([
        Type.Literal('type1-ieee802.3af'),
        Type.Literal('type2-ieee802.3at'),
        Type.Literal('type2-ieee802.3az'),
        Type.Literal('type3-ieee802.3bt'),
        Type.Literal('type4-ieee802.3bt'),
        Type.Literal('passive-24v-2pair'),
        Type.Literal('passive-24v-4pair'),
        Type.Literal('passive-48v-2pair'),
        Type.Literal('passive-48v-4pair'),
      ]),
    ),
    rf_channel: Type.Optional(
      Type.Union([
        Type.Literal('2.4g-1-2412-22'),
        Type.Literal('2.4g-2-2417-22'),
        Type.Literal('2.4g-3-2422-22'),
        Type.Literal('2.4g-4-2427-22'),
        Type.Literal('2.4g-5-2432-22'),
        Type.Literal('2.4g-6-2437-22'),
        Type.Literal('2.4g-7-2442-22'),
        Type.Literal('2.4g-8-2447-22'),
        Type.Literal('2.4g-9-2452-22'),
        Type.Literal('2.4g-10-2457-22'),
        Type.Literal('2.4g-11-2462-22'),
        Type.Literal('2.4g-12-2467-22'),
        Type.Literal('2.4g-13-2472-22'),
        Type.Literal('5g-32-5160-20'),
        Type.Literal('5g-34-5170-40'),
        Type.Literal('5g-36-5180-20'),
        Type.Literal('5g-38-5190-40'),
        Type.Literal('5g-40-5200-20'),
        Type.Literal('5g-42-5210-80'),
        Type.Literal('5g-44-5220-20'),
        Type.Literal('5g-46-5230-40'),
        Type.Literal('5g-48-5240-20'),
        Type.Literal('5g-50-5250-160'),
        Type.Literal('5g-52-5260-20'),
        Type.Literal('5g-54-5270-40'),
        Type.Literal('5g-56-5280-20'),
        Type.Literal('5g-58-5290-80'),
        Type.Literal('5g-60-5300-20'),
        Type.Literal('5g-62-5310-40'),
        Type.Literal('5g-64-5320-20'),
        Type.Literal('5g-100-5500-20'),
        Type.Literal('5g-102-5510-40'),
        Type.Literal('5g-104-5520-20'),
        Type.Literal('5g-106-5530-80'),
        Type.Literal('5g-108-5540-20'),
        Type.Literal('5g-110-5550-40'),
        Type.Literal('5g-112-5560-20'),
        Type.Literal('5g-114-5570-160'),
        Type.Literal('5g-116-5580-20'),
        Type.Literal('5g-118-5590-40'),
        Type.Literal('5g-120-5600-20'),
        Type.Literal('5g-122-5610-80'),
        Type.Literal('5g-124-5620-20'),
        Type.Literal('5g-126-5630-40'),
        Type.Literal('5g-128-5640-20'),
        Type.Literal('5g-132-5660-20'),
        Type.Literal('5g-134-5670-40'),
        Type.Literal('5g-136-5680-20'),
        Type.Literal('5g-138-5690-80'),
        Type.Literal('5g-140-5700-20'),
        Type.Literal('5g-142-5710-40'),
        Type.Literal('5g-144-5720-20'),
        Type.Literal('5g-149-5745-20'),
        Type.Literal('5g-151-5755-40'),
        Type.Literal('5g-153-5765-20'),
        Type.Literal('5g-155-5775-80'),
        Type.Literal('5g-157-5785-20'),
        Type.Literal('5g-159-5795-40'),
        Type.Literal('5g-161-5805-20'),
        Type.Literal('5g-163-5815-160'),
        Type.Literal('5g-165-5825-20'),
        Type.Literal('5g-167-5835-40'),
        Type.Literal('5g-169-5845-20'),
        Type.Literal('5g-171-5855-80'),
        Type.Literal('5g-173-5865-20'),
        Type.Literal('5g-175-5875-40'),
        Type.Literal('5g-177-5885-20'),
        Type.Literal('6g-1-5955-20'),
        Type.Literal('6g-3-5965-40'),
        Type.Literal('6g-5-5975-20'),
        Type.Literal('6g-7-5985-80'),
        Type.Literal('6g-9-5995-20'),
        Type.Literal('6g-11-6005-40'),
        Type.Literal('6g-13-6015-20'),
        Type.Literal('6g-15-6025-160'),
        Type.Literal('6g-17-6035-20'),
        Type.Literal('6g-19-6045-40'),
        Type.Literal('6g-21-6055-20'),
        Type.Literal('6g-23-6065-80'),
        Type.Literal('6g-25-6075-20'),
        Type.Literal('6g-27-6085-40'),
        Type.Literal('6g-29-6095-20'),
        Type.Literal('6g-31-6105-320'),
        Type.Literal('6g-33-6115-20'),
        Type.Literal('6g-35-6125-40'),
        Type.Literal('6g-37-6135-20'),
        Type.Literal('6g-39-6145-80'),
        Type.Literal('6g-41-6155-20'),
        Type.Literal('6g-43-6165-40'),
        Type.Literal('6g-45-6175-20'),
        Type.Literal('6g-47-6185-160'),
        Type.Literal('6g-49-6195-20'),
        Type.Literal('6g-51-6205-40'),
        Type.Literal('6g-53-6215-20'),
        Type.Literal('6g-55-6225-80'),
        Type.Literal('6g-57-6235-20'),
        Type.Literal('6g-59-6245-40'),
        Type.Literal('6g-61-6255-20'),
        Type.Literal('6g-65-6275-20'),
        Type.Literal('6g-67-6285-40'),
        Type.Literal('6g-69-6295-20'),
        Type.Literal('6g-71-6305-80'),
        Type.Literal('6g-73-6315-20'),
        Type.Literal('6g-75-6325-40'),
        Type.Literal('6g-77-6335-20'),
        Type.Literal('6g-79-6345-160'),
        Type.Literal('6g-81-6355-20'),
        Type.Literal('6g-83-6365-40'),
        Type.Literal('6g-85-6375-20'),
        Type.Literal('6g-87-6385-80'),
        Type.Literal('6g-89-6395-20'),
        Type.Literal('6g-91-6405-40'),
        Type.Literal('6g-93-6415-20'),
        Type.Literal('6g-95-6425-320'),
        Type.Literal('6g-97-6435-20'),
        Type.Literal('6g-99-6445-40'),
        Type.Literal('6g-101-6455-20'),
        Type.Literal('6g-103-6465-80'),
        Type.Literal('6g-105-6475-20'),
        Type.Literal('6g-107-6485-40'),
        Type.Literal('6g-109-6495-20'),
        Type.Literal('6g-111-6505-160'),
        Type.Literal('6g-113-6515-20'),
        Type.Literal('6g-115-6525-40'),
        Type.Literal('6g-117-6535-20'),
        Type.Literal('6g-119-6545-80'),
        Type.Literal('6g-121-6555-20'),
        Type.Literal('6g-123-6565-40'),
        Type.Literal('6g-125-6575-20'),
        Type.Literal('6g-129-6595-20'),
        Type.Literal('6g-131-6605-40'),
        Type.Literal('6g-133-6615-20'),
        Type.Literal('6g-135-6625-80'),
        Type.Literal('6g-137-6635-20'),
        Type.Literal('6g-139-6645-40'),
        Type.Literal('6g-141-6655-20'),
        Type.Literal('6g-143-6665-160'),
        Type.Literal('6g-145-6675-20'),
        Type.Literal('6g-147-6685-40'),
        Type.Literal('6g-149-6695-20'),
        Type.Literal('6g-151-6705-80'),
        Type.Literal('6g-153-6715-20'),
        Type.Literal('6g-155-6725-40'),
        Type.Literal('6g-157-6735-20'),
        Type.Literal('6g-159-6745-320'),
        Type.Literal('6g-161-6755-20'),
        Type.Literal('6g-163-6765-40'),
        Type.Literal('6g-165-6775-20'),
        Type.Literal('6g-167-6785-80'),
        Type.Literal('6g-169-6795-20'),
        Type.Literal('6g-171-6805-40'),
        Type.Literal('6g-173-6815-20'),
        Type.Literal('6g-175-6825-160'),
        Type.Literal('6g-177-6835-20'),
        Type.Literal('6g-179-6845-40'),
        Type.Literal('6g-181-6855-20'),
        Type.Literal('6g-183-6865-80'),
        Type.Literal('6g-185-6875-20'),
        Type.Literal('6g-187-6885-40'),
        Type.Literal('6g-189-6895-20'),
        Type.Literal('6g-193-6915-20'),
        Type.Literal('6g-195-6925-40'),
        Type.Literal('6g-197-6935-20'),
        Type.Literal('6g-199-6945-80'),
        Type.Literal('6g-201-6955-20'),
        Type.Literal('6g-203-6965-40'),
        Type.Literal('6g-205-6975-20'),
        Type.Literal('6g-207-6985-160'),
        Type.Literal('6g-209-6995-20'),
        Type.Literal('6g-211-7005-40'),
        Type.Literal('6g-213-7015-20'),
        Type.Literal('6g-215-7025-80'),
        Type.Literal('6g-217-7035-20'),
        Type.Literal('6g-219-7045-40'),
        Type.Literal('6g-221-7055-20'),
        Type.Literal('6g-225-7075-20'),
        Type.Literal('6g-227-7085-40'),
        Type.Literal('6g-229-7095-20'),
        Type.Literal('6g-233-7115-20'),
        Type.Literal('60g-1-58320-2160'),
        Type.Literal('60g-2-60480-2160'),
        Type.Literal('60g-3-62640-2160'),
        Type.Literal('60g-4-64800-2160'),
        Type.Literal('60g-5-66960-2160'),
        Type.Literal('60g-6-69120-2160'),
        Type.Literal('60g-9-59400-4320'),
        Type.Literal('60g-10-61560-4320'),
        Type.Literal('60g-11-63720-4320'),
        Type.Literal('60g-12-65880-4320'),
        Type.Literal('60g-13-68040-4320'),
        Type.Literal('60g-17-60480-6480'),
        Type.Literal('60g-18-62640-6480'),
        Type.Literal('60g-19-64800-6480'),
        Type.Literal('60g-20-66960-6480'),
        Type.Literal('60g-25-61560-6480'),
        Type.Literal('60g-26-63720-6480'),
        Type.Literal('60g-27-65880-6480'),
      ]),
    ),
    rf_channel_frequency: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    rf_channel_width: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    rf_role: Type.Optional(Type.Union([Type.Literal('ap'), Type.Literal('station')])),
    speed: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    tagged_vlans: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tx_power: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 127 }), Type.Null()])),
    type: Type.Union([
      Type.Literal('virtual'),
      Type.Literal('bridge'),
      Type.Literal('lag'),
      Type.Literal('100base-fx'),
      Type.Literal('100base-lfx'),
      Type.Literal('100base-tx'),
      Type.Literal('100base-t1'),
      Type.Literal('1000base-t'),
      Type.Literal('2.5gbase-t'),
      Type.Literal('5gbase-t'),
      Type.Literal('10gbase-t'),
      Type.Literal('10gbase-cx4'),
      Type.Literal('1000base-x-gbic'),
      Type.Literal('1000base-x-sfp'),
      Type.Literal('10gbase-x-sfpp'),
      Type.Literal('10gbase-x-xfp'),
      Type.Literal('10gbase-x-xenpak'),
      Type.Literal('10gbase-x-x2'),
      Type.Literal('25gbase-x-sfp28'),
      Type.Literal('50gbase-x-sfp56'),
      Type.Literal('40gbase-x-qsfpp'),
      Type.Literal('50gbase-x-sfp28'),
      Type.Literal('100gbase-x-cfp'),
      Type.Literal('100gbase-x-cfp2'),
      Type.Literal('200gbase-x-cfp2'),
      Type.Literal('100gbase-x-cfp4'),
      Type.Literal('100gbase-x-cpak'),
      Type.Literal('100gbase-x-qsfp28'),
      Type.Literal('200gbase-x-qsfp56'),
      Type.Literal('400gbase-x-qsfpdd'),
      Type.Literal('400gbase-x-osfp'),
      Type.Literal('800gbase-x-qsfpdd'),
      Type.Literal('800gbase-x-osfp'),
      Type.Literal('1000base-kx'),
      Type.Literal('10gbase-kr'),
      Type.Literal('10gbase-kx4'),
      Type.Literal('25gbase-kr'),
      Type.Literal('40gbase-kr4'),
      Type.Literal('50gbase-kr'),
      Type.Literal('100gbase-kp4'),
      Type.Literal('100gbase-kr2'),
      Type.Literal('100gbase-kr4'),
      Type.Literal('ieee802.11a'),
      Type.Literal('ieee802.11g'),
      Type.Literal('ieee802.11n'),
      Type.Literal('ieee802.11ac'),
      Type.Literal('ieee802.11ad'),
      Type.Literal('ieee802.11ax'),
      Type.Literal('ieee802.11ay'),
      Type.Literal('ieee802.15.1'),
      Type.Literal('other-wireless'),
      Type.Literal('gsm'),
      Type.Literal('cdma'),
      Type.Literal('lte'),
      Type.Literal('sonet-oc3'),
      Type.Literal('sonet-oc12'),
      Type.Literal('sonet-oc48'),
      Type.Literal('sonet-oc192'),
      Type.Literal('sonet-oc768'),
      Type.Literal('sonet-oc1920'),
      Type.Literal('sonet-oc3840'),
      Type.Literal('1gfc-sfp'),
      Type.Literal('2gfc-sfp'),
      Type.Literal('4gfc-sfp'),
      Type.Literal('8gfc-sfpp'),
      Type.Literal('16gfc-sfpp'),
      Type.Literal('32gfc-sfp28'),
      Type.Literal('64gfc-qsfpp'),
      Type.Literal('128gfc-qsfp28'),
      Type.Literal('infiniband-sdr'),
      Type.Literal('infiniband-ddr'),
      Type.Literal('infiniband-qdr'),
      Type.Literal('infiniband-fdr10'),
      Type.Literal('infiniband-fdr'),
      Type.Literal('infiniband-edr'),
      Type.Literal('infiniband-hdr'),
      Type.Literal('infiniband-ndr'),
      Type.Literal('infiniband-xdr'),
      Type.Literal('t1'),
      Type.Literal('e1'),
      Type.Literal('t3'),
      Type.Literal('e3'),
      Type.Literal('xdsl'),
      Type.Literal('docsis'),
      Type.Literal('gpon'),
      Type.Literal('xg-pon'),
      Type.Literal('xgs-pon'),
      Type.Literal('ng-pon2'),
      Type.Literal('epon'),
      Type.Literal('10g-epon'),
      Type.Literal('cisco-stackwise'),
      Type.Literal('cisco-stackwise-plus'),
      Type.Literal('cisco-flexstack'),
      Type.Literal('cisco-flexstack-plus'),
      Type.Literal('cisco-stackwise-80'),
      Type.Literal('cisco-stackwise-160'),
      Type.Literal('cisco-stackwise-320'),
      Type.Literal('cisco-stackwise-480'),
      Type.Literal('cisco-stackwise-1t'),
      Type.Literal('juniper-vcp'),
      Type.Literal('extreme-summitstack'),
      Type.Literal('extreme-summitstack-128'),
      Type.Literal('extreme-summitstack-256'),
      Type.Literal('extreme-summitstack-512'),
      Type.Literal('other'),
    ]),
    untagged_vlan: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vdcs: Type.Array(Type.Integer(), { uniqueItems: true }),
    vrf: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    wireless_lans: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    wireless_link: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    wwn: Type.Optional(
      Type.Union([Type.String({ description: '64-bit World Wide Name' }), Type.Null()]),
    ),
  },
  { ref: 'WritableInterface' },
)

export type WritableInterface = Static<typeof WritableInterfaceSchema>

export const WritableInterfaceTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    mgmt_only: Type.Optional(Type.Boolean()),
    module_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    poe_mode: Type.Optional(Type.Union([Type.Literal('pd'), Type.Literal('pse')])),
    poe_type: Type.Optional(
      Type.Union([
        Type.Literal('type1-ieee802.3af'),
        Type.Literal('type2-ieee802.3at'),
        Type.Literal('type2-ieee802.3az'),
        Type.Literal('type3-ieee802.3bt'),
        Type.Literal('type4-ieee802.3bt'),
        Type.Literal('passive-24v-2pair'),
        Type.Literal('passive-24v-4pair'),
        Type.Literal('passive-48v-2pair'),
        Type.Literal('passive-48v-4pair'),
      ]),
    ),
    type: Type.Union([
      Type.Literal('virtual'),
      Type.Literal('bridge'),
      Type.Literal('lag'),
      Type.Literal('100base-fx'),
      Type.Literal('100base-lfx'),
      Type.Literal('100base-tx'),
      Type.Literal('100base-t1'),
      Type.Literal('1000base-t'),
      Type.Literal('2.5gbase-t'),
      Type.Literal('5gbase-t'),
      Type.Literal('10gbase-t'),
      Type.Literal('10gbase-cx4'),
      Type.Literal('1000base-x-gbic'),
      Type.Literal('1000base-x-sfp'),
      Type.Literal('10gbase-x-sfpp'),
      Type.Literal('10gbase-x-xfp'),
      Type.Literal('10gbase-x-xenpak'),
      Type.Literal('10gbase-x-x2'),
      Type.Literal('25gbase-x-sfp28'),
      Type.Literal('50gbase-x-sfp56'),
      Type.Literal('40gbase-x-qsfpp'),
      Type.Literal('50gbase-x-sfp28'),
      Type.Literal('100gbase-x-cfp'),
      Type.Literal('100gbase-x-cfp2'),
      Type.Literal('200gbase-x-cfp2'),
      Type.Literal('100gbase-x-cfp4'),
      Type.Literal('100gbase-x-cpak'),
      Type.Literal('100gbase-x-qsfp28'),
      Type.Literal('200gbase-x-qsfp56'),
      Type.Literal('400gbase-x-qsfpdd'),
      Type.Literal('400gbase-x-osfp'),
      Type.Literal('800gbase-x-qsfpdd'),
      Type.Literal('800gbase-x-osfp'),
      Type.Literal('1000base-kx'),
      Type.Literal('10gbase-kr'),
      Type.Literal('10gbase-kx4'),
      Type.Literal('25gbase-kr'),
      Type.Literal('40gbase-kr4'),
      Type.Literal('50gbase-kr'),
      Type.Literal('100gbase-kp4'),
      Type.Literal('100gbase-kr2'),
      Type.Literal('100gbase-kr4'),
      Type.Literal('ieee802.11a'),
      Type.Literal('ieee802.11g'),
      Type.Literal('ieee802.11n'),
      Type.Literal('ieee802.11ac'),
      Type.Literal('ieee802.11ad'),
      Type.Literal('ieee802.11ax'),
      Type.Literal('ieee802.11ay'),
      Type.Literal('ieee802.15.1'),
      Type.Literal('other-wireless'),
      Type.Literal('gsm'),
      Type.Literal('cdma'),
      Type.Literal('lte'),
      Type.Literal('sonet-oc3'),
      Type.Literal('sonet-oc12'),
      Type.Literal('sonet-oc48'),
      Type.Literal('sonet-oc192'),
      Type.Literal('sonet-oc768'),
      Type.Literal('sonet-oc1920'),
      Type.Literal('sonet-oc3840'),
      Type.Literal('1gfc-sfp'),
      Type.Literal('2gfc-sfp'),
      Type.Literal('4gfc-sfp'),
      Type.Literal('8gfc-sfpp'),
      Type.Literal('16gfc-sfpp'),
      Type.Literal('32gfc-sfp28'),
      Type.Literal('64gfc-qsfpp'),
      Type.Literal('128gfc-qsfp28'),
      Type.Literal('infiniband-sdr'),
      Type.Literal('infiniband-ddr'),
      Type.Literal('infiniband-qdr'),
      Type.Literal('infiniband-fdr10'),
      Type.Literal('infiniband-fdr'),
      Type.Literal('infiniband-edr'),
      Type.Literal('infiniband-hdr'),
      Type.Literal('infiniband-ndr'),
      Type.Literal('infiniband-xdr'),
      Type.Literal('t1'),
      Type.Literal('e1'),
      Type.Literal('t3'),
      Type.Literal('e3'),
      Type.Literal('xdsl'),
      Type.Literal('docsis'),
      Type.Literal('gpon'),
      Type.Literal('xg-pon'),
      Type.Literal('xgs-pon'),
      Type.Literal('ng-pon2'),
      Type.Literal('epon'),
      Type.Literal('10g-epon'),
      Type.Literal('cisco-stackwise'),
      Type.Literal('cisco-stackwise-plus'),
      Type.Literal('cisco-flexstack'),
      Type.Literal('cisco-flexstack-plus'),
      Type.Literal('cisco-stackwise-80'),
      Type.Literal('cisco-stackwise-160'),
      Type.Literal('cisco-stackwise-320'),
      Type.Literal('cisco-stackwise-480'),
      Type.Literal('cisco-stackwise-1t'),
      Type.Literal('juniper-vcp'),
      Type.Literal('extreme-summitstack'),
      Type.Literal('extreme-summitstack-128'),
      Type.Literal('extreme-summitstack-256'),
      Type.Literal('extreme-summitstack-512'),
      Type.Literal('other'),
    ]),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableInterfaceTemplate' },
)

export type WritableInterfaceTemplate = Static<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    asset_tag: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: 'A unique tag used to identify this item' }),
        Type.Null(),
      ]),
    ),
    component: Type.Optional(Type.Object({}, { readOnly: true })),
    component_id: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 9223372036854776000 }), Type.Null()]),
    ),
    component_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    discovered: Type.Optional(
      Type.Boolean({ description: 'This item was automatically discovered' }),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    manufacturer: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    part_id: Type.Optional(
      Type.String({ maxLength: 50, description: 'Manufacturer-assigned part identifier' }),
    ),
    role: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    serial: Type.Optional(Type.String({ maxLength: 50 })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableInventoryItem' },
)

export type WritableInventoryItem = Static<typeof WritableInventoryItemSchema>

export const WritableInventoryItemTemplateSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    component: Type.Optional(Type.Object({}, { readOnly: true })),
    component_id: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 9223372036854776000 }), Type.Null()]),
    ),
    component_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    manufacturer: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    part_id: Type.Optional(
      Type.String({ maxLength: 50, description: 'Manufacturer-assigned part identifier' }),
    ),
    role: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableInventoryItemTemplate' },
)

export type WritableInventoryItemTemplate = Static<typeof WritableInventoryItemTemplateSchema>

export const WritableJournalEntrySchema = Type.Object(
  {
    assigned_object: Type.Optional(Type.Object({}, { readOnly: true })),
    assigned_object_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    assigned_object_type: Type.String(),
    comments: Type.String({ minLength: 1 }),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    created_by: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    kind: Type.Optional(
      Type.Union([
        Type.Literal('info'),
        Type.Literal('success'),
        Type.Literal('warning'),
        Type.Literal('danger'),
      ]),
    ),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableJournalEntry' },
)

export type WritableJournalEntry = Static<typeof WritableJournalEntrySchema>

export const WritableL2VPNSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    export_targets: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    identifier: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: -9223372036854776000, maximum: 9223372036854776000 }),
        Type.Null(),
      ]),
    ),
    import_targets: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    type: Type.Union([
      Type.Literal('vpws'),
      Type.Literal('vpls'),
      Type.Literal('vxlan'),
      Type.Literal('vxlan-evpn'),
      Type.Literal('mpls-evpn'),
      Type.Literal('pbb-evpn'),
      Type.Literal('epl'),
      Type.Literal('evpl'),
      Type.Literal('ep-lan'),
      Type.Literal('evp-lan'),
      Type.Literal('ep-tree'),
      Type.Literal('evp-tree'),
    ]),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableL2VPN' },
)

export type WritableL2VPN = Static<typeof WritableL2VPNSchema>

export const WritableL2VPNTerminationSchema = Type.Object(
  {
    assigned_object: Type.Optional(Type.Object({}, { readOnly: true })),
    assigned_object_id: Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    assigned_object_type: Type.String(),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    l2vpn: Type.Integer(),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableL2VPNTermination' },
)

export type WritableL2VPNTermination = Static<typeof WritableL2VPNTerminationSchema>

export const WritableLocationSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rack_count: Type.Optional(Type.Integer({ readOnly: true })),
    site: Type.Integer(),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    status: Type.Optional(
      Type.Union([
        Type.Literal('planned'),
        Type.Literal('staging'),
        Type.Literal('active'),
        Type.Literal('decommissioning'),
        Type.Literal('retired'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableLocation' },
)

export type WritableLocation = Static<typeof WritableLocationSchema>

export const WritableModuleSchema = Type.Object(
  {
    asset_tag: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: 'A unique tag used to identify this device' }),
        Type.Null(),
      ]),
    ),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_bay: Type.Integer(),
    module_type: Type.Integer(),
    serial: Type.Optional(Type.String({ maxLength: 50 })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('offline'),
        Type.Literal('active'),
        Type.Literal('planned'),
        Type.Literal('staged'),
        Type.Literal('failed'),
        Type.Literal('decommissioning'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableModule' },
)

export type WritableModule = Static<typeof WritableModuleSchema>

export const WritableModuleBaySchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    installed_module: Type.Integer(),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    position: Type.Optional(
      Type.String({
        maxLength: 30,
        description: 'Identifier to reference when renaming installed components',
      }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableModuleBay' },
)

export type WritableModuleBay = Static<typeof WritableModuleBaySchema>

export const WritableModuleBayTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    position: Type.Optional(
      Type.String({
        maxLength: 30,
        description: 'Identifier to reference when renaming installed components',
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableModuleBayTemplate' },
)

export type WritableModuleBayTemplate = Static<typeof WritableModuleBayTemplateSchema>

export const WritableModuleTypeSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    manufacturer: Type.Integer(),
    model: Type.String({ minLength: 1, maxLength: 100 }),
    part_number: Type.Optional(
      Type.String({ maxLength: 50, description: 'Discrete part number (optional)' }),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    weight: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    weight_unit: Type.Optional(
      Type.Union([Type.Literal('kg'), Type.Literal('g'), Type.Literal('lb'), Type.Literal('oz')]),
    ),
  },
  { ref: 'WritableModuleType' },
)

export type WritableModuleType = Static<typeof WritableModuleTypeSchema>

export const WritableObjectPermissionSchema = Type.Object(
  {
    actions: Type.Array(Type.String({ minLength: 1, maxLength: 30 }), {
      description: 'The list of actions granted by this permission',
    }),
    constraints: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description: 'Queryset filter matching the applicable objects of the selected type(s)',
          },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    enabled: Type.Optional(Type.Boolean()),
    groups: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    object_types: Type.Array(Type.String(), { uniqueItems: true }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    users: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  },
  { ref: 'WritableObjectPermission' },
)

export type WritableObjectPermission = Static<typeof WritableObjectPermissionSchema>

export const WritablePlatformSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    manufacturer: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Optionally limit this platform to devices of a certain manufacturer',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    napalm_args: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
          },
        ),
        Type.Null(),
      ]),
    ),
    napalm_driver: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'The name of the NAPALM driver to use when interacting with devices',
      }),
    ),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'WritablePlatform' },
)

export type WritablePlatform = Static<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    amperage: Type.Optional(Type.Integer({ minimum: 1, maximum: 32767 })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    comments: Type.Optional(Type.String()),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    max_utilization: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum permissible draw (percentage)',
      }),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    phase: Type.Optional(Type.Union([Type.Literal('single-phase'), Type.Literal('three-phase')])),
    power_panel: Type.Integer(),
    rack: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    status: Type.Optional(
      Type.Union([
        Type.Literal('offline'),
        Type.Literal('active'),
        Type.Literal('planned'),
        Type.Literal('failed'),
      ]),
    ),
    supply: Type.Optional(Type.Union([Type.Literal('ac'), Type.Literal('dc')])),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Optional(Type.Union([Type.Literal('primary'), Type.Literal('redundant')])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    voltage: Type.Optional(Type.Integer({ minimum: -32768, maximum: 32767 })),
  },
  { ref: 'WritablePowerFeed' },
)

export type WritablePowerFeed = Static<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    feed_leg: Type.Optional(
      Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')], {
        description: 'Phase (for three-phase feeds)',
      }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    module: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    power_port: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('iec-60320-c5'),
          Type.Literal('iec-60320-c7'),
          Type.Literal('iec-60320-c13'),
          Type.Literal('iec-60320-c15'),
          Type.Literal('iec-60320-c19'),
          Type.Literal('iec-60320-c21'),
          Type.Literal('iec-60309-p-n-e-4h'),
          Type.Literal('iec-60309-p-n-e-6h'),
          Type.Literal('iec-60309-p-n-e-9h'),
          Type.Literal('iec-60309-2p-e-4h'),
          Type.Literal('iec-60309-2p-e-6h'),
          Type.Literal('iec-60309-2p-e-9h'),
          Type.Literal('iec-60309-3p-e-4h'),
          Type.Literal('iec-60309-3p-e-6h'),
          Type.Literal('iec-60309-3p-e-9h'),
          Type.Literal('iec-60309-3p-n-e-4h'),
          Type.Literal('iec-60309-3p-n-e-6h'),
          Type.Literal('iec-60309-3p-n-e-9h'),
          Type.Literal('nema-1-15r'),
          Type.Literal('nema-5-15r'),
          Type.Literal('nema-5-20r'),
          Type.Literal('nema-5-30r'),
          Type.Literal('nema-5-50r'),
          Type.Literal('nema-6-15r'),
          Type.Literal('nema-6-20r'),
          Type.Literal('nema-6-30r'),
          Type.Literal('nema-6-50r'),
          Type.Literal('nema-10-30r'),
          Type.Literal('nema-10-50r'),
          Type.Literal('nema-14-20r'),
          Type.Literal('nema-14-30r'),
          Type.Literal('nema-14-50r'),
          Type.Literal('nema-14-60r'),
          Type.Literal('nema-15-15r'),
          Type.Literal('nema-15-20r'),
          Type.Literal('nema-15-30r'),
          Type.Literal('nema-15-50r'),
          Type.Literal('nema-15-60r'),
          Type.Literal('nema-l1-15r'),
          Type.Literal('nema-l5-15r'),
          Type.Literal('nema-l5-20r'),
          Type.Literal('nema-l5-30r'),
          Type.Literal('nema-l5-50r'),
          Type.Literal('nema-l6-15r'),
          Type.Literal('nema-l6-20r'),
          Type.Literal('nema-l6-30r'),
          Type.Literal('nema-l6-50r'),
          Type.Literal('nema-l10-30r'),
          Type.Literal('nema-l14-20r'),
          Type.Literal('nema-l14-30r'),
          Type.Literal('nema-l14-50r'),
          Type.Literal('nema-l14-60r'),
          Type.Literal('nema-l15-20r'),
          Type.Literal('nema-l15-30r'),
          Type.Literal('nema-l15-50r'),
          Type.Literal('nema-l15-60r'),
          Type.Literal('nema-l21-20r'),
          Type.Literal('nema-l21-30r'),
          Type.Literal('nema-l22-30r'),
          Type.Literal('CS6360C'),
          Type.Literal('CS6364C'),
          Type.Literal('CS8164C'),
          Type.Literal('CS8264C'),
          Type.Literal('CS8364C'),
          Type.Literal('CS8464C'),
          Type.Literal('ita-e'),
          Type.Literal('ita-f'),
          Type.Literal('ita-g'),
          Type.Literal('ita-h'),
          Type.Literal('ita-i'),
          Type.Literal('ita-j'),
          Type.Literal('ita-k'),
          Type.Literal('ita-l'),
          Type.Literal('ita-m'),
          Type.Literal('ita-n'),
          Type.Literal('ita-o'),
          Type.Literal('ita-multistandard'),
          Type.Literal('usb-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-c'),
          Type.Literal('dc-terminal'),
          Type.Literal('hdot-cx'),
          Type.Literal('saf-d-grid'),
          Type.Literal('neutrik-powercon-20a'),
          Type.Literal('neutrik-powercon-32a'),
          Type.Literal('neutrik-powercon-true1'),
          Type.Literal('neutrik-powercon-true1-top'),
          Type.Literal('ubiquiti-smartpower'),
          Type.Literal('hardwired'),
          Type.Literal('other'),
        ],
        { description: 'Physical port type' },
      ),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritablePowerOutlet' },
)

export type WritablePowerOutlet = Static<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    display: Type.Optional(Type.String({ readOnly: true })),
    feed_leg: Type.Optional(
      Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')], {
        description: 'Phase (for three-phase feeds)',
      }),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    power_port: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    type: Type.Optional(
      Type.Union([
        Type.Literal('iec-60320-c5'),
        Type.Literal('iec-60320-c7'),
        Type.Literal('iec-60320-c13'),
        Type.Literal('iec-60320-c15'),
        Type.Literal('iec-60320-c19'),
        Type.Literal('iec-60320-c21'),
        Type.Literal('iec-60309-p-n-e-4h'),
        Type.Literal('iec-60309-p-n-e-6h'),
        Type.Literal('iec-60309-p-n-e-9h'),
        Type.Literal('iec-60309-2p-e-4h'),
        Type.Literal('iec-60309-2p-e-6h'),
        Type.Literal('iec-60309-2p-e-9h'),
        Type.Literal('iec-60309-3p-e-4h'),
        Type.Literal('iec-60309-3p-e-6h'),
        Type.Literal('iec-60309-3p-e-9h'),
        Type.Literal('iec-60309-3p-n-e-4h'),
        Type.Literal('iec-60309-3p-n-e-6h'),
        Type.Literal('iec-60309-3p-n-e-9h'),
        Type.Literal('nema-1-15r'),
        Type.Literal('nema-5-15r'),
        Type.Literal('nema-5-20r'),
        Type.Literal('nema-5-30r'),
        Type.Literal('nema-5-50r'),
        Type.Literal('nema-6-15r'),
        Type.Literal('nema-6-20r'),
        Type.Literal('nema-6-30r'),
        Type.Literal('nema-6-50r'),
        Type.Literal('nema-10-30r'),
        Type.Literal('nema-10-50r'),
        Type.Literal('nema-14-20r'),
        Type.Literal('nema-14-30r'),
        Type.Literal('nema-14-50r'),
        Type.Literal('nema-14-60r'),
        Type.Literal('nema-15-15r'),
        Type.Literal('nema-15-20r'),
        Type.Literal('nema-15-30r'),
        Type.Literal('nema-15-50r'),
        Type.Literal('nema-15-60r'),
        Type.Literal('nema-l1-15r'),
        Type.Literal('nema-l5-15r'),
        Type.Literal('nema-l5-20r'),
        Type.Literal('nema-l5-30r'),
        Type.Literal('nema-l5-50r'),
        Type.Literal('nema-l6-15r'),
        Type.Literal('nema-l6-20r'),
        Type.Literal('nema-l6-30r'),
        Type.Literal('nema-l6-50r'),
        Type.Literal('nema-l10-30r'),
        Type.Literal('nema-l14-20r'),
        Type.Literal('nema-l14-30r'),
        Type.Literal('nema-l14-50r'),
        Type.Literal('nema-l14-60r'),
        Type.Literal('nema-l15-20r'),
        Type.Literal('nema-l15-30r'),
        Type.Literal('nema-l15-50r'),
        Type.Literal('nema-l15-60r'),
        Type.Literal('nema-l21-20r'),
        Type.Literal('nema-l21-30r'),
        Type.Literal('nema-l22-30r'),
        Type.Literal('CS6360C'),
        Type.Literal('CS6364C'),
        Type.Literal('CS8164C'),
        Type.Literal('CS8264C'),
        Type.Literal('CS8364C'),
        Type.Literal('CS8464C'),
        Type.Literal('ita-e'),
        Type.Literal('ita-f'),
        Type.Literal('ita-g'),
        Type.Literal('ita-h'),
        Type.Literal('ita-i'),
        Type.Literal('ita-j'),
        Type.Literal('ita-k'),
        Type.Literal('ita-l'),
        Type.Literal('ita-m'),
        Type.Literal('ita-n'),
        Type.Literal('ita-o'),
        Type.Literal('ita-multistandard'),
        Type.Literal('usb-a'),
        Type.Literal('usb-micro-b'),
        Type.Literal('usb-c'),
        Type.Literal('dc-terminal'),
        Type.Literal('hdot-cx'),
        Type.Literal('saf-d-grid'),
        Type.Literal('neutrik-powercon-20a'),
        Type.Literal('neutrik-powercon-32a'),
        Type.Literal('neutrik-powercon-true1'),
        Type.Literal('neutrik-powercon-true1-top'),
        Type.Literal('ubiquiti-smartpower'),
        Type.Literal('hardwired'),
        Type.Literal('other'),
      ]),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritablePowerOutletTemplate' },
)

export type WritablePowerOutletTemplate = Static<typeof WritablePowerOutletTemplateSchema>

export const WritablePowerPanelSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    location: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    powerfeed_count: Type.Optional(Type.Integer({ readOnly: true })),
    site: Type.Integer(),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritablePowerPanel' },
)

export type WritablePowerPanel = Static<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    allocated_draw: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 32767, description: 'Allocated power draw (watts)' }),
        Type.Null(),
      ]),
    ),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    connected_endpoints: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the type of connected object.\n',
        readOnly: true,
      }),
    ),
    connected_endpoints_reachable: Type.Optional(Type.Boolean({ readOnly: true })),
    connected_endpoints_type: Type.Optional(Type.String({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    maximum_draw: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 32767, description: 'Maximum power draw (watts)' }),
        Type.Null(),
      ]),
    ),
    module: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('iec-60320-c6'),
          Type.Literal('iec-60320-c8'),
          Type.Literal('iec-60320-c14'),
          Type.Literal('iec-60320-c16'),
          Type.Literal('iec-60320-c20'),
          Type.Literal('iec-60320-c22'),
          Type.Literal('iec-60309-p-n-e-4h'),
          Type.Literal('iec-60309-p-n-e-6h'),
          Type.Literal('iec-60309-p-n-e-9h'),
          Type.Literal('iec-60309-2p-e-4h'),
          Type.Literal('iec-60309-2p-e-6h'),
          Type.Literal('iec-60309-2p-e-9h'),
          Type.Literal('iec-60309-3p-e-4h'),
          Type.Literal('iec-60309-3p-e-6h'),
          Type.Literal('iec-60309-3p-e-9h'),
          Type.Literal('iec-60309-3p-n-e-4h'),
          Type.Literal('iec-60309-3p-n-e-6h'),
          Type.Literal('iec-60309-3p-n-e-9h'),
          Type.Literal('nema-1-15p'),
          Type.Literal('nema-5-15p'),
          Type.Literal('nema-5-20p'),
          Type.Literal('nema-5-30p'),
          Type.Literal('nema-5-50p'),
          Type.Literal('nema-6-15p'),
          Type.Literal('nema-6-20p'),
          Type.Literal('nema-6-30p'),
          Type.Literal('nema-6-50p'),
          Type.Literal('nema-10-30p'),
          Type.Literal('nema-10-50p'),
          Type.Literal('nema-14-20p'),
          Type.Literal('nema-14-30p'),
          Type.Literal('nema-14-50p'),
          Type.Literal('nema-14-60p'),
          Type.Literal('nema-15-15p'),
          Type.Literal('nema-15-20p'),
          Type.Literal('nema-15-30p'),
          Type.Literal('nema-15-50p'),
          Type.Literal('nema-15-60p'),
          Type.Literal('nema-l1-15p'),
          Type.Literal('nema-l5-15p'),
          Type.Literal('nema-l5-20p'),
          Type.Literal('nema-l5-30p'),
          Type.Literal('nema-l5-50p'),
          Type.Literal('nema-l6-15p'),
          Type.Literal('nema-l6-20p'),
          Type.Literal('nema-l6-30p'),
          Type.Literal('nema-l6-50p'),
          Type.Literal('nema-l10-30p'),
          Type.Literal('nema-l14-20p'),
          Type.Literal('nema-l14-30p'),
          Type.Literal('nema-l14-50p'),
          Type.Literal('nema-l14-60p'),
          Type.Literal('nema-l15-20p'),
          Type.Literal('nema-l15-30p'),
          Type.Literal('nema-l15-50p'),
          Type.Literal('nema-l15-60p'),
          Type.Literal('nema-l21-20p'),
          Type.Literal('nema-l21-30p'),
          Type.Literal('nema-l22-30p'),
          Type.Literal('cs6361c'),
          Type.Literal('cs6365c'),
          Type.Literal('cs8165c'),
          Type.Literal('cs8265c'),
          Type.Literal('cs8365c'),
          Type.Literal('cs8465c'),
          Type.Literal('ita-c'),
          Type.Literal('ita-e'),
          Type.Literal('ita-f'),
          Type.Literal('ita-ef'),
          Type.Literal('ita-g'),
          Type.Literal('ita-h'),
          Type.Literal('ita-i'),
          Type.Literal('ita-j'),
          Type.Literal('ita-k'),
          Type.Literal('ita-l'),
          Type.Literal('ita-m'),
          Type.Literal('ita-n'),
          Type.Literal('ita-o'),
          Type.Literal('usb-a'),
          Type.Literal('usb-b'),
          Type.Literal('usb-c'),
          Type.Literal('usb-mini-a'),
          Type.Literal('usb-mini-b'),
          Type.Literal('usb-micro-a'),
          Type.Literal('usb-micro-b'),
          Type.Literal('usb-micro-ab'),
          Type.Literal('usb-3-b'),
          Type.Literal('usb-3-micro-b'),
          Type.Literal('dc-terminal'),
          Type.Literal('saf-d-grid'),
          Type.Literal('neutrik-powercon-20'),
          Type.Literal('neutrik-powercon-32'),
          Type.Literal('neutrik-powercon-true1'),
          Type.Literal('neutrik-powercon-true1-top'),
          Type.Literal('ubiquiti-smartpower'),
          Type.Literal('hardwired'),
          Type.Literal('other'),
        ],
        { description: 'Physical port type' },
      ),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritablePowerPort' },
)

export type WritablePowerPort = Static<typeof WritablePowerPortSchema>

export const WritablePowerPortTemplateSchema = Type.Object(
  {
    allocated_draw: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 32767, description: 'Allocated power draw (watts)' }),
        Type.Null(),
      ]),
    ),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    maximum_draw: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 32767, description: 'Maximum power draw (watts)' }),
        Type.Null(),
      ]),
    ),
    module_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    type: Type.Optional(
      Type.Union([
        Type.Literal('iec-60320-c6'),
        Type.Literal('iec-60320-c8'),
        Type.Literal('iec-60320-c14'),
        Type.Literal('iec-60320-c16'),
        Type.Literal('iec-60320-c20'),
        Type.Literal('iec-60320-c22'),
        Type.Literal('iec-60309-p-n-e-4h'),
        Type.Literal('iec-60309-p-n-e-6h'),
        Type.Literal('iec-60309-p-n-e-9h'),
        Type.Literal('iec-60309-2p-e-4h'),
        Type.Literal('iec-60309-2p-e-6h'),
        Type.Literal('iec-60309-2p-e-9h'),
        Type.Literal('iec-60309-3p-e-4h'),
        Type.Literal('iec-60309-3p-e-6h'),
        Type.Literal('iec-60309-3p-e-9h'),
        Type.Literal('iec-60309-3p-n-e-4h'),
        Type.Literal('iec-60309-3p-n-e-6h'),
        Type.Literal('iec-60309-3p-n-e-9h'),
        Type.Literal('nema-1-15p'),
        Type.Literal('nema-5-15p'),
        Type.Literal('nema-5-20p'),
        Type.Literal('nema-5-30p'),
        Type.Literal('nema-5-50p'),
        Type.Literal('nema-6-15p'),
        Type.Literal('nema-6-20p'),
        Type.Literal('nema-6-30p'),
        Type.Literal('nema-6-50p'),
        Type.Literal('nema-10-30p'),
        Type.Literal('nema-10-50p'),
        Type.Literal('nema-14-20p'),
        Type.Literal('nema-14-30p'),
        Type.Literal('nema-14-50p'),
        Type.Literal('nema-14-60p'),
        Type.Literal('nema-15-15p'),
        Type.Literal('nema-15-20p'),
        Type.Literal('nema-15-30p'),
        Type.Literal('nema-15-50p'),
        Type.Literal('nema-15-60p'),
        Type.Literal('nema-l1-15p'),
        Type.Literal('nema-l5-15p'),
        Type.Literal('nema-l5-20p'),
        Type.Literal('nema-l5-30p'),
        Type.Literal('nema-l5-50p'),
        Type.Literal('nema-l6-15p'),
        Type.Literal('nema-l6-20p'),
        Type.Literal('nema-l6-30p'),
        Type.Literal('nema-l6-50p'),
        Type.Literal('nema-l10-30p'),
        Type.Literal('nema-l14-20p'),
        Type.Literal('nema-l14-30p'),
        Type.Literal('nema-l14-50p'),
        Type.Literal('nema-l14-60p'),
        Type.Literal('nema-l15-20p'),
        Type.Literal('nema-l15-30p'),
        Type.Literal('nema-l15-50p'),
        Type.Literal('nema-l15-60p'),
        Type.Literal('nema-l21-20p'),
        Type.Literal('nema-l21-30p'),
        Type.Literal('nema-l22-30p'),
        Type.Literal('cs6361c'),
        Type.Literal('cs6365c'),
        Type.Literal('cs8165c'),
        Type.Literal('cs8265c'),
        Type.Literal('cs8365c'),
        Type.Literal('cs8465c'),
        Type.Literal('ita-c'),
        Type.Literal('ita-e'),
        Type.Literal('ita-f'),
        Type.Literal('ita-ef'),
        Type.Literal('ita-g'),
        Type.Literal('ita-h'),
        Type.Literal('ita-i'),
        Type.Literal('ita-j'),
        Type.Literal('ita-k'),
        Type.Literal('ita-l'),
        Type.Literal('ita-m'),
        Type.Literal('ita-n'),
        Type.Literal('ita-o'),
        Type.Literal('usb-a'),
        Type.Literal('usb-b'),
        Type.Literal('usb-c'),
        Type.Literal('usb-mini-a'),
        Type.Literal('usb-mini-b'),
        Type.Literal('usb-micro-a'),
        Type.Literal('usb-micro-b'),
        Type.Literal('usb-micro-ab'),
        Type.Literal('usb-3-b'),
        Type.Literal('usb-3-micro-b'),
        Type.Literal('dc-terminal'),
        Type.Literal('saf-d-grid'),
        Type.Literal('neutrik-powercon-20'),
        Type.Literal('neutrik-powercon-32'),
        Type.Literal('neutrik-powercon-true1'),
        Type.Literal('neutrik-powercon-true1-top'),
        Type.Literal('ubiquiti-smartpower'),
        Type.Literal('hardwired'),
        Type.Literal('other'),
      ]),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritablePowerPortTemplate' },
)

export type WritablePowerPortTemplate = Static<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    children: Type.Optional(Type.Integer({ readOnly: true })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    family: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    is_pool: Type.Optional(
      Type.Boolean({ description: 'All IP addresses within this prefix are considered usable' }),
    ),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    mark_utilized: Type.Optional(Type.Boolean({ description: 'Treat as 100% utilized' })),
    prefix: Type.String({ description: 'IPv4 or IPv6 network with mask' }),
    role: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The primary function of this prefix' }),
        Type.Null(),
      ]),
    ),
    site: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('container'),
          Type.Literal('active'),
          Type.Literal('reserved'),
          Type.Literal('deprecated'),
        ],
        { description: 'Operational status of this prefix' },
      ),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vlan: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    vrf: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'WritablePrefix' },
)

export type WritablePrefix = Static<typeof WritablePrefixSchema>

export const WritableProviderSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ maxLength: 30 })),
    asns: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableProvider' },
)

export type WritableProvider = Static<typeof WritableProviderSchema>

export const WritableProviderNetworkSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    provider: Type.Integer(),
    service_id: Type.Optional(Type.String({ maxLength: 100 })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableProviderNetwork' },
)

export type WritableProviderNetwork = Static<typeof WritableProviderNetworkSchema>

export const WritableRackSchema = Type.Object(
  {
    asset_tag: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: 'A unique tag used to identify this rack' }),
        Type.Null(),
      ]),
    ),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    desc_units: Type.Optional(Type.Boolean({ description: 'Units are numbered top-to-bottom' })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    facility_id: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    location: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_weight: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: 'Maximum load capacity for the rack',
        }),
        Type.Null(),
      ]),
    ),
    mounting_depth: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description:
            'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    outer_depth: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'Outer dimension of rack (depth)',
        }),
        Type.Null(),
      ]),
    ),
    outer_unit: Type.Optional(Type.Union([Type.Literal('mm'), Type.Literal('in')])),
    outer_width: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'Outer dimension of rack (width)',
        }),
        Type.Null(),
      ]),
    ),
    powerfeed_count: Type.Optional(Type.Integer({ readOnly: true })),
    role: Type.Optional(
      Type.Union([Type.Integer({ description: 'Functional role' }), Type.Null()]),
    ),
    serial: Type.Optional(Type.String({ maxLength: 50 })),
    site: Type.Integer(),
    status: Type.Optional(
      Type.Union([
        Type.Literal('reserved'),
        Type.Literal('available'),
        Type.Literal('planned'),
        Type.Literal('active'),
        Type.Literal('deprecated'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    type: Type.Optional(
      Type.Union([
        Type.Literal('2-post-frame'),
        Type.Literal('4-post-frame'),
        Type.Literal('4-post-cabinet'),
        Type.Literal('wall-frame'),
        Type.Literal('wall-frame-vertical'),
        Type.Literal('wall-cabinet'),
        Type.Literal('wall-cabinet-vertical'),
      ]),
    ),
    u_height: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 100, description: 'Height in rack units' }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    weight: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    weight_unit: Type.Optional(
      Type.Union([Type.Literal('kg'), Type.Literal('g'), Type.Literal('lb'), Type.Literal('oz')]),
    ),
    width: Type.Optional(
      Type.Union([Type.Literal(10), Type.Literal(19), Type.Literal(21), Type.Literal(23)], {
        description: 'Rail-to-rail width',
      }),
    ),
  },
  { ref: 'WritableRack' },
)

export type WritableRack = Static<typeof WritableRackSchema>

export const WritableRackReservationSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.String({ minLength: 1, maxLength: 200 }),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    rack: Type.Integer(),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    units: Type.Array(Type.Integer({ minimum: 0, maximum: 32767 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    user: Type.Integer(),
  },
  { ref: 'WritableRackReservation' },
)

export type WritableRackReservation = Static<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = Type.Object(
  {
    _occupied: Type.Optional(Type.Boolean({ readOnly: true })),
    cable: Type.Optional(NestedCableSchema),
    cable_end: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Integer(),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    link_peers: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: '\nReturn the appropriate serializer for the link termination model.\n',
        readOnly: true,
      }),
    ),
    link_peers_type: Type.Optional(Type.String({ readOnly: true })),
    mark_connected: Type.Optional(
      Type.Boolean({ description: 'Treat as if a cable is connected' }),
    ),
    module: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    positions: Type.Optional(Type.Integer({ minimum: 1, maximum: 1024 })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    type: Type.Union([
      Type.Literal('8p8c'),
      Type.Literal('8p6c'),
      Type.Literal('8p4c'),
      Type.Literal('8p2c'),
      Type.Literal('6p6c'),
      Type.Literal('6p4c'),
      Type.Literal('6p2c'),
      Type.Literal('4p4c'),
      Type.Literal('4p2c'),
      Type.Literal('gg45'),
      Type.Literal('tera-4p'),
      Type.Literal('tera-2p'),
      Type.Literal('tera-1p'),
      Type.Literal('110-punch'),
      Type.Literal('bnc'),
      Type.Literal('f'),
      Type.Literal('n'),
      Type.Literal('mrj21'),
      Type.Literal('fc'),
      Type.Literal('lc'),
      Type.Literal('lc-pc'),
      Type.Literal('lc-upc'),
      Type.Literal('lc-apc'),
      Type.Literal('lsh'),
      Type.Literal('lsh-pc'),
      Type.Literal('lsh-upc'),
      Type.Literal('lsh-apc'),
      Type.Literal('mpo'),
      Type.Literal('mtrj'),
      Type.Literal('sc'),
      Type.Literal('sc-pc'),
      Type.Literal('sc-upc'),
      Type.Literal('sc-apc'),
      Type.Literal('st'),
      Type.Literal('cs'),
      Type.Literal('sn'),
      Type.Literal('sma-905'),
      Type.Literal('sma-906'),
      Type.Literal('urm-p2'),
      Type.Literal('urm-p4'),
      Type.Literal('urm-p8'),
      Type.Literal('splice'),
      Type.Literal('other'),
    ]),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableRearPort' },
)

export type WritableRearPort = Static<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    label: Type.Optional(Type.String({ maxLength: 64, description: 'Physical label' })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    module_type: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    positions: Type.Optional(Type.Integer({ minimum: 1, maximum: 1024 })),
    type: Type.Union([
      Type.Literal('8p8c'),
      Type.Literal('8p6c'),
      Type.Literal('8p4c'),
      Type.Literal('8p2c'),
      Type.Literal('6p6c'),
      Type.Literal('6p4c'),
      Type.Literal('6p2c'),
      Type.Literal('4p4c'),
      Type.Literal('4p2c'),
      Type.Literal('gg45'),
      Type.Literal('tera-4p'),
      Type.Literal('tera-2p'),
      Type.Literal('tera-1p'),
      Type.Literal('110-punch'),
      Type.Literal('bnc'),
      Type.Literal('f'),
      Type.Literal('n'),
      Type.Literal('mrj21'),
      Type.Literal('fc'),
      Type.Literal('lc'),
      Type.Literal('lc-pc'),
      Type.Literal('lc-upc'),
      Type.Literal('lc-apc'),
      Type.Literal('lsh'),
      Type.Literal('lsh-pc'),
      Type.Literal('lsh-upc'),
      Type.Literal('lsh-apc'),
      Type.Literal('mpo'),
      Type.Literal('mtrj'),
      Type.Literal('sc'),
      Type.Literal('sc-pc'),
      Type.Literal('sc-upc'),
      Type.Literal('sc-apc'),
      Type.Literal('st'),
      Type.Literal('cs'),
      Type.Literal('sn'),
      Type.Literal('sma-905'),
      Type.Literal('sma-906'),
      Type.Literal('urm-p2'),
      Type.Literal('urm-p4'),
      Type.Literal('urm-p8'),
      Type.Literal('splice'),
      Type.Literal('other'),
    ]),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableRearPortTemplate' },
)

export type WritableRearPortTemplate = Static<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    site_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableRegion' },
)

export type WritableRegion = Static<typeof WritableRegionSchema>

export const WritableRouteTargetSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 21,
      description: 'Route target value (formatted in accordance with RFC 4360)',
    }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableRouteTarget' },
)

export type WritableRouteTarget = Static<typeof WritableRouteTargetSchema>

export const WritableServiceSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    ipaddresses: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 })),
    protocol: Type.Union([Type.Literal('tcp'), Type.Literal('udp'), Type.Literal('sctp')]),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtual_machine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'WritableService' },
)

export type WritableService = Static<typeof WritableServiceSchema>

export const WritableServiceTemplateSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 })),
    protocol: Type.Union([Type.Literal('tcp'), Type.Literal('udp'), Type.Literal('sctp')]),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableServiceTemplate' },
)

export type WritableServiceTemplate = Static<typeof WritableServiceTemplateSchema>

export const WritableSiteSchema = Type.Object(
  {
    asns: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    facility: Type.Optional(
      Type.String({ maxLength: 50, description: 'Local facility ID or description' }),
    ),
    group: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    latitude: Type.Optional(
      Type.Union([Type.Number({ description: 'GPS coordinate (latitude)' }), Type.Null()]),
    ),
    longitude: Type.Optional(
      Type.Union([Type.Number({ description: 'GPS coordinate (longitude)' }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    physical_address: Type.Optional(Type.String({ maxLength: 200 })),
    prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
    rack_count: Type.Optional(Type.Integer({ readOnly: true })),
    region: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    shipping_address: Type.Optional(Type.String({ maxLength: 200 })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    status: Type.Optional(
      Type.Union([
        Type.Literal('planned'),
        Type.Literal('staging'),
        Type.Literal('active'),
        Type.Literal('decommissioning'),
        Type.Literal('retired'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    time_zone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
    vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'WritableSite' },
)

export type WritableSite = Static<typeof WritableSiteSchema>

export const WritableSiteGroupSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    site_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableSiteGroup' },
)

export type WritableSiteGroup = Static<typeof WritableSiteGroupSchema>

export const WritableTenantSchema = Type.Object(
  {
    circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
    cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device_count: Type.Optional(Type.Integer({ readOnly: true })),
    display: Type.Optional(Type.String({ readOnly: true })),
    group: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    ipaddress_count: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
    rack_count: Type.Optional(Type.Integer({ readOnly: true })),
    site_count: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
    vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
    vrf_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'WritableTenant' },
)

export type WritableTenant = Static<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant_count: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableTenantGroup' },
)

export type WritableTenantGroup = Static<typeof WritableTenantGroupSchema>

export const WritableTokenSchema = Type.Object(
  {
    allowed_ips: Type.Optional(Type.Array(IPNetworkSchema, { default: [] })),
    created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    key: Type.Optional(Type.String({ minLength: 40, maxLength: 40 })),
    last_used: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    user: Type.Integer(),
    write_enabled: Type.Optional(
      Type.Boolean({ description: 'Permit create/update/delete operations using this key' }),
    ),
  },
  { ref: 'WritableToken' },
)

export type WritableToken = Static<typeof WritableTokenSchema>

export const WritableUserSchema = Type.Object(
  {
    date_joined: Type.Optional(Type.String({ format: 'date-time' })),
    display: Type.Optional(Type.String({ readOnly: true })),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    first_name: Type.Optional(Type.String({ maxLength: 150 })),
    groups: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
        }),
        {
          uniqueItems: true,
          description:
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
        },
      ),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    is_staff: Type.Optional(
      Type.Boolean({ description: 'Designates whether the user can log into this admin site.' }),
    ),
    last_name: Type.Optional(Type.String({ maxLength: 150 })),
    password: Type.String({ minLength: 1, maxLength: 128 }),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      minLength: 1,
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
  },
  { ref: 'WritableUser' },
)

export type WritableUser = Static<typeof WritableUserSchema>

export const WritableVLANSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    group: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    l2vpn_termination: Type.Optional(Type.String({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
    role: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    site: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('reserved'), Type.Literal('deprecated')]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vid: Type.Integer({ minimum: 1, maximum: 4094 }),
  },
  { ref: 'WritableVLAN' },
)

export type WritableVLAN = Static<typeof WritableVLANSchema>

export const WritableVMInterfaceSchema = Type.Object(
  {
    bridge: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    count_fhrp_groups: Type.Optional(Type.Integer({ readOnly: true })),
    count_ipaddresses: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    enabled: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    l2vpn_termination: Type.Optional(Type.String({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    mac_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mode: Type.Optional(
      Type.Union([Type.Literal('access'), Type.Literal('tagged'), Type.Literal('tagged-all')]),
    ),
    mtu: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65536 }), Type.Null()])),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tagged_vlans: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    untagged_vlan: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    virtual_machine: Type.Integer(),
    vrf: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'WritableVMInterface' },
)

export type WritableVMInterface = Static<typeof WritableVMInterfaceSchema>

export const WritableVRFSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    enforce_unique: Type.Optional(
      Type.Boolean({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' }),
    ),
    export_targets: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    import_targets: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    ipaddress_count: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
    rd: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 21,
          description: 'Unique route distinguisher (as defined in RFC 4364)',
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableVRF' },
)

export type WritableVRF = Static<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    domain: Type.Optional(Type.String({ maxLength: 30 })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    master: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    member_count: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableVirtualChassis' },
)

export type WritableVirtualChassis = Static<typeof WritableVirtualChassisSchema>

export const WritableVirtualDeviceContextSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    identifier: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'Numeric identifier unique to the parent device',
        }),
        Type.Null(),
      ]),
    ),
    interface_count: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    primary_ip: Type.Optional(Type.String({ readOnly: true })),
    primary_ip4: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    primary_ip6: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    status: Type.Union([Type.Literal('active'), Type.Literal('planned'), Type.Literal('offline')]),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableVirtualDeviceContext' },
)

export type WritableVirtualDeviceContext = Static<typeof WritableVirtualDeviceContextSchema>

export const WritableVirtualMachineWithConfigContextSchema = Type.Object(
  {
    cluster: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    comments: Type.Optional(Type.String()),
    config_context: Type.Optional(Type.Object({}, { readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    device: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    disk: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    local_context_data: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    memory: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    platform: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    primary_ip: Type.Optional(Type.String({ readOnly: true })),
    primary_ip4: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    primary_ip6: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    role: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    site: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    status: Type.Optional(
      Type.Union([
        Type.Literal('offline'),
        Type.Literal('active'),
        Type.Literal('planned'),
        Type.Literal('staged'),
        Type.Literal('failed'),
        Type.Literal('decommissioning'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vcpus: Type.Optional(Type.Union([Type.Number({ minimum: 0.01 }), Type.Null()])),
  },
  { ref: 'WritableVirtualMachineWithConfigContext' },
)

export type WritableVirtualMachineWithConfigContext = Static<
  typeof WritableVirtualMachineWithConfigContextSchema
>

export const WritableWirelessLANSchema = Type.Object(
  {
    auth_cipher: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('tkip'), Type.Literal('aes')]),
    ),
    auth_psk: Type.Optional(Type.String({ maxLength: 64 })),
    auth_type: Type.Optional(
      Type.Union([
        Type.Literal('open'),
        Type.Literal('wep'),
        Type.Literal('wpa-personal'),
        Type.Literal('wpa-enterprise'),
      ]),
    ),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    group: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    ssid: Type.String({ minLength: 1, maxLength: 32 }),
    status: Type.Optional(
      Type.Union([
        Type.Literal('active'),
        Type.Literal('reserved'),
        Type.Literal('disabled'),
        Type.Literal('deprecated'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vlan: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'WritableWirelessLAN' },
)

export type WritableWirelessLAN = Static<typeof WritableWirelessLANSchema>

export const WritableWirelessLANGroupSchema = Type.Object(
  {
    _depth: Type.Optional(Type.Integer({ readOnly: true })),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    name: Type.String({ minLength: 1, maxLength: 100 }),
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    wirelesslan_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'WritableWirelessLANGroup' },
)

export type WritableWirelessLANGroup = Static<typeof WritableWirelessLANGroupSchema>

export const WritableWirelessLinkSchema = Type.Object(
  {
    auth_cipher: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('tkip'), Type.Literal('aes')]),
    ),
    auth_psk: Type.Optional(Type.String({ maxLength: 64 })),
    auth_type: Type.Optional(
      Type.Union([
        Type.Literal('open'),
        Type.Literal('wep'),
        Type.Literal('wpa-personal'),
        Type.Literal('wpa-enterprise'),
      ]),
    ),
    comments: Type.Optional(Type.String()),
    created: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Object({}, { default: {} })),
    description: Type.Optional(Type.String({ maxLength: 200 })),
    display: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    interface_a: Type.Integer(),
    interface_b: Type.Integer(),
    last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    ssid: Type.Optional(Type.String({ maxLength: 32 })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('connected'),
        Type.Literal('planned'),
        Type.Literal('decommissioning'),
      ]),
    ),
    tags: Type.Optional(Type.Array(NestedTagSchema)),
    tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'WritableWirelessLink' },
)

export type WritableWirelessLink = Static<typeof WritableWirelessLinkSchema>

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const CableTerminationRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CableTerminationSchema)) } },
  required: true,
}
export const CircuitTypeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CircuitTypeSchema)) } },
  required: true,
}
export const ClusterGroupRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClusterGroupSchema)) } },
  required: true,
}
export const ClusterTypeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClusterTypeSchema)) } },
  required: true,
}
export const ContactRoleRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactRoleSchema)) } },
  required: true,
}
export const CustomLinkRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CustomLinkSchema)) } },
  required: true,
}
export const DeviceRoleRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeviceRoleSchema)) } },
  required: true,
}
export const ExportTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExportTemplateSchema)) } },
  required: true,
}
export const FHRPGroupRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupSchema)) } },
  required: true,
}
export const GroupRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
  required: true,
}
export const ImageAttachmentRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ImageAttachmentSchema)) } },
  required: true,
}
export const InventoryItemRoleRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemRoleSchema)) },
  },
  required: true,
}
export const ManufacturerRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ManufacturerSchema)) } },
  required: true,
}
export const RIRRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RIRSchema)) } },
  required: true,
}
export const RackRoleRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackRoleSchema)) } },
  required: true,
}
export const RoleRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
  required: true,
}
export const SavedFilterRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SavedFilterSchema)) } },
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
  required: true,
}
export const VLANGroupRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(VLANGroupSchema)) } },
  required: true,
}
export const WebhookRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
  required: true,
}
export const WritableASNRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableASNSchema)) } },
  required: true,
}
export const WritableAggregateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableAggregateSchema)) },
  },
  required: true,
}
export const WritableAvailableIPRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableAvailableIPSchema)) },
  },
  required: true,
}
export const WritableCableRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableCableSchema)) } },
  required: true,
}
export const WritableCircuitRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableCircuitSchema)) } },
  required: true,
}
export const WritableCircuitTerminationRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableCircuitTerminationSchema)) },
  },
  required: true,
}
export const WritableClusterRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableClusterSchema)) } },
  required: true,
}
export const WritableConfigContextRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableConfigContextSchema)) },
  },
  required: true,
}
export const WritableConsolePortRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableConsolePortSchema)) },
  },
  required: true,
}
export const WritableConsolePortTemplateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableConsolePortTemplateSchema)) },
  },
  required: true,
}
export const WritableConsoleServerPortRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableConsoleServerPortSchema)) },
  },
  required: true,
}
export const WritableConsoleServerPortTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
    },
  },
  required: true,
}
export const WritableContactRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableContactSchema)) } },
  required: true,
}
export const WritableContactAssignmentRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableContactAssignmentSchema)) },
  },
  required: true,
}
export const WritableContactGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableContactGroupSchema)) },
  },
  required: true,
}
export const WritableCustomFieldRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableCustomFieldSchema)) },
  },
  required: true,
}
export const WritableDeviceBayRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableDeviceBaySchema)) },
  },
  required: true,
}
export const WritableDeviceBayTemplateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableDeviceBayTemplateSchema)) },
  },
  required: true,
}
export const WritableDeviceTypeRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableDeviceTypeSchema)) },
  },
  required: true,
}
export const WritableDeviceWithConfigContextRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    },
  },
  required: true,
}
export const WritableFHRPGroupAssignmentRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableFHRPGroupAssignmentSchema)) },
  },
  required: true,
}
export const WritableFrontPortRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableFrontPortSchema)) },
  },
  required: true,
}
export const WritableFrontPortTemplateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableFrontPortTemplateSchema)) },
  },
  required: true,
}
export const WritableIPAddressRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableIPAddressSchema)) },
  },
  required: true,
}
export const WritableIPRangeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableIPRangeSchema)) } },
  required: true,
}
export const WritableInterfaceRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableInterfaceSchema)) },
  },
  required: true,
}
export const WritableInterfaceTemplateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableInterfaceTemplateSchema)) },
  },
  required: true,
}
export const WritableInventoryItemRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableInventoryItemSchema)) },
  },
  required: true,
}
export const WritableInventoryItemTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
    },
  },
  required: true,
}
export const WritableJournalEntryRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableJournalEntrySchema)) },
  },
  required: true,
}
export const WritableL2VPNRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableL2VPNSchema)) } },
  required: true,
}
export const WritableL2VPNTerminationRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableL2VPNTerminationSchema)) },
  },
  required: true,
}
export const WritableLocationRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableLocationSchema)) } },
  required: true,
}
export const WritableModuleRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableModuleSchema)) } },
  required: true,
}
export const WritableModuleBayRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableModuleBaySchema)) },
  },
  required: true,
}
export const WritableModuleBayTemplateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableModuleBayTemplateSchema)) },
  },
  required: true,
}
export const WritableModuleTypeRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableModuleTypeSchema)) },
  },
  required: true,
}
export const WritableObjectPermissionRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableObjectPermissionSchema)) },
  },
  required: true,
}
export const WritablePlatformRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritablePlatformSchema)) } },
  required: true,
}
export const WritablePowerFeedRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritablePowerFeedSchema)) },
  },
  required: true,
}
export const WritablePowerOutletRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritablePowerOutletSchema)) },
  },
  required: true,
}
export const WritablePowerOutletTemplateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritablePowerOutletTemplateSchema)) },
  },
  required: true,
}
export const WritablePowerPanelRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritablePowerPanelSchema)) },
  },
  required: true,
}
export const WritablePowerPortRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritablePowerPortSchema)) },
  },
  required: true,
}
export const WritablePowerPortTemplateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritablePowerPortTemplateSchema)) },
  },
  required: true,
}
export const WritablePrefixRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritablePrefixSchema)) } },
  required: true,
}
export const WritableProviderRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableProviderSchema)) } },
  required: true,
}
export const WritableProviderNetworkRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableProviderNetworkSchema)) },
  },
  required: true,
}
export const WritableRackRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableRackSchema)) } },
  required: true,
}
export const WritableRackReservationRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableRackReservationSchema)) },
  },
  required: true,
}
export const WritableRearPortRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableRearPortSchema)) } },
  required: true,
}
export const WritableRearPortTemplateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableRearPortTemplateSchema)) },
  },
  required: true,
}
export const WritableRegionRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableRegionSchema)) } },
  required: true,
}
export const WritableRouteTargetRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableRouteTargetSchema)) },
  },
  required: true,
}
export const WritableServiceRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableServiceSchema)) } },
  required: true,
}
export const WritableServiceTemplateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableServiceTemplateSchema)) },
  },
  required: true,
}
export const WritableSiteRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableSiteSchema)) } },
  required: true,
}
export const WritableSiteGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableSiteGroupSchema)) },
  },
  required: true,
}
export const WritableTenantRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableTenantSchema)) } },
  required: true,
}
export const WritableTenantGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableTenantGroupSchema)) },
  },
  required: true,
}
export const WritableTokenRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableTokenSchema)) } },
  required: true,
}
export const WritableUserRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableUserSchema)) } },
  required: true,
}
export const WritableVLANRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableVLANSchema)) } },
  required: true,
}
export const WritableVMInterfaceRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableVMInterfaceSchema)) },
  },
  required: true,
}
export const WritableVRFRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WritableVRFSchema)) } },
  required: true,
}
export const WritableVirtualChassisRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableVirtualChassisSchema)) },
  },
  required: true,
}
export const WritableVirtualDeviceContextRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
    },
  },
  required: true,
}
export const WritableVirtualMachineWithConfigContextRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WritableVirtualMachineWithConfigContextSchema)),
    },
  },
  required: true,
}
export const WritableWirelessLANRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableWirelessLANSchema)) },
  },
  required: true,
}
export const WritableWirelessLANGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableWirelessLANGroupSchema)) },
  },
  required: true,
}
export const WritableWirelessLinkRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WritableWirelessLinkSchema)) },
  },
  required: true,
}
