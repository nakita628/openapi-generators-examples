import { t } from 'elysia'

export const NestedTagSchema = t.Object({
  color: t.Optional(
    t.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6, title: 'Color' }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'Id', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedTenantSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const ASNSchema = t.Object({
  asn: t.Integer({
    minimum: 1,
    maximum: 4294967295,
    title: 'ASN',
    description: '32-bit autonomous system number',
  }),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  provider_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Provider count', readOnly: true }),
  ),
  rir: t.Integer({ maximum: 9007199254740991, title: 'RIR' }),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedRIRSchema = t.Object({
  aggregate_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Aggregate count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const AggregateSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  date_added: t.Optional(t.Union([t.Date({ title: 'Date added' }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  family: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['IPv4', 'IPv6'], { default: undefined }),
        value: t.UnionEnum([4, 6], { default: undefined }),
      },
      { title: 'Family', readOnly: true },
    ),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  prefix: t.String({ title: 'Prefix' }),
  rir: NestedRIRSchema,
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedVRFSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    prefix_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
    ),
    rd: t.Optional(
      t.Union([
        t.String({
          maxLength: 21,
          title: 'Route distinguisher',
          description: 'Unique route distinguisher (as defined in RFC 4364)',
        }),
        t.Null(),
      ]),
    ),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const AvailableIPSchema = t.Object({
  address: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Address', readOnly: true })),
  family: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Family', readOnly: true }),
  ),
  vrf: t.Optional(NestedVRFSchema),
})

export const AvailablePrefixSchema = t.Object({
  family: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Family', readOnly: true }),
  ),
  prefix: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Prefix', readOnly: true })),
  vrf: t.Optional(NestedVRFSchema),
})

export const NestedVLANGroupSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
})

export const AvailableVLANSchema = t.Object({
  group: t.Optional(NestedVLANGroupSchema),
  vid: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'Vid', readOnly: true })),
})

export const GenericObjectSchema = t.Object({
  object: t.ReadonlyOptional(t.Object({}, { title: 'Object', readOnly: true })),
  object_id: t.Integer({ maximum: 9007199254740991, title: 'Object id' }),
  object_type: t.String({ title: 'Object type' }),
})

export const CableSchema = t.Object({
  a_terminations: t.Optional(t.Array(GenericObjectSchema)),
  b_terminations: t.Optional(t.Array(GenericObjectSchema)),
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 100, title: 'Label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  length: t.Optional(t.Union([t.Number({ format: 'decimal', title: 'Length' }), t.Null()])),
  length_unit: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Kilometers', 'Meters', 'Centimeters', 'Miles', 'Feet', 'Inches'], {
          default: undefined,
        }),
        value: t.UnionEnum(['km', 'm', 'cm', 'mi', 'ft', 'in'], { default: undefined }),
      },
      { title: 'Length unit' },
    ),
  ),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Connected', 'Planned', 'Decommissioning'], { default: undefined }),
        value: t.UnionEnum(['connected', 'planned', 'decommissioning'], { default: undefined }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const CableTerminationSchema = t.Object({
  cable: t.Integer({ maximum: 9007199254740991, title: 'Cable' }),
  cable_end: t.UnionEnum(['A', 'B'], { title: 'End', default: undefined }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  termination: t.ReadonlyOptional(t.Object({}, { title: 'Termination', readOnly: true })),
  termination_id: t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Termination id' }),
  termination_type: t.String({ title: 'Termination type' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedProviderSchema = t.Object({
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedProviderNetworkSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedSiteSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const CircuitCircuitTerminationSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  port_speed: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Port speed (Kbps)' }), t.Null()]),
  ),
  provider_network: NestedProviderNetworkSchema,
  site: NestedSiteSchema,
  upstream_speed: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        title: 'Upstream speed (Kbps)',
        description: 'Upstream speed, if different from port speed',
      }),
      t.Null(),
    ]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  xconnect_id: t.Optional(t.String({ maxLength: 50, title: 'Cross-connect ID' })),
})

export const NestedCircuitTypeSchema = t.Object({
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const CircuitSchema = t.Object({
  cid: t.String({ minLength: 1, maxLength: 100, title: 'Circuit ID' }),
  comments: t.Optional(t.String({ title: 'Comments' })),
  commit_rate: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 2147483647, title: 'Commit rate (Kbps)' }),
      t.Null(),
    ]),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  install_date: t.Optional(t.Union([t.Date({ title: 'Installed' }), t.Null()])),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  provider: NestedProviderSchema,
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          ['Planned', 'Provisioning', 'Active', 'Offline', 'Deprovisioning', 'Decommissioned'],
          { default: undefined },
        ),
        value: t.UnionEnum(
          ['planned', 'provisioning', 'active', 'offline', 'deprovisioning', 'decommissioned'],
          { default: undefined },
        ),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  termination_a: t.Optional(CircuitCircuitTerminationSchema),
  termination_date: t.Optional(t.Union([t.Date({ title: 'Terminates' }), t.Null()])),
  termination_z: t.Optional(CircuitCircuitTerminationSchema),
  type: NestedCircuitTypeSchema,
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedCableSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 100, title: 'Label' })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedCircuitSchema = t.Object({
  cid: t.String({ minLength: 1, maxLength: 100, title: 'Circuit ID' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const CircuitTerminationSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  circuit: NestedCircuitSchema,
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  port_speed: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Port speed (Kbps)' }), t.Null()]),
  ),
  pp_info: t.Optional(t.String({ maxLength: 100, title: 'Patch panel/port(s)' })),
  provider_network: t.Optional(NestedProviderNetworkSchema),
  site: t.Optional(NestedSiteSchema),
  tags: t.Optional(t.Array(NestedTagSchema)),
  term_side: t.UnionEnum(['A', 'Z'], { title: 'Termination', default: undefined }),
  upstream_speed: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        title: 'Upstream speed (Kbps)',
        description: 'Upstream speed, if different from port speed',
      }),
      t.Null(),
    ]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  xconnect_id: t.Optional(t.String({ maxLength: 50, title: 'Cross-connect ID' })),
})

export const CircuitTypeSchema = t.Object({
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedClusterGroupSchema = t.Object({
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedClusterTypeSchema = t.Object({
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ClusterSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group: t.Optional(NestedClusterGroupSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  site: t.Optional(NestedSiteSchema),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Planned', 'Staging', 'Active', 'Decommissioning', 'Offline'], {
          default: undefined,
        }),
        value: t.UnionEnum(['planned', 'staging', 'active', 'decommissioning', 'offline'], {
          default: undefined,
        }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  type: NestedClusterTypeSchema,
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
})

export const ClusterGroupSchema = t.Object({
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ClusterTypeSchema = t.Object({
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ModuleNestedModuleBaySchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ComponentNestedModuleSchema = t.Union([
  t.Object({
    device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    module_bay: t.Optional(ModuleNestedModuleBaySchema),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedClusterSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    virtualmachine_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
    ),
  }),
  t.Null(),
])

export const NestedManufacturerSchema = t.Object({
  devicetype_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Devicetype count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedDeviceTypeSchema = t.Object({
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  manufacturer: t.Optional(NestedManufacturerSchema),
  model: t.String({ minLength: 1, maxLength: 100, title: 'Model' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedLocationSchema = t.Union([
  t.Object({
    _depth: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
    ),
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    rack_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
    ),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedPlatformSchema = t.Union([
  t.Object({
    device_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
    ),
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    virtualmachine_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
    ),
  }),
  t.Null(),
])

export const NestedRegionSchema = t.Union([
  t.Object({
    _depth: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
    ),
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    site_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
    ),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedDeviceRoleSchema = t.Object({
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
})

export const NestedSiteGroupSchema = t.Union([
  t.Object({
    _depth: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
    ),
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    site_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
    ),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedTenantGroupSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tenant_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Tenant count', readOnly: true }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ConfigContextSchema = t.Object({
  cluster_groups: t.Optional(t.Array(NestedClusterGroupSchema, { uniqueItems: true })),
  cluster_types: t.Optional(t.Array(NestedClusterTypeSchema, { uniqueItems: true })),
  clusters: t.Optional(t.Array(NestedClusterSchema, { uniqueItems: true })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  data: t.Object({}, { title: 'Data' }),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_types: t.Optional(t.Array(NestedDeviceTypeSchema, { uniqueItems: true })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_active: t.Optional(t.Boolean({ title: 'Is active' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  locations: t.Optional(t.Array(NestedLocationSchema, { uniqueItems: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  platforms: t.Optional(t.Array(NestedPlatformSchema, { uniqueItems: true })),
  regions: t.Optional(t.Array(NestedRegionSchema, { uniqueItems: true })),
  roles: t.Optional(t.Array(NestedDeviceRoleSchema, { uniqueItems: true })),
  site_groups: t.Optional(t.Array(NestedSiteGroupSchema, { uniqueItems: true })),
  sites: t.Optional(t.Array(NestedSiteSchema, { uniqueItems: true })),
  tags: t.Optional(t.Array(t.String({ pattern: '^[-\\w]+$' }), { uniqueItems: true })),
  tenant_groups: t.Optional(t.Array(NestedTenantGroupSchema, { uniqueItems: true })),
  tenants: t.Optional(t.Array(NestedTenantSchema, { uniqueItems: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  weight: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Weight' })),
})

export const NestedDeviceSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.Optional(t.Union([t.String({ maxLength: 64, title: 'Name' }), t.Null()])),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ConsolePortSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  module: t.Optional(ComponentNestedModuleSchema),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  speed: t.Optional(
    t.Union([
      t.Object(
        {
          label: t.UnionEnum(
            [
              '1200 bps',
              '2400 bps',
              '4800 bps',
              '9600 bps',
              '19.2 kbps',
              '38.4 kbps',
              '57.6 kbps',
              '115.2 kbps',
            ],
            { default: undefined },
          ),
          value: t.UnionEnum([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], {
            default: undefined,
          }),
        },
        { title: 'Speed' },
      ),
      t.Null(),
    ]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedModuleTypeSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    manufacturer: t.Optional(NestedManufacturerSchema),
    model: t.String({ minLength: 1, maxLength: 100, title: 'Model' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const ConsolePortTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(NestedDeviceTypeSchema),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_type: t.Optional(NestedModuleTypeSchema),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ConsoleServerPortSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  module: t.Optional(ComponentNestedModuleSchema),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  speed: t.Optional(
    t.Union([
      t.Object(
        {
          label: t.UnionEnum(
            [
              '1200 bps',
              '2400 bps',
              '4800 bps',
              '9600 bps',
              '19.2 kbps',
              '38.4 kbps',
              '57.6 kbps',
              '115.2 kbps',
            ],
            { default: undefined },
          ),
          value: t.UnionEnum([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], {
            default: undefined,
          }),
        },
        { title: 'Speed' },
      ),
      t.Null(),
    ]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ConsoleServerPortTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(NestedDeviceTypeSchema),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_type: t.Optional(NestedModuleTypeSchema),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedContactGroupSchema = t.Union([
  t.Object({
    _depth: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
    ),
    contact_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Contact count', readOnly: true }),
    ),
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const ContactSchema = t.Object({
  address: t.Optional(t.String({ maxLength: 200, title: 'Address' })),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email' })),
  group: t.Optional(NestedContactGroupSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link: t.Optional(t.String({ format: 'uri', maxLength: 200, title: 'Link' })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  phone: t.Optional(t.String({ maxLength: 50, title: 'Phone' })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  title: t.Optional(t.String({ maxLength: 100, title: 'Title' })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedContactSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedContactRoleSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const ContactAssignmentSchema = t.Object({
  contact: NestedContactSchema,
  content_type: t.String({ title: 'Content type' }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  object: t.ReadonlyOptional(t.Object({}, { title: 'Object', readOnly: true })),
  object_id: t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Object id' }),
  priority: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Primary', 'Secondary', 'Tertiary', 'Inactive'], {
          default: undefined,
        }),
        value: t.UnionEnum(['primary', 'secondary', 'tertiary', 'inactive'], {
          default: undefined,
        }),
      },
      { title: 'Priority' },
    ),
  ),
  role: t.Optional(NestedContactRoleSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ContactGroupSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  contact_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Contact count', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(NestedContactGroupSchema),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ContactRoleSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ContentTypeSchema = t.Object({
  app_label: t.String({ minLength: 1, maxLength: 100, title: 'App label' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  model: t.String({ minLength: 1, maxLength: 100, title: 'Python model class name' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const CustomFieldSchema = t.Object({
  choices: t.Optional(
    t.Union([
      t.Array(t.String({ minLength: 1, maxLength: 100, title: 'Choices' }), {
        description: 'Comma-separated list of available choices (for selection fields)',
      }),
      t.Null(),
    ]),
  ),
  content_types: t.Array(t.String(), { uniqueItems: true }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  data_type: t.ReadonlyOptional(t.String({ title: 'Data type', readOnly: true })),
  default: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          title: 'Default',
          description:
            'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
        },
      ),
      t.Null(),
    ]),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  filter_logic: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Disabled', 'Loose', 'Exact'], { default: undefined }),
        value: t.UnionEnum(['disabled', 'loose', 'exact'], { default: undefined }),
      },
      { title: 'Filter logic' },
    ),
  ),
  group_name: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Group name',
      description: 'Custom fields within the same group will be displayed together',
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Label',
      description:
        "Name of the field as displayed to users (if not provided, the field's name will be used)",
    }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({
    pattern: '^[a-z0-9_]+$',
    minLength: 1,
    maxLength: 50,
    title: 'Name',
    description: 'Internal field name',
  }),
  object_type: t.Optional(t.String({ title: 'Object type' })),
  required: t.Optional(
    t.Boolean({
      title: 'Required',
      description:
        'If true, this field is required when creating new objects or editing an existing object.',
    }),
  ),
  search_weight: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 32767,
      title: 'Search weight',
      description:
        'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
    }),
  ),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
  ui_visibility: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Read/Write', 'Read-only', 'Hidden'], { default: undefined }),
        value: t.UnionEnum(['read-write', 'read-only', 'hidden'], { default: undefined }),
      },
      { title: 'Ui visibility' },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  validation_maximum: t.Optional(
    t.Union([
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Maximum value',
        description: 'Maximum allowed value (for numeric fields)',
      }),
      t.Null(),
    ]),
  ),
  validation_minimum: t.Optional(
    t.Union([
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Minimum value',
        description: 'Minimum allowed value (for numeric fields)',
      }),
      t.Null(),
    ]),
  ),
  validation_regex: t.Optional(
    t.String({
      maxLength: 500,
      title: 'Validation regex',
      description:
        'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
    }),
  ),
  weight: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 32767,
      title: 'Display weight',
      description: 'Fields with higher weights appear lower in a form.',
    }),
  ),
})

export const CustomLinkSchema = t.Object({
  button_class: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        title: 'Button class',
        description: 'The class of the first link in a group will be used for the dropdown button',
        default: undefined,
      },
    ),
  ),
  content_types: t.Array(t.String(), { uniqueItems: true }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  group_name: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Group name',
      description: 'Links with the same group will appear as a dropdown menu',
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_text: t.String({
    minLength: 1,
    title: 'Link text',
    description: 'Jinja2 template code for link text',
  }),
  link_url: t.String({
    minLength: 1,
    title: 'Link URL',
    description: 'Jinja2 template code for link URL',
  }),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  new_window: t.Optional(
    t.Boolean({ title: 'New window', description: 'Force link to open in a new window' }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  weight: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Weight' })),
})

export const NestedIPAddressSchema = t.Object({
  address: t.String({ title: 'Address', description: 'IPv4 or IPv6 address (with mask)' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  family: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Family', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedRackSchema = t.Union([
  t.Object({
    device_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
    ),
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedVirtualChassisSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    master: NestedDeviceSchema,
    member_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Member count', readOnly: true }),
    ),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const DeviceSchema = t.Object({
  airflow: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
            'Front to rear',
            'Rear to front',
            'Left to right',
            'Right to left',
            'Side to rear',
            'Passive',
            'Mixed',
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ],
          { default: undefined },
        ),
      },
      { title: 'Airflow' },
    ),
  ),
  asset_tag: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        title: 'Asset tag',
        description: 'A unique tag used to identify this device',
      }),
      t.Null(),
    ]),
  ),
  cluster: t.Optional(NestedClusterSchema),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  face: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Front', 'Rear'], { default: undefined }),
        value: t.UnionEnum(['front', 'rear'], { default: undefined }),
      },
      { title: 'Face' },
    ),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  local_context_data: t.Optional(
    t.Union([t.Object({}, { title: 'Local context data' }), t.Null()]),
  ),
  location: t.Optional(NestedLocationSchema),
  name: t.Optional(t.Union([t.String({ maxLength: 64, title: 'Name' }), t.Null()])),
  parent_device: t.Optional(NestedDeviceSchema),
  platform: t.Optional(NestedPlatformSchema),
  position: t.Optional(
    t.Union([t.Number({ format: 'decimal', minimum: 0.5, title: 'Position (U)' }), t.Null()]),
  ),
  primary_ip: t.Optional(NestedIPAddressSchema),
  primary_ip4: t.Optional(NestedIPAddressSchema),
  primary_ip6: t.Optional(NestedIPAddressSchema),
  rack: t.Optional(NestedRackSchema),
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  site: NestedSiteSchema,
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          ['Offline', 'Active', 'Planned', 'Staged', 'Failed', 'Inventory', 'Decommissioning'],
          { default: undefined },
        ),
        value: t.UnionEnum(
          ['offline', 'active', 'planned', 'staged', 'failed', 'inventory', 'decommissioning'],
          { default: undefined },
        ),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vc_position: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 255, title: 'Vc position' }), t.Null()]),
  ),
  vc_priority: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 255, title: 'Vc priority' }), t.Null()]),
  ),
  virtual_chassis: t.Optional(NestedVirtualChassisSchema),
})

export const DeviceBaySchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  installed_device: t.Optional(NestedDeviceSchema),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const DeviceBayTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: NestedDeviceTypeSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const DeviceNAPALMSchema = t.Object({ method: t.Object({}, { title: 'Method' }) })

export const DeviceRoleSchema = t.Object({
  color: t.Optional(
    t.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6, title: 'Color' }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
  vm_role: t.Optional(
    t.Boolean({ title: 'VM Role', description: 'Virtual machines may be assigned to this role' }),
  ),
})

export const DeviceTypeSchema = t.Object({
  airflow: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
            'Front to rear',
            'Rear to front',
            'Left to right',
            'Right to left',
            'Side to rear',
            'Passive',
            'Mixed',
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ],
          { default: undefined },
        ),
      },
      { title: 'Airflow' },
    ),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  front_image: t.ReadonlyOptional(
    t.String({ format: 'uri', title: 'Front image', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_full_depth: t.Optional(
    t.Boolean({
      title: 'Is full depth',
      description: 'Device consumes both front and rear rack faces',
    }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  manufacturer: NestedManufacturerSchema,
  model: t.String({ minLength: 1, maxLength: 100, title: 'Model' }),
  part_number: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Part number',
      description: 'Discrete part number (optional)',
    }),
  ),
  rear_image: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Rear image', readOnly: true })),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  subdevice_role: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Parent', 'Child'], { default: undefined }),
        value: t.UnionEnum(['parent', 'child'], { default: undefined }),
      },
      { title: 'Subdevice role' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  u_height: t.Optional(
    t.Number({ format: 'decimal', minimum: 0, title: 'Position (U)', default: 1 }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  weight: t.Optional(t.Union([t.Number({ format: 'decimal', title: 'Weight' }), t.Null()])),
  weight_unit: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Kilograms', 'Grams', 'Pounds', 'Ounces'], { default: undefined }),
        value: t.UnionEnum(['kg', 'g', 'lb', 'oz'], { default: undefined }),
      },
      { title: 'Weight unit' },
    ),
  ),
})

export const DeviceWithConfigContextSchema = t.Object({
  airflow: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
            'Front to rear',
            'Rear to front',
            'Left to right',
            'Right to left',
            'Side to rear',
            'Passive',
            'Mixed',
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ],
          { default: undefined },
        ),
      },
      { title: 'Airflow' },
    ),
  ),
  asset_tag: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        title: 'Asset tag',
        description: 'A unique tag used to identify this device',
      }),
      t.Null(),
    ]),
  ),
  cluster: t.Optional(NestedClusterSchema),
  comments: t.Optional(t.String({ title: 'Comments' })),
  config_context: t.ReadonlyOptional(t.Object({}, { title: 'Config context', readOnly: true })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  face: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Front', 'Rear'], { default: undefined }),
        value: t.UnionEnum(['front', 'rear'], { default: undefined }),
      },
      { title: 'Face' },
    ),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  local_context_data: t.Optional(
    t.Union([t.Object({}, { title: 'Local context data' }), t.Null()]),
  ),
  location: t.Optional(NestedLocationSchema),
  name: t.Optional(t.Union([t.String({ maxLength: 64, title: 'Name' }), t.Null()])),
  parent_device: t.Optional(NestedDeviceSchema),
  platform: t.Optional(NestedPlatformSchema),
  position: t.Optional(
    t.Union([t.Number({ format: 'decimal', minimum: 0.5, title: 'Position (U)' }), t.Null()]),
  ),
  primary_ip: t.Optional(NestedIPAddressSchema),
  primary_ip4: t.Optional(NestedIPAddressSchema),
  primary_ip6: t.Optional(NestedIPAddressSchema),
  rack: t.Optional(NestedRackSchema),
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  site: NestedSiteSchema,
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          ['Offline', 'Active', 'Planned', 'Staged', 'Failed', 'Inventory', 'Decommissioning'],
          { default: undefined },
        ),
        value: t.UnionEnum(
          ['offline', 'active', 'planned', 'staged', 'failed', 'inventory', 'decommissioning'],
          { default: undefined },
        ),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vc_position: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 255, title: 'Vc position' }), t.Null()]),
  ),
  vc_priority: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 255, title: 'Vc priority' }), t.Null()]),
  ),
  virtual_chassis: t.Optional(NestedVirtualChassisSchema),
})

export const ExportTemplateSchema = t.Object({
  as_attachment: t.Optional(
    t.Boolean({ title: 'As attachment', description: 'Download file as attachment' }),
  ),
  content_types: t.Array(t.String(), { uniqueItems: true }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  file_extension: t.Optional(
    t.String({
      maxLength: 15,
      title: 'File extension',
      description: 'Extension to append to the rendered filename',
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  mime_type: t.Optional(
    t.String({
      maxLength: 50,
      title: 'MIME type',
      description: 'Defaults to <code>text/plain</code>',
    }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  template_code: t.String({
    minLength: 1,
    title: 'Template code',
    description:
      'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
  }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const FHRPGroupSchema = t.Object({
  auth_key: t.Optional(t.String({ maxLength: 255, title: 'Authentication key' })),
  auth_type: t.Optional(
    t.UnionEnum(['plaintext', 'md5'], { title: 'Authentication type', default: undefined }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group_id: t.Integer({ minimum: 0, maximum: 32767, title: 'Group ID' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ip_addresses: t.ReadonlyOptional(t.Array(NestedIPAddressSchema, { readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.Optional(t.String({ maxLength: 100, title: 'Name' })),
  protocol: t.UnionEnum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other'], {
    title: 'Protocol',
    default: undefined,
  }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedFHRPGroupSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group_id: t.Integer({ minimum: 0, maximum: 32767, title: 'Group ID' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  protocol: t.UnionEnum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other'], {
    title: 'Protocol',
    default: undefined,
  }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const FHRPGroupAssignmentSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group: NestedFHRPGroupSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  interface: t.ReadonlyOptional(t.Object({}, { title: 'Interface', readOnly: true })),
  interface_id: t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Interface id' }),
  interface_type: t.String({ title: 'Interface type' }),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  priority: t.Integer({ minimum: 0, maximum: 255, title: 'Priority' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const FrontPortRearPortSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const FrontPortSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  module: t.Optional(ComponentNestedModuleSchema),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  rear_port: FrontPortRearPortSchema,
  rear_port_position: t.Optional(
    t.Integer({ minimum: 1, maximum: 1024, title: 'Rear port position' }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedRearPortTemplateSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const FrontPortTemplateSchema = t.Object({
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(NestedDeviceTypeSchema),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_type: t.Optional(NestedModuleTypeSchema),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  rear_port: NestedRearPortTemplateSchema,
  rear_port_position: t.Optional(
    t.Integer({ minimum: 1, maximum: 1024, title: 'Rear port position' }),
  ),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const GroupSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 150, title: 'Name' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  user_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'User count', readOnly: true }),
  ),
})

export const IPAddressSchema = t.Object({
  address: t.String({ title: 'Address', description: 'IPv4 or IPv6 address (with mask)' }),
  assigned_object: t.ReadonlyOptional(t.Object({}, { title: 'Assigned object', readOnly: true })),
  assigned_object_id: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Assigned object id' }),
      t.Null(),
    ]),
  ),
  assigned_object_type: t.Optional(
    t.Union([t.String({ title: 'Assigned object type' }), t.Null()]),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  dns_name: t.Optional(
    t.String({
      pattern: '^([0-9A-Za-z_-]+|\\*)(\\.[0-9A-Za-z_-]+)*\\.?$',
      maxLength: 255,
      title: 'DNS Name',
      description: 'Hostname or FQDN (not case-sensitive)',
    }),
  ),
  family: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['IPv4', 'IPv6'], { default: undefined }),
        value: t.UnionEnum([4, 6], { default: undefined }),
      },
      { title: 'Family', readOnly: true },
    ),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  nat_inside: t.Optional(NestedIPAddressSchema),
  nat_outside: t.ReadonlyOptional(t.Array(NestedIPAddressSchema, { readOnly: true })),
  role: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          ['Loopback', 'Secondary', 'Anycast', 'VIP', 'VRRP', 'HSRP', 'GLBP', 'CARP'],
          { default: undefined },
        ),
        value: t.UnionEnum(
          ['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'],
          { default: undefined },
        ),
      },
      { title: 'Role' },
    ),
  ),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Active', 'Reserved', 'Deprecated', 'DHCP', 'SLAAC'], {
          default: undefined,
        }),
        value: t.UnionEnum(['active', 'reserved', 'deprecated', 'dhcp', 'slaac'], {
          default: undefined,
        }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vrf: t.Optional(NestedVRFSchema),
})

export const IPNetworkSchema = t.Object({})

export const NestedRoleSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    prefix_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
    ),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    vlan_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
    ),
  }),
  t.Null(),
])

export const IPRangeSchema = t.Object({
  children: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Children', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  end_address: t.String({ title: 'End address', description: 'IPv4 or IPv6 address (with mask)' }),
  family: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['IPv4', 'IPv6'], { default: undefined }),
        value: t.UnionEnum([4, 6], { default: undefined }),
      },
      { title: 'Family', readOnly: true },
    ),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  role: t.Optional(NestedRoleSchema),
  size: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'Size', readOnly: true })),
  start_address: t.String({
    title: 'Start address',
    description: 'IPv4 or IPv6 address (with mask)',
  }),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Active', 'Reserved', 'Deprecated'], { default: undefined }),
        value: t.UnionEnum(['active', 'reserved', 'deprecated'], { default: undefined }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vrf: t.Optional(NestedVRFSchema),
})

export const ImageAttachmentSchema = t.Object({
  content_type: t.String({ title: 'Content type' }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Image', readOnly: true })),
  image_height: t.Integer({ minimum: 0, maximum: 32767, title: 'Image height' }),
  image_width: t.Integer({ minimum: 0, maximum: 32767, title: 'Image width' }),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.Optional(t.String({ maxLength: 50, title: 'Name' })),
  object_id: t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Object id' }),
  parent: t.ReadonlyOptional(t.Object({}, { title: 'Parent', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedInterfaceSchema = t.Union([
  t.Object({
    _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
    cable: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, title: 'Cable' }), t.Null()]),
    ),
    device: t.Optional(NestedDeviceSchema),
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedL2VPNSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  identifier: t.Optional(
    t.Union([
      t.Integer({
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        title: 'Identifier',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedL2VPNTerminationSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  l2vpn: NestedL2VPNSchema,
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedVLANSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    vid: t.Integer({ minimum: 1, maximum: 4094, title: 'ID' }),
  }),
  t.Null(),
])

export const NestedVirtualDeviceContextSchema = t.Object({
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  identifier: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        title: 'Identifier',
        description: 'Numeric identifier unique to the parent device',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedWirelessLANSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ssid: t.String({ minLength: 1, maxLength: 32, title: 'SSID' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedWirelessLinkSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ssid: t.Optional(t.String({ maxLength: 32, title: 'SSID' })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const InterfaceSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  bridge: t.Optional(NestedInterfaceSchema),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  count_fhrp_groups: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Count fhrp groups', readOnly: true }),
  ),
  count_ipaddresses: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Count ipaddresses', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  duplex: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Half', 'Full', 'Auto'], { default: undefined }),
        value: t.UnionEnum(['half', 'full', 'auto'], { default: undefined }),
      },
      { title: 'Duplex' },
    ),
  ),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  l2vpn_termination: t.Optional(NestedL2VPNTerminationSchema),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  lag: t.Optional(NestedInterfaceSchema),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mac_address: t.Optional(t.Union([t.String({ title: 'MAC Address' }), t.Null()])),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  mgmt_only: t.Optional(
    t.Boolean({
      title: 'Management only',
      description: 'This interface is used only for out-of-band management',
    }),
  ),
  mode: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Access', 'Tagged', 'Tagged (All)'], { default: undefined }),
        value: t.UnionEnum(['access', 'tagged', 'tagged-all'], { default: undefined }),
      },
      { title: 'Mode' },
    ),
  ),
  module: t.Optional(ComponentNestedModuleSchema),
  mtu: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65536, title: 'MTU' }), t.Null()])),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  parent: t.Optional(NestedInterfaceSchema),
  poe_mode: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['PD', 'PSE'], { default: undefined }),
        value: t.UnionEnum(['pd', 'pse'], { default: undefined }),
      },
      { title: 'Poe mode' },
    ),
  ),
  poe_type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
            '802.3af (Type 1)',
            '802.3at (Type 2)',
            '802.3az (Type 2)',
            '802.3bt (Type 3)',
            '802.3bt (Type 4)',
            'Passive 24V (2-pair)',
            'Passive 24V (4-pair)',
            'Passive 48V (2-pair)',
            'Passive 48V (4-pair)',
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
            'type1-ieee802.3af',
            'type2-ieee802.3at',
            'type2-ieee802.3az',
            'type3-ieee802.3bt',
            'type4-ieee802.3bt',
            'passive-24v-2pair',
            'passive-24v-4pair',
            'passive-48v-2pair',
            'passive-48v-4pair',
          ],
          { default: undefined },
        ),
      },
      { title: 'Poe type' },
    ),
  ),
  rf_channel: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Rf channel' },
    ),
  ),
  rf_channel_frequency: t.Optional(
    t.Union([t.Number({ format: 'decimal', title: 'Channel frequency (MHz)' }), t.Null()]),
  ),
  rf_channel_width: t.Optional(
    t.Union([t.Number({ format: 'decimal', title: 'Channel width (MHz)' }), t.Null()]),
  ),
  rf_role: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Access point', 'Station'], { default: undefined }),
        value: t.UnionEnum(['ap', 'station'], { default: undefined }),
      },
      { title: 'Rf role' },
    ),
  ),
  speed: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Speed (Kbps)' }), t.Null()]),
  ),
  tagged_vlans: t.Optional(t.Array(NestedVLANSchema, { uniqueItems: true })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tx_power: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 127, title: 'Transmit power (dBm)' }), t.Null()]),
  ),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
  untagged_vlan: t.Optional(NestedVLANSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vdcs: t.Optional(t.Array(NestedVirtualDeviceContextSchema, { uniqueItems: true })),
  vrf: t.Optional(NestedVRFSchema),
  wireless_lans: t.Optional(t.Array(NestedWirelessLANSchema, { uniqueItems: true })),
  wireless_link: t.Optional(NestedWirelessLinkSchema),
  wwn: t.Optional(
    t.Union([t.String({ title: 'WWN', description: '64-bit World Wide Name' }), t.Null()]),
  ),
})

export const InterfaceTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(NestedDeviceTypeSchema),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  mgmt_only: t.Optional(t.Boolean({ title: 'Management only' })),
  module_type: t.Optional(NestedModuleTypeSchema),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  poe_mode: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['PD', 'PSE'], { default: undefined }),
        value: t.UnionEnum(['pd', 'pse'], { default: undefined }),
      },
      { title: 'Poe mode' },
    ),
  ),
  poe_type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
            '802.3af (Type 1)',
            '802.3at (Type 2)',
            '802.3az (Type 2)',
            '802.3bt (Type 3)',
            '802.3bt (Type 4)',
            'Passive 24V (2-pair)',
            'Passive 24V (4-pair)',
            'Passive 48V (2-pair)',
            'Passive 48V (4-pair)',
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
            'type1-ieee802.3af',
            'type2-ieee802.3at',
            'type2-ieee802.3az',
            'type3-ieee802.3bt',
            'type4-ieee802.3bt',
            'passive-24v-2pair',
            'passive-24v-4pair',
            'passive-48v-2pair',
            'passive-48v-4pair',
          ],
          { default: undefined },
        ),
      },
      { title: 'Poe type' },
    ),
  ),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedInventoryItemRoleSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    inventoryitem_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Inventoryitem count', readOnly: true }),
    ),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const InventoryItemSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  asset_tag: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        title: 'Asset tag',
        description: 'A unique tag used to identify this item',
      }),
      t.Null(),
    ]),
  ),
  component: t.ReadonlyOptional(t.Object({}, { title: 'Component', readOnly: true })),
  component_id: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Component id' }),
      t.Null(),
    ]),
  ),
  component_type: t.Optional(t.Union([t.String({ title: 'Component type' }), t.Null()])),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  discovered: t.Optional(
    t.Boolean({ title: 'Discovered', description: 'This item was automatically discovered' }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  manufacturer: t.Optional(NestedManufacturerSchema),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  part_id: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Part ID',
      description: 'Manufacturer-assigned part identifier',
    }),
  ),
  role: t.Optional(NestedInventoryItemRoleSchema),
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const InventoryItemRoleSchema = t.Object({
  color: t.Optional(
    t.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6, title: 'Color' }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  inventoryitem_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Inventoryitem count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const InventoryItemTemplateSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  component: t.ReadonlyOptional(t.Object({}, { title: 'Component', readOnly: true })),
  component_id: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Component id' }),
      t.Null(),
    ]),
  ),
  component_type: t.Optional(t.Union([t.String({ title: 'Component type' }), t.Null()])),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: NestedDeviceTypeSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  manufacturer: t.Optional(NestedManufacturerSchema),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  part_id: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Part ID',
      description: 'Manufacturer-assigned part identifier',
    }),
  ),
  role: t.Optional(NestedInventoryItemRoleSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedUserSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  username: t.String({
    pattern: '^[\\w.@+-]+$',
    minLength: 1,
    maxLength: 150,
    title: 'Username',
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
})

export const JobResultSchema = t.Object({
  completed: t.Optional(t.Union([t.Date({ title: 'Completed' }), t.Null()])),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  data: t.Optional(t.Union([t.Object({}, { title: 'Data' }), t.Null()])),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  interval: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        title: 'Interval',
        description: 'Recurrence interval (in minutes)',
      }),
      t.Null(),
    ]),
  ),
  job_id: t.String({ format: 'uuid', title: 'Job id' }),
  name: t.String({ minLength: 1, maxLength: 255, title: 'Name' }),
  obj_type: t.ReadonlyOptional(t.String({ title: 'Obj type', readOnly: true })),
  scheduled: t.Optional(t.Union([t.Date({ title: 'Scheduled' }), t.Null()])),
  started: t.Optional(t.Union([t.Date({ title: 'Started' }), t.Null()])),
  status: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['Pending', 'Scheduled', 'Running', 'Completed', 'Errored', 'Failed'], {
          default: undefined,
        }),
        value: t.UnionEnum(['pending', 'scheduled', 'running', 'completed', 'errored', 'failed'], {
          default: undefined,
        }),
      },
      { title: 'Status', readOnly: true },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  user: t.Optional(NestedUserSchema),
})

export const JournalEntrySchema = t.Object({
  assigned_object: t.ReadonlyOptional(t.Object({}, { title: 'Assigned object', readOnly: true })),
  assigned_object_id: t.Integer({
    minimum: 0,
    maximum: 9223372036854776000,
    title: 'Assigned object id',
  }),
  assigned_object_type: t.String({ title: 'Assigned object type' }),
  comments: t.String({ minLength: 1, title: 'Comments' }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  created_by: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Created by' }), t.Null()]),
  ),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  kind: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Info', 'Success', 'Warning', 'Danger'], { default: undefined }),
        value: t.UnionEnum(['info', 'success', 'warning', 'danger'], { default: undefined }),
      },
      { title: 'Kind' },
    ),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedRouteTargetSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({
    minLength: 1,
    maxLength: 21,
    title: 'Name',
    description: 'Route target value (formatted in accordance with RFC 4360)',
  }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const L2VPNSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  export_targets: t.Optional(t.Array(NestedRouteTargetSchema, { uniqueItems: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  identifier: t.Optional(
    t.Union([
      t.Integer({
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        title: 'Identifier',
      }),
      t.Null(),
    ]),
  ),
  import_targets: t.Optional(t.Array(NestedRouteTargetSchema, { uniqueItems: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const L2VPNTerminationSchema = t.Object({
  assigned_object: t.ReadonlyOptional(t.Object({}, { title: 'Assigned object', readOnly: true })),
  assigned_object_id: t.Integer({
    minimum: 0,
    maximum: 9223372036854776000,
    title: 'Assigned object id',
  }),
  assigned_object_type: t.String({ title: 'Assigned object type' }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  l2vpn: NestedL2VPNSchema,
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const LocationSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(NestedLocationSchema),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  site: NestedSiteSchema,
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Planned', 'Staging', 'Active', 'Decommissioning', 'Retired'], {
          default: undefined,
        }),
        value: t.UnionEnum(['planned', 'staging', 'active', 'decommissioning', 'retired'], {
          default: undefined,
        }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ManufacturerSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  devicetype_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Devicetype count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  inventoryitem_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Inventoryitem count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  platform_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Platform count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedModuleSchema = t.Object({
  device: t.Optional(NestedDeviceSchema),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  module_bay: t.Optional(ModuleNestedModuleBaySchema),
  module_type: t.Optional(NestedModuleTypeSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedModuleBaySchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  module: t.Optional(NestedModuleSchema),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ModuleSchema = t.Object({
  asset_tag: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        title: 'Asset tag',
        description: 'A unique tag used to identify this device',
      }),
      t.Null(),
    ]),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_bay: NestedModuleBaySchema,
  module_type: NestedModuleTypeSchema,
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          ['Offline', 'Active', 'Planned', 'Staged', 'Failed', 'Decommissioning'],
          { default: undefined },
        ),
        value: t.UnionEnum(
          ['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'],
          { default: undefined },
        ),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ModuleBayNestedModuleSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const ModuleBaySchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  installed_module: t.Optional(ModuleBayNestedModuleSchema),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  position: t.Optional(
    t.String({
      maxLength: 30,
      title: 'Position',
      description: 'Identifier to reference when renaming installed components',
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ModuleBayTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: NestedDeviceTypeSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  position: t.Optional(
    t.String({
      maxLength: 30,
      title: 'Position',
      description: 'Identifier to reference when renaming installed components',
    }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ModuleTypeSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  manufacturer: NestedManufacturerSchema,
  model: t.String({ minLength: 1, maxLength: 100, title: 'Model' }),
  part_number: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Part number',
      description: 'Discrete part number (optional)',
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  weight: t.Optional(t.Union([t.Number({ format: 'decimal', title: 'Weight' }), t.Null()])),
  weight_unit: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Kilograms', 'Grams', 'Pounds', 'Ounces'], { default: undefined }),
        value: t.UnionEnum(['kg', 'g', 'lb', 'oz'], { default: undefined }),
      },
      { title: 'Weight unit' },
    ),
  ),
})

export const NestedASNSchema = t.Object({
  asn: t.Integer({
    minimum: 1,
    maximum: 4294967295,
    title: 'ASN',
    description: '32-bit autonomous system number',
  }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedGroupSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 150, title: 'Name' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedPowerPanelSchema = t.Object({
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  powerfeed_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Powerfeed count', readOnly: true }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedPowerPortSchema = t.Union([
  t.Object({
    _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
    cable: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, title: 'Cable' }), t.Null()]),
    ),
    device: t.Optional(NestedDeviceSchema),
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedPowerPortTemplateSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({
      minLength: 1,
      maxLength: 64,
      title: 'Name',
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedRackRoleSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    rack_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
    ),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedVirtualMachineSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  }),
  t.Null(),
])

export const NestedVMInterfaceSchema = t.Union([
  t.Object({
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    virtual_machine: t.Optional(NestedVirtualMachineSchema),
  }),
  t.Null(),
])

export const NestedWirelessLANGroupSchema = t.Union([
  t.Object({
    _depth: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
    ),
    display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    wirelesslan_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Wirelesslan count', readOnly: true }),
    ),
  }),
  t.Null(),
])

export const ObjectChangeSchema = t.Object({
  action: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['Created', 'Updated', 'Deleted'], { default: undefined }),
        value: t.UnionEnum(['create', 'update', 'delete'], { default: undefined }),
      },
      { title: 'Action', readOnly: true },
    ),
  ),
  changed_object: t.ReadonlyOptional(
    t.Object(
      {},
      {
        title: 'Changed object',
        description: '\nSerialize a nested representation of the changed object.\n',
        readOnly: true,
      },
    ),
  ),
  changed_object_id: t.Integer({
    minimum: 0,
    maximum: 9223372036854776000,
    title: 'Changed object id',
  }),
  changed_object_type: t.ReadonlyOptional(
    t.String({ title: 'Changed object type', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  postchange_data: t.ReadonlyOptional(
    t.Union([t.Object({}, { title: 'Postchange data', readOnly: true }), t.Null()]),
  ),
  prechange_data: t.ReadonlyOptional(
    t.Union([t.Object({}, { title: 'Prechange data', readOnly: true }), t.Null()]),
  ),
  request_id: t.ReadonlyOptional(t.String({ format: 'uuid', title: 'Request id', readOnly: true })),
  time: t.ReadonlyOptional(t.Date({ title: 'Time', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  user: t.Optional(NestedUserSchema),
  user_name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'User name', readOnly: true })),
})

export const ObjectPermissionSchema = t.Object({
  actions: t.Array(t.String({ minLength: 1, maxLength: 30, title: 'Actions' }), {
    description: 'The list of actions granted by this permission',
  }),
  constraints: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          title: 'Constraints',
          description: 'Queryset filter matching the applicable objects of the selected type(s)',
        },
      ),
      t.Null(),
    ]),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  groups: t.Optional(t.Array(NestedGroupSchema, { uniqueItems: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  object_types: t.Array(t.String(), { uniqueItems: true }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  users: t.Optional(t.Array(NestedUserSchema, { uniqueItems: true })),
})

export const PlatformSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  manufacturer: t.Optional(NestedManufacturerSchema),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  napalm_args: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          title: 'NAPALM arguments',
          description:
            'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
        },
      ),
      t.Null(),
    ]),
  ),
  napalm_driver: t.Optional(
    t.String({
      maxLength: 50,
      title: 'NAPALM driver',
      description: 'The name of the NAPALM driver to use when interacting with devices',
    }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
})

export const PowerFeedSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  amperage: t.Optional(t.Integer({ minimum: 1, maximum: 32767, title: 'Amperage' })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  comments: t.Optional(t.String({ title: 'Comments' })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  max_utilization: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      title: 'Max utilization',
      description: 'Maximum permissible draw (percentage)',
    }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  phase: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Single phase', 'Three-phase'], { default: undefined }),
        value: t.UnionEnum(['single-phase', 'three-phase'], { default: undefined }),
      },
      { title: 'Phase', default: { label: 'Single phase', value: 'single-phase' } },
    ),
  ),
  power_panel: NestedPowerPanelSchema,
  rack: t.Optional(NestedRackSchema),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Offline', 'Active', 'Planned', 'Failed'], { default: undefined }),
        value: t.UnionEnum(['offline', 'active', 'planned', 'failed'], { default: undefined }),
      },
      { title: 'Status', default: { label: 'Active', value: 'active' } },
    ),
  ),
  supply: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['AC', 'DC'], { default: undefined }),
        value: t.UnionEnum(['ac', 'dc'], { default: undefined }),
      },
      { title: 'Supply', default: { label: 'AC', value: 'ac' } },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Primary', 'Redundant'], { default: undefined }),
        value: t.UnionEnum(['primary', 'redundant'], { default: undefined }),
      },
      { title: 'Type', default: { label: 'Primary', value: 'primary' } },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  voltage: t.Optional(t.Integer({ minimum: -32768, maximum: 32767, title: 'Voltage' })),
})

export const PowerOutletSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  feed_leg: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['A', 'B', 'C'], { default: undefined }),
        value: t.UnionEnum(['A', 'B', 'C'], { default: undefined }),
      },
      { title: 'Feed leg' },
    ),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  module: t.Optional(ComponentNestedModuleSchema),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  power_port: t.Optional(NestedPowerPortSchema),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const PowerOutletTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(NestedDeviceTypeSchema),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  feed_leg: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['A', 'B', 'C'], { default: undefined }),
        value: t.UnionEnum(['A', 'B', 'C'], { default: undefined }),
      },
      { title: 'Feed leg' },
    ),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_type: t.Optional(NestedModuleTypeSchema),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  power_port: t.Optional(NestedPowerPortTemplateSchema),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const PowerPanelSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  location: t.Optional(NestedLocationSchema),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  powerfeed_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Powerfeed count', readOnly: true }),
  ),
  site: NestedSiteSchema,
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const PowerPortSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  allocated_draw: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Allocated draw',
        description: 'Allocated power draw (watts)',
      }),
      t.Null(),
    ]),
  ),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  maximum_draw: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Maximum draw',
        description: 'Maximum power draw (watts)',
      }),
      t.Null(),
    ]),
  ),
  module: t.Optional(ComponentNestedModuleSchema),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const PowerPortTemplateSchema = t.Object({
  allocated_draw: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Allocated draw',
        description: 'Allocated power draw (watts)',
      }),
      t.Null(),
    ]),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(NestedDeviceTypeSchema),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  maximum_draw: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Maximum draw',
        description: 'Maximum power draw (watts)',
      }),
      t.Null(),
    ]),
  ),
  module_type: t.Optional(NestedModuleTypeSchema),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const PrefixSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  children: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Children', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  family: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['IPv4', 'IPv6'], { default: undefined }),
        value: t.UnionEnum([4, 6], { default: undefined }),
      },
      { title: 'Family', readOnly: true },
    ),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_pool: t.Optional(
    t.Boolean({
      title: 'Is a pool',
      description: 'All IP addresses within this prefix are considered usable',
    }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  mark_utilized: t.Optional(
    t.Boolean({ title: 'Mark utilized', description: 'Treat as 100% utilized' }),
  ),
  prefix: t.String({ title: 'Prefix', description: 'IPv4 or IPv6 network with mask' }),
  role: t.Optional(NestedRoleSchema),
  site: t.Optional(NestedSiteSchema),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Container', 'Active', 'Reserved', 'Deprecated'], {
          default: undefined,
        }),
        value: t.UnionEnum(['container', 'active', 'reserved', 'deprecated'], {
          default: undefined,
        }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vlan: t.Optional(NestedVLANSchema),
  vrf: t.Optional(NestedVRFSchema),
})

export const PrefixLengthSchema = t.Object({
  prefix_length: t.Integer({ maximum: 9007199254740991, title: 'Prefix length' }),
})

export const ProviderSchema = t.Object({
  account: t.Optional(t.String({ maxLength: 30, title: 'Account number' })),
  asns: t.Optional(t.Array(NestedASNSchema, { uniqueItems: true })),
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ProviderNetworkSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  provider: NestedProviderSchema,
  service_id: t.Optional(t.String({ maxLength: 100, title: 'Service ID' })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const RIRSchema = t.Object({
  aggregate_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Aggregate count', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_private: t.Optional(
    t.Boolean({
      title: 'Private',
      description: 'IP space managed by this RIR is considered private',
    }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const RackSchema = t.Object({
  asset_tag: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        title: 'Asset tag',
        description: 'A unique tag used to identify this rack',
      }),
      t.Null(),
    ]),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  desc_units: t.Optional(
    t.Boolean({ title: 'Descending units', description: 'Units are numbered top-to-bottom' }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  facility_id: t.Optional(t.Union([t.String({ maxLength: 50, title: 'Facility ID' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  location: t.Optional(NestedLocationSchema),
  max_weight: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        title: 'Max weight',
        description: 'Maximum load capacity for the rack',
      }),
      t.Null(),
    ]),
  ),
  mounting_depth: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        title: 'Mounting depth',
        description:
          'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  outer_depth: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        title: 'Outer depth',
        description: 'Outer dimension of rack (depth)',
      }),
      t.Null(),
    ]),
  ),
  outer_unit: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Millimeters', 'Inches'], { default: undefined }),
        value: t.UnionEnum(['mm', 'in'], { default: undefined }),
      },
      { title: 'Outer unit' },
    ),
  ),
  outer_width: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        title: 'Outer width',
        description: 'Outer dimension of rack (width)',
      }),
      t.Null(),
    ]),
  ),
  powerfeed_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Powerfeed count', readOnly: true }),
  ),
  role: t.Optional(NestedRackRoleSchema),
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  site: NestedSiteSchema,
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Reserved', 'Available', 'Planned', 'Active', 'Deprecated'], {
          default: undefined,
        }),
        value: t.UnionEnum(['reserved', 'available', 'planned', 'active', 'deprecated'], {
          default: undefined,
        }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          [
            '2-post frame',
            '4-post frame',
            '4-post cabinet',
            'Wall-mounted frame',
            'Wall-mounted frame (vertical)',
            'Wall-mounted cabinet',
            'Wall-mounted cabinet (vertical)',
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          [
            '2-post-frame',
            '4-post-frame',
            '4-post-cabinet',
            'wall-frame',
            'wall-frame-vertical',
            'wall-cabinet',
            'wall-cabinet-vertical',
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
  u_height: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      title: 'Height (U)',
      description: 'Height in rack units',
    }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  weight: t.Optional(t.Union([t.Number({ format: 'decimal', title: 'Weight' }), t.Null()])),
  weight_unit: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Kilograms', 'Grams', 'Pounds', 'Ounces'], { default: undefined }),
        value: t.UnionEnum(['kg', 'g', 'lb', 'oz'], { default: undefined }),
      },
      { title: 'Weight unit' },
    ),
  ),
  width: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['10 inches', '19 inches', '21 inches', '23 inches'], {
          default: undefined,
        }),
        value: t.UnionEnum([10, 19, 21, 23], { default: undefined }),
      },
      { title: 'Width' },
    ),
  ),
})

export const RackReservationSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.String({ minLength: 1, maxLength: 200, title: 'Description' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  rack: NestedRackSchema,
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  units: t.Array(t.Integer({ minimum: 0, maximum: 32767, title: 'Units' })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  user: NestedUserSchema,
})

export const RackRoleSchema = t.Object({
  color: t.Optional(
    t.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6, title: 'Color' }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const RackUnitSchema = t.Object({
  device: t.Optional(NestedDeviceSchema),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  face: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['Front', 'Rear'], { default: undefined }),
        value: t.UnionEnum(['front', 'rear'], { default: undefined }),
      },
      { title: 'Face', readOnly: true },
    ),
  ),
  id: t.ReadonlyOptional(t.Number({ format: 'decimal', title: 'Id', readOnly: true })),
  name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Name', readOnly: true })),
  occupied: t.ReadonlyOptional(t.Boolean({ title: 'Occupied', readOnly: true })),
})

export const RearPortSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  module: t.Optional(ComponentNestedModuleSchema),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  positions: t.Optional(t.Integer({ minimum: 1, maximum: 1024, title: 'Positions' })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const RearPortTemplateSchema = t.Object({
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(NestedDeviceTypeSchema),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_type: t.Optional(NestedModuleTypeSchema),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  positions: t.Optional(t.Integer({ minimum: 1, maximum: 1024, title: 'Positions' })),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const RegionSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(NestedRegionSchema),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const RoleSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
  weight: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Weight' })),
})

export const RouteTargetSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 21,
    title: 'Name',
    description: 'Route target value (formatted in accordance with RFC 4360)',
  }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const SavedFilterSchema = t.Object({
  content_types: t.Array(t.String(), { uniqueItems: true }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parameters: t.Object({}, { title: 'Parameters' }),
  shared: t.Optional(t.Boolean({ title: 'Shared' })),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  user: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'User' }), t.Null()])),
  weight: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Weight' })),
})

export const ServiceSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Optional(NestedDeviceSchema),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ipaddresses: t.Optional(t.Array(NestedIPAddressSchema, { uniqueItems: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  ports: t.Array(t.Integer({ minimum: 1, maximum: 65535, title: 'Ports' })),
  protocol: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['TCP', 'UDP', 'SCTP'], { default: undefined }),
        value: t.UnionEnum(['tcp', 'udp', 'sctp'], { default: undefined }),
      },
      { title: 'Protocol' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtual_machine: t.Optional(NestedVirtualMachineSchema),
})

export const ServiceTemplateSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  ports: t.Array(t.Integer({ minimum: 1, maximum: 65535, title: 'Ports' })),
  protocol: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['TCP', 'UDP', 'SCTP'], { default: undefined }),
        value: t.UnionEnum(['tcp', 'udp', 'sctp'], { default: undefined }),
      },
      { title: 'Protocol' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const SiteSchema = t.Object({
  asns: t.Optional(t.Array(NestedASNSchema, { uniqueItems: true })),
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  facility: t.Optional(
    t.String({ maxLength: 50, title: 'Facility', description: 'Local facility ID or description' }),
  ),
  group: t.Optional(NestedSiteGroupSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  latitude: t.Optional(
    t.Union([
      t.Number({ format: 'decimal', title: 'Latitude', description: 'GPS coordinate (latitude)' }),
      t.Null(),
    ]),
  ),
  longitude: t.Optional(
    t.Union([
      t.Number({
        format: 'decimal',
        title: 'Longitude',
        description: 'GPS coordinate (longitude)',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  physical_address: t.Optional(t.String({ maxLength: 200, title: 'Physical address' })),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  region: t.Optional(NestedRegionSchema),
  shipping_address: t.Optional(t.String({ maxLength: 200, title: 'Shipping address' })),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Planned', 'Staging', 'Active', 'Decommissioning', 'Retired'], {
          default: undefined,
        }),
        value: t.UnionEnum(['planned', 'staging', 'active', 'decommissioning', 'retired'], {
          default: undefined,
        }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  time_zone: t.Optional(t.Union([t.String({ title: 'Time zone' }), t.Null()])),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
})

export const SiteGroupSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(NestedSiteGroupSchema),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const TagSchema = t.Object({
  color: t.Optional(
    t.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6, title: 'Color' }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'Id', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ minLength: 1, maxLength: 100, title: 'Slug' }),
  tagged_items: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Tagged items', readOnly: true }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const TenantSchema = t.Object({
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group: t.Optional(NestedTenantGroupSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ipaddress_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Ipaddress count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
  vrf_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vrf count', readOnly: true }),
  ),
})

export const TenantGroupSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(NestedTenantGroupSchema),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Tenant count', readOnly: true }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const TokenSchema = t.Object({
  allowed_ips: t.Optional(t.Array(IPNetworkSchema, { default: [] })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  expires: t.Optional(t.Union([t.Date({ title: 'Expires' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  key: t.Optional(t.String({ minLength: 40, maxLength: 40, title: 'Key' })),
  last_used: t.Optional(t.Union([t.Date({ title: 'Last used' }), t.Null()])),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  user: NestedUserSchema,
  write_enabled: t.Optional(
    t.Boolean({
      title: 'Write enabled',
      description: 'Permit create/update/delete operations using this key',
    }),
  ),
})

export const UserSchema = t.Object({
  date_joined: t.Optional(t.Date({ title: 'Date joined' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
  first_name: t.Optional(t.String({ maxLength: 150, title: 'First name' })),
  groups: t.Optional(t.Array(NestedGroupSchema, { uniqueItems: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_active: t.Optional(
    t.Boolean({
      title: 'Active',
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    }),
  ),
  is_staff: t.Optional(
    t.Boolean({
      title: 'Staff status',
      description: 'Designates whether the user can log into this admin site.',
    }),
  ),
  last_name: t.Optional(t.String({ maxLength: 150, title: 'Last name' })),
  password: t.String({ minLength: 1, maxLength: 128, title: 'Password' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  username: t.String({
    pattern: '^[\\w.@+-]+$',
    minLength: 1,
    maxLength: 150,
    title: 'Username',
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
})

export const VLANSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group: t.Optional(NestedVLANGroupSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  l2vpn_termination: t.Optional(NestedL2VPNTerminationSchema),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  role: t.Optional(NestedRoleSchema),
  site: t.Optional(NestedSiteSchema),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Active', 'Reserved', 'Deprecated'], { default: undefined }),
        value: t.UnionEnum(['active', 'reserved', 'deprecated'], { default: undefined }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vid: t.Integer({ minimum: 1, maximum: 4094, title: 'ID' }),
})

export const VLANGroupSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  max_vid: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 4094,
      title: 'Maximum VLAN ID',
      description: 'Highest permissible ID of a child VLAN',
    }),
  ),
  min_vid: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 4094,
      title: 'Minimum VLAN ID',
      description: 'Lowest permissible ID of a child VLAN',
    }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  scope: t.ReadonlyOptional(t.Object({}, { title: 'Scope', readOnly: true })),
  scope_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Scope id' }), t.Null()]),
  ),
  scope_type: t.Optional(t.Union([t.String({ title: 'Scope type' }), t.Null()])),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
})

export const VMInterfaceSchema = t.Object({
  bridge: t.Optional(NestedVMInterfaceSchema),
  count_fhrp_groups: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Count fhrp groups', readOnly: true }),
  ),
  count_ipaddresses: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Count ipaddresses', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  l2vpn_termination: t.Optional(NestedL2VPNTerminationSchema),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  mac_address: t.Optional(t.Union([t.String({ title: 'MAC Address' }), t.Null()])),
  mode: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Access', 'Tagged', 'Tagged (All)'], { default: undefined }),
        value: t.UnionEnum(['access', 'tagged', 'tagged-all'], { default: undefined }),
      },
      { title: 'Mode' },
    ),
  ),
  mtu: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65536, title: 'MTU' }), t.Null()])),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  parent: t.Optional(NestedVMInterfaceSchema),
  tagged_vlans: t.Optional(t.Array(NestedVLANSchema, { uniqueItems: true })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  untagged_vlan: t.Optional(NestedVLANSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtual_machine: NestedVirtualMachineSchema,
  vrf: t.Optional(NestedVRFSchema),
})

export const VRFSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  enforce_unique: t.Optional(
    t.Boolean({
      title: 'Enforce unique space',
      description: 'Prevent duplicate prefixes/IP addresses within this VRF',
    }),
  ),
  export_targets: t.Optional(t.Array(NestedRouteTargetSchema, { uniqueItems: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  import_targets: t.Optional(t.Array(NestedRouteTargetSchema, { uniqueItems: true })),
  ipaddress_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Ipaddress count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  rd: t.Optional(
    t.Union([
      t.String({
        maxLength: 21,
        title: 'Route distinguisher',
        description: 'Unique route distinguisher (as defined in RFC 4364)',
      }),
      t.Null(),
    ]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const VirtualChassisSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  domain: t.Optional(t.String({ maxLength: 30, title: 'Domain' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  master: t.Optional(NestedDeviceSchema),
  member_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Member count', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const VirtualDeviceContextSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  identifier: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        title: 'Identifier',
        description: 'Numeric identifier unique to the parent device',
      }),
      t.Null(),
    ]),
  ),
  interface_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Interface count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  primary_ip: t.Optional(NestedIPAddressSchema),
  primary_ip4: t.Optional(NestedIPAddressSchema),
  primary_ip6: t.Optional(NestedIPAddressSchema),
  status: t.UnionEnum(['active', 'planned', 'offline'], { title: 'Status', default: undefined }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const VirtualMachineWithConfigContextSchema = t.Object({
  cluster: t.Optional(NestedClusterSchema),
  comments: t.Optional(t.String({ title: 'Comments' })),
  config_context: t.ReadonlyOptional(t.Object({}, { title: 'Config context', readOnly: true })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Optional(NestedDeviceSchema),
  disk: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Disk (GB)' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  local_context_data: t.Optional(
    t.Union([t.Object({}, { title: 'Local context data' }), t.Null()]),
  ),
  memory: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Memory (MB)' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  platform: t.Optional(NestedPlatformSchema),
  primary_ip: t.Optional(NestedIPAddressSchema),
  primary_ip4: t.Optional(NestedIPAddressSchema),
  primary_ip6: t.Optional(NestedIPAddressSchema),
  role: t.Optional(NestedDeviceRoleSchema),
  site: t.Optional(NestedSiteSchema),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(
          ['Offline', 'Active', 'Planned', 'Staged', 'Failed', 'Decommissioning'],
          { default: undefined },
        ),
        value: t.UnionEnum(
          ['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'],
          { default: undefined },
        ),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vcpus: t.Optional(
    t.Union([t.Number({ format: 'decimal', minimum: 0.01, title: 'VCPUs' }), t.Null()]),
  ),
})

export const WebhookSchema = t.Object({
  additional_headers: t.Optional(
    t.String({
      title: 'Additional headers',
      description:
        'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
    }),
  ),
  body_template: t.Optional(
    t.String({
      title: 'Body template',
      description:
        'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
    }),
  ),
  ca_file_path: t.Optional(
    t.Union([
      t.String({
        maxLength: 4096,
        title: 'CA File Path',
        description:
          'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
      }),
      t.Null(),
    ]),
  ),
  conditions: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          title: 'Conditions',
          description: 'A set of conditions which determine whether the webhook will be generated.',
        },
      ),
      t.Null(),
    ]),
  ),
  content_types: t.Array(t.String(), { uniqueItems: true }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  http_content_type: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 100,
      title: 'HTTP content type',
      description:
        'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
    }),
  ),
  http_method: t.Optional(
    t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], {
      title: 'HTTP method',
      default: undefined,
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 150, title: 'Name' }),
  payload_url: t.String({
    minLength: 1,
    maxLength: 500,
    title: 'URL',
    description:
      'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
  }),
  secret: t.Optional(
    t.String({
      maxLength: 255,
      title: 'Secret',
      description:
        "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
    }),
  ),
  ssl_verification: t.Optional(
    t.Boolean({
      title: 'SSL verification',
      description: 'Enable SSL certificate verification. Disable with caution!',
    }),
  ),
  type_create: t.Optional(
    t.Boolean({
      title: 'Type create',
      description: 'Call this webhook when a matching object is created.',
    }),
  ),
  type_delete: t.Optional(
    t.Boolean({
      title: 'Type delete',
      description: 'Call this webhook when a matching object is deleted.',
    }),
  ),
  type_update: t.Optional(
    t.Boolean({
      title: 'Type update',
      description: 'Call this webhook when a matching object is updated.',
    }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WirelessLANSchema = t.Object({
  auth_cipher: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Auto', 'TKIP', 'AES'], { default: undefined }),
        value: t.UnionEnum(['auto', 'tkip', 'aes'], { default: undefined }),
      },
      { title: 'Auth cipher' },
    ),
  ),
  auth_psk: t.Optional(t.String({ maxLength: 64, title: 'Pre-shared key' })),
  auth_type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Open', 'WEP', 'WPA Personal (PSK)', 'WPA Enterprise'], {
          default: undefined,
        }),
        value: t.UnionEnum(['open', 'wep', 'wpa-personal', 'wpa-enterprise'], {
          default: undefined,
        }),
      },
      { title: 'Auth type' },
    ),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group: t.Optional(NestedWirelessLANGroupSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  ssid: t.String({ minLength: 1, maxLength: 32, title: 'SSID' }),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Active', 'Reserved', 'Disabled', 'Deprecated'], {
          default: undefined,
        }),
        value: t.UnionEnum(['active', 'reserved', 'disabled', 'deprecated'], {
          default: undefined,
        }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vlan: t.Optional(NestedVLANSchema),
})

export const WirelessLANGroupSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(NestedWirelessLANGroupSchema),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  wirelesslan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Wirelesslan count', readOnly: true }),
  ),
})

export const WirelessLinkSchema = t.Object({
  auth_cipher: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Auto', 'TKIP', 'AES'], { default: undefined }),
        value: t.UnionEnum(['auto', 'tkip', 'aes'], { default: undefined }),
      },
      { title: 'Auth cipher' },
    ),
  ),
  auth_psk: t.Optional(t.String({ maxLength: 64, title: 'Pre-shared key' })),
  auth_type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Open', 'WEP', 'WPA Personal (PSK)', 'WPA Enterprise'], {
          default: undefined,
        }),
        value: t.UnionEnum(['open', 'wep', 'wpa-personal', 'wpa-enterprise'], {
          default: undefined,
        }),
      },
      { title: 'Auth type' },
    ),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  interface_a: NestedInterfaceSchema,
  interface_b: NestedInterfaceSchema,
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  ssid: t.Optional(t.String({ maxLength: 32, title: 'SSID' })),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Connected', 'Planned', 'Decommissioning'], { default: undefined }),
        value: t.UnionEnum(['connected', 'planned', 'decommissioning'], { default: undefined }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(NestedTenantSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableASNSchema = t.Object({
  asn: t.Integer({
    minimum: 1,
    maximum: 4294967295,
    title: 'ASN',
    description: '32-bit autonomous system number',
  }),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  provider_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Provider count', readOnly: true }),
  ),
  rir: t.Integer({ maximum: 9007199254740991, title: 'RIR' }),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableAggregateSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  date_added: t.Optional(t.Union([t.Date({ title: 'Date added' }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  family: t.ReadonlyOptional(t.String({ title: 'Family', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  prefix: t.String({ title: 'Prefix' }),
  rir: t.Integer({ maximum: 9007199254740991, title: 'RIR' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableAvailableIPSchema = t.Object({
  address: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Address', readOnly: true })),
  family: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Family', readOnly: true }),
  ),
})

export const WritableCableSchema = t.Object({
  a_terminations: t.Optional(t.Array(GenericObjectSchema)),
  b_terminations: t.Optional(t.Array(GenericObjectSchema)),
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 100, title: 'Label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  length: t.Optional(t.Union([t.Number({ format: 'decimal', title: 'Length' }), t.Null()])),
  length_unit: t.Optional(
    t.UnionEnum(['km', 'm', 'cm', 'mi', 'ft', 'in'], { title: 'Length unit', default: undefined }),
  ),
  status: t.Optional(
    t.UnionEnum(['connected', 'planned', 'decommissioning'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableCircuitSchema = t.Object({
  cid: t.String({ minLength: 1, maxLength: 100, title: 'Circuit ID' }),
  comments: t.Optional(t.String({ title: 'Comments' })),
  commit_rate: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 2147483647, title: 'Commit rate (Kbps)' }),
      t.Null(),
    ]),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  install_date: t.Optional(t.Union([t.Date({ title: 'Installed' }), t.Null()])),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  provider: t.Integer({ maximum: 9007199254740991, title: 'Provider' }),
  status: t.Optional(
    t.UnionEnum(
      ['planned', 'provisioning', 'active', 'offline', 'deprovisioning', 'decommissioned'],
      { title: 'Status', default: undefined },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  termination_a: t.ReadonlyOptional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, title: 'Termination a', readOnly: true }),
      t.Null(),
    ]),
  ),
  termination_date: t.Optional(t.Union([t.Date({ title: 'Terminates' }), t.Null()])),
  termination_z: t.ReadonlyOptional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, title: 'Termination z', readOnly: true }),
      t.Null(),
    ]),
  ),
  type: t.Integer({ maximum: 9007199254740991, title: 'Type' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableCircuitTerminationSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  circuit: t.Integer({ maximum: 9007199254740991, title: 'Circuit' }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  port_speed: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Port speed (Kbps)' }), t.Null()]),
  ),
  pp_info: t.Optional(t.String({ maxLength: 100, title: 'Patch panel/port(s)' })),
  provider_network: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Provider network' }), t.Null()]),
  ),
  site: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Site' }), t.Null()])),
  tags: t.Optional(t.Array(NestedTagSchema)),
  term_side: t.UnionEnum(['A', 'Z'], { title: 'Termination', default: undefined }),
  upstream_speed: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        title: 'Upstream speed (Kbps)',
        description: 'Upstream speed, if different from port speed',
      }),
      t.Null(),
    ]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  xconnect_id: t.Optional(t.String({ maxLength: 50, title: 'Cross-connect ID' })),
})

export const WritableClusterSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Group' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  site: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Site' }), t.Null()])),
  status: t.Optional(
    t.UnionEnum(['planned', 'staging', 'active', 'decommissioning', 'offline'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  type: t.Integer({ maximum: 9007199254740991, title: 'Type' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
})

export const WritableConfigContextSchema = t.Object({
  cluster_groups: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  cluster_types: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  clusters: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  data: t.Object({}, { title: 'Data' }),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_types: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_active: t.Optional(t.Boolean({ title: 'Is active' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  locations: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  platforms: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  regions: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  roles: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  site_groups: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  sites: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  tags: t.Optional(t.Array(t.String({ pattern: '^[-\\w]+$' }), { uniqueItems: true })),
  tenant_groups: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  tenants: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  weight: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Weight' })),
})

export const WritableConsolePortSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  module: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  speed: t.Optional(
    t.Union([
      t.UnionEnum([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], {
        title: 'Speed',
        description: 'Port speed in bits per second',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', description: 'Physical port type', default: undefined },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableConsolePortTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device type' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module type' }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableConsoleServerPortSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  module: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  speed: t.Optional(
    t.Union([
      t.UnionEnum([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], {
        title: 'Speed',
        description: 'Port speed in bits per second',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', description: 'Physical port type', default: undefined },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableConsoleServerPortTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device type' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module type' }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableContactSchema = t.Object({
  address: t.Optional(t.String({ maxLength: 200, title: 'Address' })),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email' })),
  group: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Group' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link: t.Optional(t.String({ format: 'uri', maxLength: 200, title: 'Link' })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  phone: t.Optional(t.String({ maxLength: 50, title: 'Phone' })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  title: t.Optional(t.String({ maxLength: 100, title: 'Title' })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableContactAssignmentSchema = t.Object({
  contact: t.Integer({ maximum: 9007199254740991, title: 'Contact' }),
  content_type: t.String({ title: 'Content type' }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  object: t.ReadonlyOptional(t.Object({}, { title: 'Object', readOnly: true })),
  object_id: t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Object id' }),
  priority: t.Optional(
    t.UnionEnum(['primary', 'secondary', 'tertiary', 'inactive'], {
      title: 'Priority',
      default: undefined,
    }),
  ),
  role: t.Integer({ maximum: 9007199254740991, title: 'Role' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableContactGroupSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  contact_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Contact count', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableCreateAvailableVLANSchema = t.Object({
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  role: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Role' }), t.Null()])),
  site: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Site' }), t.Null()])),
  status: t.Optional(
    t.UnionEnum(['active', 'reserved', 'deprecated'], { title: 'Status', default: undefined }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
})

export const WritableCustomFieldSchema = t.Object({
  choices: t.Optional(
    t.Union([
      t.Array(t.String({ minLength: 1, maxLength: 100, title: 'Choices' }), {
        description: 'Comma-separated list of available choices (for selection fields)',
      }),
      t.Null(),
    ]),
  ),
  content_types: t.Array(t.String(), { uniqueItems: true }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  data_type: t.ReadonlyOptional(t.String({ title: 'Data type', readOnly: true })),
  default: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          title: 'Default',
          description:
            'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
        },
      ),
      t.Null(),
    ]),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  filter_logic: t.Optional(
    t.UnionEnum(['disabled', 'loose', 'exact'], {
      title: 'Filter logic',
      description: 'Loose matches any instance of a given string; exact matches the entire field.',
      default: undefined,
    }),
  ),
  group_name: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Group name',
      description: 'Custom fields within the same group will be displayed together',
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Label',
      description:
        "Name of the field as displayed to users (if not provided, the field's name will be used)",
    }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({
    pattern: '^[a-z0-9_]+$',
    minLength: 1,
    maxLength: 50,
    title: 'Name',
    description: 'Internal field name',
  }),
  object_type: t.Optional(t.String({ title: 'Object type' })),
  required: t.Optional(
    t.Boolean({
      title: 'Required',
      description:
        'If true, this field is required when creating new objects or editing an existing object.',
    }),
  ),
  search_weight: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 32767,
      title: 'Search weight',
      description:
        'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        title: 'Type',
        description: 'The type of data this custom field holds',
        default: undefined,
      },
    ),
  ),
  ui_visibility: t.Optional(
    t.UnionEnum(['read-write', 'read-only', 'hidden'], {
      title: 'UI visibility',
      description: 'Specifies the visibility of custom field in the UI',
      default: undefined,
    }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  validation_maximum: t.Optional(
    t.Union([
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Maximum value',
        description: 'Maximum allowed value (for numeric fields)',
      }),
      t.Null(),
    ]),
  ),
  validation_minimum: t.Optional(
    t.Union([
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Minimum value',
        description: 'Minimum allowed value (for numeric fields)',
      }),
      t.Null(),
    ]),
  ),
  validation_regex: t.Optional(
    t.String({
      maxLength: 500,
      title: 'Validation regex',
      description:
        'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
    }),
  ),
  weight: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 32767,
      title: 'Display weight',
      description: 'Fields with higher weights appear lower in a form.',
    }),
  ),
})

export const WritableDeviceBaySchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  installed_device: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Installed device' }), t.Null()]),
  ),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableDeviceBayTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableDeviceTypeSchema = t.Object({
  airflow: t.Optional(
    t.UnionEnum(
      [
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ],
      { title: 'Airflow', default: undefined },
    ),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  front_image: t.ReadonlyOptional(
    t.String({ format: 'uri', title: 'Front image', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_full_depth: t.Optional(
    t.Boolean({
      title: 'Is full depth',
      description: 'Device consumes both front and rear rack faces',
    }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  manufacturer: t.Integer({ maximum: 9007199254740991, title: 'Manufacturer' }),
  model: t.String({ minLength: 1, maxLength: 100, title: 'Model' }),
  part_number: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Part number',
      description: 'Discrete part number (optional)',
    }),
  ),
  rear_image: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Rear image', readOnly: true })),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  subdevice_role: t.Optional(
    t.UnionEnum(['parent', 'child'], {
      title: 'Parent/child status',
      description:
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  u_height: t.Optional(
    t.Number({ format: 'decimal', minimum: 0, title: 'Position (U)', default: 1 }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  weight: t.Optional(t.Union([t.Number({ format: 'decimal', title: 'Weight' }), t.Null()])),
  weight_unit: t.Optional(
    t.UnionEnum(['kg', 'g', 'lb', 'oz'], { title: 'Weight unit', default: undefined }),
  ),
})

export const WritableDeviceWithConfigContextSchema = t.Object({
  airflow: t.Optional(
    t.UnionEnum(
      [
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ],
      { title: 'Airflow', default: undefined },
    ),
  ),
  asset_tag: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        title: 'Asset tag',
        description: 'A unique tag used to identify this device',
      }),
      t.Null(),
    ]),
  ),
  cluster: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Cluster' }), t.Null()]),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  config_context: t.ReadonlyOptional(t.Object({}, { title: 'Config context', readOnly: true })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_role: t.Integer({ maximum: 9007199254740991, title: 'Device role' }),
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  face: t.Optional(t.UnionEnum(['front', 'rear'], { title: 'Rack face', default: undefined })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  local_context_data: t.Optional(
    t.Union([t.Object({}, { title: 'Local context data' }), t.Null()]),
  ),
  location: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Location' }), t.Null()]),
  ),
  name: t.Optional(t.Union([t.String({ maxLength: 64, title: 'Name' }), t.Null()])),
  parent_device: t.Optional(NestedDeviceSchema),
  platform: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Platform' }), t.Null()]),
  ),
  position: t.Optional(
    t.Union([t.Number({ format: 'decimal', minimum: 0.5, title: 'Position (U)' }), t.Null()]),
  ),
  primary_ip: t.ReadonlyOptional(t.String({ title: 'Primary ip', readOnly: true })),
  primary_ip4: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Primary IPv4' }), t.Null()]),
  ),
  primary_ip6: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Primary IPv6' }), t.Null()]),
  ),
  rack: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Rack' }), t.Null()])),
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  site: t.Integer({ maximum: 9007199254740991, title: 'Site' }),
  status: t.Optional(
    t.UnionEnum(
      ['offline', 'active', 'planned', 'staged', 'failed', 'inventory', 'decommissioning'],
      { title: 'Status', default: undefined },
    ),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vc_position: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 255, title: 'Vc position' }), t.Null()]),
  ),
  vc_priority: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 255, title: 'Vc priority' }), t.Null()]),
  ),
  virtual_chassis: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Virtual chassis' }), t.Null()]),
  ),
})

export const WritableFHRPGroupAssignmentSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group: t.Integer({ maximum: 9007199254740991, title: 'Group' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  interface: t.ReadonlyOptional(t.Object({}, { title: 'Interface', readOnly: true })),
  interface_id: t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Interface id' }),
  interface_type: t.String({ title: 'Interface type' }),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  priority: t.Integer({ minimum: 0, maximum: 255, title: 'Priority' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableFrontPortSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  module: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  rear_port: t.Integer({ maximum: 9007199254740991, title: 'Rear port' }),
  rear_port_position: t.Optional(
    t.Integer({ minimum: 1, maximum: 1024, title: 'Rear port position' }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableFrontPortTemplateSchema = t.Object({
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device type' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module type' }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  rear_port: t.Integer({ maximum: 9007199254740991, title: 'Rear port' }),
  rear_port_position: t.Optional(
    t.Integer({ minimum: 1, maximum: 1024, title: 'Rear port position' }),
  ),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableIPAddressSchema = t.Object({
  address: t.String({ title: 'Address', description: 'IPv4 or IPv6 address (with mask)' }),
  assigned_object: t.ReadonlyOptional(t.Object({}, { title: 'Assigned object', readOnly: true })),
  assigned_object_id: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Assigned object id' }),
      t.Null(),
    ]),
  ),
  assigned_object_type: t.Optional(
    t.Union([t.String({ title: 'Assigned object type' }), t.Null()]),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  dns_name: t.Optional(
    t.String({
      pattern: '^([0-9A-Za-z_-]+|\\*)(\\.[0-9A-Za-z_-]+)*\\.?$',
      maxLength: 255,
      title: 'DNS Name',
      description: 'Hostname or FQDN (not case-sensitive)',
    }),
  ),
  family: t.ReadonlyOptional(t.String({ title: 'Family', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  nat_inside: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        title: 'NAT (Inside)',
        description: 'The IP for which this address is the "outside" IP',
      }),
      t.Null(),
    ]),
  ),
  nat_outside: t.ReadonlyOptional(t.Array(NestedIPAddressSchema, { readOnly: true })),
  role: t.Optional(
    t.UnionEnum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'], {
      title: 'Role',
      description: 'The functional role of this IP',
      default: undefined,
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['active', 'reserved', 'deprecated', 'dhcp', 'slaac'], {
      title: 'Status',
      description: 'The operational status of this IP',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vrf: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'VRF' }), t.Null()])),
})

export const WritableIPRangeSchema = t.Object({
  children: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Children', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  end_address: t.String({ title: 'End address', description: 'IPv4 or IPv6 address (with mask)' }),
  family: t.ReadonlyOptional(t.String({ title: 'Family', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  role: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        title: 'Role',
        description: 'The primary function of this range',
      }),
      t.Null(),
    ]),
  ),
  size: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'Size', readOnly: true })),
  start_address: t.String({
    title: 'Start address',
    description: 'IPv4 or IPv6 address (with mask)',
  }),
  status: t.Optional(
    t.UnionEnum(['active', 'reserved', 'deprecated'], {
      title: 'Status',
      description: 'Operational status of this range',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vrf: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'VRF' }), t.Null()])),
})

export const WritableInterfaceSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  bridge: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Bridge interface' }), t.Null()]),
  ),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  count_fhrp_groups: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Count fhrp groups', readOnly: true }),
  ),
  count_ipaddresses: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Count ipaddresses', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  duplex: t.Optional(
    t.Union([
      t.UnionEnum(['half', 'full', 'auto'], { title: 'Duplex', default: undefined }),
      t.Null(),
    ]),
  ),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  l2vpn_termination: t.ReadonlyOptional(t.String({ title: 'L2vpn termination', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  lag: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent LAG' }), t.Null()]),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mac_address: t.Optional(t.Union([t.String({ title: 'MAC Address' }), t.Null()])),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  mgmt_only: t.Optional(
    t.Boolean({
      title: 'Management only',
      description: 'This interface is used only for out-of-band management',
    }),
  ),
  mode: t.Optional(
    t.UnionEnum(['access', 'tagged', 'tagged-all'], { title: 'Mode', default: undefined }),
  ),
  module: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module' }), t.Null()]),
  ),
  mtu: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65536, title: 'MTU' }), t.Null()])),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent interface' }), t.Null()]),
  ),
  poe_mode: t.Optional(t.UnionEnum(['pd', 'pse'], { title: 'PoE mode', default: undefined })),
  poe_type: t.Optional(
    t.UnionEnum(
      [
        'type1-ieee802.3af',
        'type2-ieee802.3at',
        'type2-ieee802.3az',
        'type3-ieee802.3bt',
        'type4-ieee802.3bt',
        'passive-24v-2pair',
        'passive-24v-4pair',
        'passive-48v-2pair',
        'passive-48v-4pair',
      ],
      { title: 'PoE type', default: undefined },
    ),
  ),
  rf_channel: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Wireless channel', default: undefined },
    ),
  ),
  rf_channel_frequency: t.Optional(
    t.Union([t.Number({ format: 'decimal', title: 'Channel frequency (MHz)' }), t.Null()]),
  ),
  rf_channel_width: t.Optional(
    t.Union([t.Number({ format: 'decimal', title: 'Channel width (MHz)' }), t.Null()]),
  ),
  rf_role: t.Optional(
    t.UnionEnum(['ap', 'station'], { title: 'Wireless role', default: undefined }),
  ),
  speed: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Speed (Kbps)' }), t.Null()]),
  ),
  tagged_vlans: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991, title: 'Tagged VLANs' }), { uniqueItems: true }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tx_power: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 127, title: 'Transmit power (dBm)' }), t.Null()]),
  ),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
  untagged_vlan: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Untagged VLAN' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vdcs: t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  vrf: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'VRF' }), t.Null()])),
  wireless_lans: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991, title: 'Wireless LANs' }), {
      uniqueItems: true,
    }),
  ),
  wireless_link: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Wireless link' }), t.Null()]),
  ),
  wwn: t.Optional(
    t.Union([t.String({ title: 'WWN', description: '64-bit World Wide Name' }), t.Null()]),
  ),
})

export const WritableInterfaceTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device type' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  mgmt_only: t.Optional(t.Boolean({ title: 'Management only' })),
  module_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module type' }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  poe_mode: t.Optional(t.UnionEnum(['pd', 'pse'], { title: 'PoE mode', default: undefined })),
  poe_type: t.Optional(
    t.UnionEnum(
      [
        'type1-ieee802.3af',
        'type2-ieee802.3at',
        'type2-ieee802.3az',
        'type3-ieee802.3bt',
        'type4-ieee802.3bt',
        'passive-24v-2pair',
        'passive-24v-4pair',
        'passive-48v-2pair',
        'passive-48v-4pair',
      ],
      { title: 'PoE type', default: undefined },
    ),
  ),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableInventoryItemSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  asset_tag: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        title: 'Asset tag',
        description: 'A unique tag used to identify this item',
      }),
      t.Null(),
    ]),
  ),
  component: t.ReadonlyOptional(t.Object({}, { title: 'Component', readOnly: true })),
  component_id: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Component id' }),
      t.Null(),
    ]),
  ),
  component_type: t.Optional(t.Union([t.String({ title: 'Component type' }), t.Null()])),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  discovered: t.Optional(
    t.Boolean({ title: 'Discovered', description: 'This item was automatically discovered' }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  manufacturer: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Manufacturer' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  part_id: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Part ID',
      description: 'Manufacturer-assigned part identifier',
    }),
  ),
  role: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Role' }), t.Null()])),
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableInventoryItemTemplateSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  component: t.ReadonlyOptional(t.Object({}, { title: 'Component', readOnly: true })),
  component_id: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Component id' }),
      t.Null(),
    ]),
  ),
  component_type: t.Optional(t.Union([t.String({ title: 'Component type' }), t.Null()])),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  manufacturer: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Manufacturer' }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  part_id: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Part ID',
      description: 'Manufacturer-assigned part identifier',
    }),
  ),
  role: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Role' }), t.Null()])),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableJournalEntrySchema = t.Object({
  assigned_object: t.ReadonlyOptional(t.Object({}, { title: 'Assigned object', readOnly: true })),
  assigned_object_id: t.Integer({
    minimum: 0,
    maximum: 9223372036854776000,
    title: 'Assigned object id',
  }),
  assigned_object_type: t.String({ title: 'Assigned object type' }),
  comments: t.String({ minLength: 1, title: 'Comments' }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  created_by: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Created by' }), t.Null()]),
  ),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  kind: t.Optional(
    t.UnionEnum(['info', 'success', 'warning', 'danger'], { title: 'Kind', default: undefined }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableL2VPNSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  export_targets: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  identifier: t.Optional(
    t.Union([
      t.Integer({
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        title: 'Identifier',
      }),
      t.Null(),
    ]),
  ),
  import_targets: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableL2VPNTerminationSchema = t.Object({
  assigned_object: t.ReadonlyOptional(t.Object({}, { title: 'Assigned object', readOnly: true })),
  assigned_object_id: t.Integer({
    minimum: 0,
    maximum: 9223372036854776000,
    title: 'Assigned object id',
  }),
  assigned_object_type: t.String({ title: 'Assigned object type' }),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  l2vpn: t.Integer({ maximum: 9007199254740991, title: 'L2vpn' }),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableLocationSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  site: t.Integer({ maximum: 9007199254740991, title: 'Site' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  status: t.Optional(
    t.UnionEnum(['planned', 'staging', 'active', 'decommissioning', 'retired'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableModuleSchema = t.Object({
  asset_tag: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        title: 'Asset tag',
        description: 'A unique tag used to identify this device',
      }),
      t.Null(),
    ]),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_bay: t.Integer({ maximum: 9007199254740991, title: 'Module bay' }),
  module_type: t.Integer({ maximum: 9007199254740991, title: 'Module type' }),
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  status: t.Optional(
    t.UnionEnum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableModuleBaySchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  installed_module: t.Integer({ maximum: 9007199254740991, title: 'Installed module' }),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  position: t.Optional(
    t.String({
      maxLength: 30,
      title: 'Position',
      description: 'Identifier to reference when renaming installed components',
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableModuleBayTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  position: t.Optional(
    t.String({
      maxLength: 30,
      title: 'Position',
      description: 'Identifier to reference when renaming installed components',
    }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableModuleTypeSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  manufacturer: t.Integer({ maximum: 9007199254740991, title: 'Manufacturer' }),
  model: t.String({ minLength: 1, maxLength: 100, title: 'Model' }),
  part_number: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Part number',
      description: 'Discrete part number (optional)',
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  weight: t.Optional(t.Union([t.Number({ format: 'decimal', title: 'Weight' }), t.Null()])),
  weight_unit: t.Optional(
    t.UnionEnum(['kg', 'g', 'lb', 'oz'], { title: 'Weight unit', default: undefined }),
  ),
})

export const WritableObjectPermissionSchema = t.Object({
  actions: t.Array(t.String({ minLength: 1, maxLength: 30, title: 'Actions' }), {
    description: 'The list of actions granted by this permission',
  }),
  constraints: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          title: 'Constraints',
          description: 'Queryset filter matching the applicable objects of the selected type(s)',
        },
      ),
      t.Null(),
    ]),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  groups: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  object_types: t.Array(t.String(), { uniqueItems: true }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  users: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
})

export const WritablePlatformSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  manufacturer: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        title: 'Manufacturer',
        description: 'Optionally limit this platform to devices of a certain manufacturer',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  napalm_args: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          title: 'NAPALM arguments',
          description:
            'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
        },
      ),
      t.Null(),
    ]),
  ),
  napalm_driver: t.Optional(
    t.String({
      maxLength: 50,
      title: 'NAPALM driver',
      description: 'The name of the NAPALM driver to use when interacting with devices',
    }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
})

export const WritablePowerFeedSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  amperage: t.Optional(t.Integer({ minimum: 1, maximum: 32767, title: 'Amperage' })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  comments: t.Optional(t.String({ title: 'Comments' })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  max_utilization: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      title: 'Max utilization',
      description: 'Maximum permissible draw (percentage)',
    }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  phase: t.Optional(
    t.UnionEnum(['single-phase', 'three-phase'], { title: 'Phase', default: undefined }),
  ),
  power_panel: t.Integer({ maximum: 9007199254740991, title: 'Power panel' }),
  rack: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Rack' }), t.Null()])),
  status: t.Optional(
    t.UnionEnum(['offline', 'active', 'planned', 'failed'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  supply: t.Optional(t.UnionEnum(['ac', 'dc'], { title: 'Supply', default: undefined })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Optional(t.UnionEnum(['primary', 'redundant'], { title: 'Type', default: undefined })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  voltage: t.Optional(t.Integer({ minimum: -32768, maximum: 32767, title: 'Voltage' })),
})

export const WritablePowerOutletSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  feed_leg: t.Optional(
    t.UnionEnum(['A', 'B', 'C'], {
      title: 'Feed leg',
      description: 'Phase (for three-phase feeds)',
      default: undefined,
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  module: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  power_port: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Power port' }), t.Null()]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', description: 'Physical port type', default: undefined },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritablePowerOutletTemplateSchema = t.Object({
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device type' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  feed_leg: t.Optional(
    t.UnionEnum(['A', 'B', 'C'], {
      title: 'Feed leg',
      description: 'Phase (for three-phase feeds)',
      default: undefined,
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module type' }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  power_port: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Power port' }), t.Null()]),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritablePowerPanelSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  location: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Location' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  powerfeed_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Powerfeed count', readOnly: true }),
  ),
  site: t.Integer({ maximum: 9007199254740991, title: 'Site' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritablePowerPortSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  allocated_draw: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Allocated draw',
        description: 'Allocated power draw (watts)',
      }),
      t.Null(),
    ]),
  ),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  connected_endpoints: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: t.ReadonlyOptional(
    t.Boolean({ title: 'Connected endpoints reachable', readOnly: true }),
  ),
  connected_endpoints_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoints type', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  maximum_draw: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Maximum draw',
        description: 'Maximum power draw (watts)',
      }),
      t.Null(),
    ]),
  ),
  module: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', description: 'Physical port type', default: undefined },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritablePowerPortTemplateSchema = t.Object({
  allocated_draw: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Allocated draw',
        description: 'Allocated power draw (watts)',
      }),
      t.Null(),
    ]),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device type' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  maximum_draw: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Maximum draw',
        description: 'Maximum power draw (watts)',
      }),
      t.Null(),
    ]),
  ),
  module_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module type' }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritablePrefixSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  children: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Children', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  family: t.ReadonlyOptional(t.String({ title: 'Family', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_pool: t.Optional(
    t.Boolean({
      title: 'Is a pool',
      description: 'All IP addresses within this prefix are considered usable',
    }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  mark_utilized: t.Optional(
    t.Boolean({ title: 'Mark utilized', description: 'Treat as 100% utilized' }),
  ),
  prefix: t.String({ title: 'Prefix', description: 'IPv4 or IPv6 network with mask' }),
  role: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        title: 'Role',
        description: 'The primary function of this prefix',
      }),
      t.Null(),
    ]),
  ),
  site: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Site' }), t.Null()])),
  status: t.Optional(
    t.UnionEnum(['container', 'active', 'reserved', 'deprecated'], {
      title: 'Status',
      description: 'Operational status of this prefix',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vlan: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'VLAN' }), t.Null()])),
  vrf: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'VRF' }), t.Null()])),
})

export const WritableProviderSchema = t.Object({
  account: t.Optional(t.String({ maxLength: 30, title: 'Account number' })),
  asns: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableProviderNetworkSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  provider: t.Integer({ maximum: 9007199254740991, title: 'Provider' }),
  service_id: t.Optional(t.String({ maxLength: 100, title: 'Service ID' })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableRackSchema = t.Object({
  asset_tag: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        title: 'Asset tag',
        description: 'A unique tag used to identify this rack',
      }),
      t.Null(),
    ]),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  desc_units: t.Optional(
    t.Boolean({ title: 'Descending units', description: 'Units are numbered top-to-bottom' }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  facility_id: t.Optional(t.Union([t.String({ maxLength: 50, title: 'Facility ID' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  location: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Location' }), t.Null()]),
  ),
  max_weight: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        title: 'Max weight',
        description: 'Maximum load capacity for the rack',
      }),
      t.Null(),
    ]),
  ),
  mounting_depth: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        title: 'Mounting depth',
        description:
          'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  outer_depth: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        title: 'Outer depth',
        description: 'Outer dimension of rack (depth)',
      }),
      t.Null(),
    ]),
  ),
  outer_unit: t.Optional(t.UnionEnum(['mm', 'in'], { title: 'Outer unit', default: undefined })),
  outer_width: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        title: 'Outer width',
        description: 'Outer dimension of rack (width)',
      }),
      t.Null(),
    ]),
  ),
  powerfeed_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Powerfeed count', readOnly: true }),
  ),
  role: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, title: 'Role', description: 'Functional role' }),
      t.Null(),
    ]),
  ),
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  site: t.Integer({ maximum: 9007199254740991, title: 'Site' }),
  status: t.Optional(
    t.UnionEnum(['reserved', 'available', 'planned', 'active', 'deprecated'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
        '2-post-frame',
        '4-post-frame',
        '4-post-cabinet',
        'wall-frame',
        'wall-frame-vertical',
        'wall-cabinet',
        'wall-cabinet-vertical',
      ],
      { title: 'Type', default: undefined },
    ),
  ),
  u_height: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      title: 'Height (U)',
      description: 'Height in rack units',
    }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  weight: t.Optional(t.Union([t.Number({ format: 'decimal', title: 'Weight' }), t.Null()])),
  weight_unit: t.Optional(
    t.UnionEnum(['kg', 'g', 'lb', 'oz'], { title: 'Weight unit', default: undefined }),
  ),
  width: t.Optional(
    t.UnionEnum([10, 19, 21, 23], {
      title: 'Width',
      description: 'Rail-to-rail width',
      default: undefined,
    }),
  ),
})

export const WritableRackReservationSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.String({ minLength: 1, maxLength: 200, title: 'Description' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  rack: t.Integer({ maximum: 9007199254740991, title: 'Rack' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  units: t.Array(t.Integer({ minimum: 0, maximum: 32767, title: 'Units' })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  user: t.Integer({ maximum: 9007199254740991, title: 'User' }),
})

export const WritableRearPortSchema = t.Object({
  _occupied: t.ReadonlyOptional(t.Boolean({ title: 'occupied', readOnly: true })),
  cable: t.Optional(NestedCableSchema),
  cable_end: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Cable end', readOnly: true })),
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  link_peers: t.ReadonlyOptional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: t.ReadonlyOptional(t.String({ title: 'Link peers type', readOnly: true })),
  mark_connected: t.Optional(
    t.Boolean({ title: 'Mark connected', description: 'Treat as if a cable is connected' }),
  ),
  module: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  positions: t.Optional(t.Integer({ minimum: 1, maximum: 1024, title: 'Positions' })),
  tags: t.Optional(t.Array(NestedTagSchema)),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableRearPortTemplateSchema = t.Object({
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device type' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 64, title: 'Label', description: 'Physical label' })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  module_type: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Module type' }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 64,
    title: 'Name',
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  positions: t.Optional(t.Integer({ minimum: 1, maximum: 1024, title: 'Positions' })),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableRegionSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableRouteTargetSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 21,
    title: 'Name',
    description: 'Route target value (formatted in accordance with RFC 4360)',
  }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableServiceSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ipaddresses: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991, title: 'IP addresses' }), { uniqueItems: true }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  ports: t.Array(t.Integer({ minimum: 1, maximum: 65535, title: 'Ports' })),
  protocol: t.UnionEnum(['tcp', 'udp', 'sctp'], { title: 'Protocol', default: undefined }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtual_machine: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Virtual machine' }), t.Null()]),
  ),
})

export const WritableServiceTemplateSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  ports: t.Array(t.Integer({ minimum: 1, maximum: 65535, title: 'Ports' })),
  protocol: t.UnionEnum(['tcp', 'udp', 'sctp'], { title: 'Protocol', default: undefined }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableSiteSchema = t.Object({
  asns: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  facility: t.Optional(
    t.String({ maxLength: 50, title: 'Facility', description: 'Local facility ID or description' }),
  ),
  group: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Group' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  latitude: t.Optional(
    t.Union([
      t.Number({ format: 'decimal', title: 'Latitude', description: 'GPS coordinate (latitude)' }),
      t.Null(),
    ]),
  ),
  longitude: t.Optional(
    t.Union([
      t.Number({
        format: 'decimal',
        title: 'Longitude',
        description: 'GPS coordinate (longitude)',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  physical_address: t.Optional(t.String({ maxLength: 200, title: 'Physical address' })),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  region: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Region' }), t.Null()]),
  ),
  shipping_address: t.Optional(t.String({ maxLength: 200, title: 'Shipping address' })),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  status: t.Optional(
    t.UnionEnum(['planned', 'staging', 'active', 'decommissioning', 'retired'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  time_zone: t.Optional(t.Union([t.String({ title: 'Time zone' }), t.Null()])),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
})

export const WritableSiteGroupSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableTenantSchema = t.Object({
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Group' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ipaddress_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Ipaddress count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
  vrf_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vrf count', readOnly: true }),
  ),
})

export const WritableTenantGroupSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Tenant count', readOnly: true }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableTokenSchema = t.Object({
  allowed_ips: t.Optional(t.Array(IPNetworkSchema, { default: [] })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  expires: t.Optional(t.Union([t.Date({ title: 'Expires' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  key: t.Optional(t.String({ minLength: 40, maxLength: 40, title: 'Key' })),
  last_used: t.Optional(t.Union([t.Date({ title: 'Last used' }), t.Null()])),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  user: t.Integer({ maximum: 9007199254740991, title: 'User' }),
  write_enabled: t.Optional(
    t.Boolean({
      title: 'Write enabled',
      description: 'Permit create/update/delete operations using this key',
    }),
  ),
})

export const WritableUserSchema = t.Object({
  date_joined: t.Optional(t.Date({ title: 'Date joined' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
  first_name: t.Optional(t.String({ maxLength: 150, title: 'First name' })),
  groups: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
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
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_active: t.Optional(
    t.Boolean({
      title: 'Active',
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    }),
  ),
  is_staff: t.Optional(
    t.Boolean({
      title: 'Staff status',
      description: 'Designates whether the user can log into this admin site.',
    }),
  ),
  last_name: t.Optional(t.String({ maxLength: 150, title: 'Last name' })),
  password: t.String({ minLength: 1, maxLength: 128, title: 'Password' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  username: t.String({
    pattern: '^[\\w.@+-]+$',
    minLength: 1,
    maxLength: 150,
    title: 'Username',
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
})

export const WritableVLANSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Group' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  l2vpn_termination: t.ReadonlyOptional(t.String({ title: 'L2vpn termination', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  role: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Role' }), t.Null()])),
  site: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Site' }), t.Null()])),
  status: t.Optional(
    t.UnionEnum(['active', 'reserved', 'deprecated'], { title: 'Status', default: undefined }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vid: t.Integer({ minimum: 1, maximum: 4094, title: 'ID' }),
})

export const WritableVMInterfaceSchema = t.Object({
  bridge: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Bridge interface' }), t.Null()]),
  ),
  count_fhrp_groups: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Count fhrp groups', readOnly: true }),
  ),
  count_ipaddresses: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Count ipaddresses', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  l2vpn_termination: t.ReadonlyOptional(t.String({ title: 'L2vpn termination', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  mac_address: t.Optional(t.Union([t.String({ title: 'MAC Address' }), t.Null()])),
  mode: t.Optional(
    t.UnionEnum(['access', 'tagged', 'tagged-all'], { title: 'Mode', default: undefined }),
  ),
  mtu: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65536, title: 'MTU' }), t.Null()])),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent interface' }), t.Null()]),
  ),
  tagged_vlans: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991, title: 'Tagged VLANs' }), { uniqueItems: true }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  untagged_vlan: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Untagged VLAN' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  virtual_machine: t.Integer({ maximum: 9007199254740991, title: 'Virtual machine' }),
  vrf: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'VRF' }), t.Null()])),
})

export const WritableVRFSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  enforce_unique: t.Optional(
    t.Boolean({
      title: 'Enforce unique space',
      description: 'Prevent duplicate prefixes/IP addresses within this VRF',
    }),
  ),
  export_targets: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  import_targets: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  ipaddress_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Ipaddress count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  rd: t.Optional(
    t.Union([
      t.String({
        maxLength: 21,
        title: 'Route distinguisher',
        description: 'Unique route distinguisher (as defined in RFC 4364)',
      }),
      t.Null(),
    ]),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableVirtualChassisSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  domain: t.Optional(t.String({ maxLength: 30, title: 'Domain' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  master: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Master' }), t.Null()]),
  ),
  member_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Member count', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableVirtualDeviceContextSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  identifier: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        title: 'Identifier',
        description: 'Numeric identifier unique to the parent device',
      }),
      t.Null(),
    ]),
  ),
  interface_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Interface count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  primary_ip: t.ReadonlyOptional(t.String({ title: 'Primary ip', readOnly: true })),
  primary_ip4: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Primary IPv4' }), t.Null()]),
  ),
  primary_ip6: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Primary IPv6' }), t.Null()]),
  ),
  status: t.UnionEnum(['active', 'planned', 'offline'], { title: 'Status', default: undefined }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const WritableVirtualMachineWithConfigContextSchema = t.Object({
  cluster: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Cluster' }), t.Null()]),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  config_context: t.ReadonlyOptional(t.Object({}, { title: 'Config context', readOnly: true })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device' }), t.Null()]),
  ),
  disk: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Disk (GB)' }), t.Null()]),
  ),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  local_context_data: t.Optional(
    t.Union([t.Object({}, { title: 'Local context data' }), t.Null()]),
  ),
  memory: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Memory (MB)' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  platform: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Platform' }), t.Null()]),
  ),
  primary_ip: t.ReadonlyOptional(t.String({ title: 'Primary ip', readOnly: true })),
  primary_ip4: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Primary IPv4' }), t.Null()]),
  ),
  primary_ip6: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Primary IPv6' }), t.Null()]),
  ),
  role: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Role' }), t.Null()])),
  site: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Site' }), t.Null()])),
  status: t.Optional(
    t.UnionEnum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vcpus: t.Optional(
    t.Union([t.Number({ format: 'decimal', minimum: 0.01, title: 'VCPUs' }), t.Null()]),
  ),
})

export const WritableWirelessLANSchema = t.Object({
  auth_cipher: t.Optional(
    t.UnionEnum(['auto', 'tkip', 'aes'], { title: 'Auth cipher', default: undefined }),
  ),
  auth_psk: t.Optional(t.String({ maxLength: 64, title: 'Pre-shared key' })),
  auth_type: t.Optional(
    t.UnionEnum(['open', 'wep', 'wpa-personal', 'wpa-enterprise'], {
      title: 'Auth Type',
      default: undefined,
    }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  group: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Group' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  ssid: t.String({ minLength: 1, maxLength: 32, title: 'SSID' }),
  status: t.Optional(
    t.UnionEnum(['active', 'reserved', 'disabled', 'deprecated'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  vlan: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'VLAN' }), t.Null()])),
})

export const WritableWirelessLANGroupSchema = t.Object({
  _depth: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'depth', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tags: t.Optional(t.Array(NestedTagSchema)),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  wirelesslan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Wirelesslan count', readOnly: true }),
  ),
})

export const WritableWirelessLinkSchema = t.Object({
  auth_cipher: t.Optional(
    t.UnionEnum(['auto', 'tkip', 'aes'], { title: 'Auth cipher', default: undefined }),
  ),
  auth_psk: t.Optional(t.String({ maxLength: 64, title: 'Pre-shared key' })),
  auth_type: t.Optional(
    t.UnionEnum(['open', 'wep', 'wpa-personal', 'wpa-enterprise'], {
      title: 'Auth Type',
      default: undefined,
    }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Union([t.Date({ title: 'Created', readOnly: true }), t.Null()])),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display: t.ReadonlyOptional(t.String({ title: 'Display', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  interface_a: t.Integer({ maximum: 9007199254740991, title: 'Interface A' }),
  interface_b: t.Integer({ maximum: 9007199254740991, title: 'Interface B' }),
  last_updated: t.ReadonlyOptional(
    t.Union([t.Date({ title: 'Last updated', readOnly: true }), t.Null()]),
  ),
  ssid: t.Optional(t.String({ maxLength: 32, title: 'SSID' })),
  status: t.Optional(
    t.UnionEnum(['connected', 'planned', 'decommissioning'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(NestedTagSchema)),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})
