import { t } from 'elysia'

export const NestedRIRSchema = t.Object(
  {
    aggregate_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Aggregate count', readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Rir' },
)

export const AggregateSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  date_added: t.Optional(t.Union([t.Date({ title: 'Date added' }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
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
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  prefix: t.String({ title: 'Prefix' }),
  rir: NestedRIRSchema,
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const NestedVRFSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
  },
  { title: 'Vrf' },
)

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

export const CableSchema = t.Object({
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 100, title: 'Label' })),
  length: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 32767, title: 'Length' }), t.Null()]),
  ),
  length_unit: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Meters', 'Centimeters', 'Feet', 'Inches'], { default: undefined }),
        value: t.UnionEnum(['m', 'cm', 'ft', 'in'], { default: undefined }),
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
  termination_a: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), { title: 'Termination a', readOnly: true }),
  ),
  termination_a_id: t.Integer({ minimum: 0, maximum: 2147483647, title: 'Termination a id' }),
  termination_a_type: t.String({ title: 'Termination a type' }),
  termination_b: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), { title: 'Termination b', readOnly: true }),
  ),
  termination_b_id: t.Integer({ minimum: 0, maximum: 2147483647, title: 'Termination b id' }),
  termination_b_type: t.String({ title: 'Termination b type' }),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
})

export const NestedProviderSchema = t.Object(
  {
    circuit_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Provider' },
)

export const NestedTenantSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 30, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Tenant' },
)

export const NestedDeviceSchema = t.Object(
  {
    display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.Optional(t.Union([t.String({ maxLength: 64, title: 'Name' }), t.Null()])),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Device' },
)

export const NestedInterfaceSchema = t.Object(
  {
    cable: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, title: 'Cable' }), t.Null()]),
    ),
    connection_status: t.ReadonlyOptional(
      t.Object(
        {
          label: t.UnionEnum(['Not Connected', 'Connected'], { default: undefined }),
          value: t.Union([t.Union([t.Literal(false), t.Literal(true)]), t.Null()]),
        },
        { title: 'Connection status', readOnly: true },
      ),
    ),
    device: t.Optional(NestedDeviceSchema),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Connected endpoint' },
)

export const NestedSiteSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Site' },
)

export const CircuitCircuitTerminationSchema = t.Object(
  {
    connected_endpoint: NestedInterfaceSchema,
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    port_speed: t.Integer({ minimum: 0, maximum: 2147483647, title: 'Port speed (Kbps)' }),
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
  },
  { title: 'Termination a' },
)

export const NestedCircuitTypeSchema = t.Object(
  {
    circuit_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Type' },
)

export const CircuitSchema = t.Object({
  cid: t.String({ minLength: 1, maxLength: 50, title: 'Circuit ID' }),
  comments: t.Optional(t.String({ title: 'Comments' })),
  commit_rate: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 2147483647, title: 'Commit rate (Kbps)' }),
      t.Null(),
    ]),
  ),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  install_date: t.Optional(t.Union([t.Date({ title: 'Date installed' }), t.Null()])),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(NestedTenantSchema),
  termination_a: t.Optional(CircuitCircuitTerminationSchema),
  termination_z: t.Optional(CircuitCircuitTerminationSchema),
  type: NestedCircuitTypeSchema,
})

export const NestedCableSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    label: t.Optional(t.String({ maxLength: 100, title: 'Label' })),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Cable' },
)

export const NestedCircuitSchema = t.Object(
  {
    cid: t.String({ minLength: 1, maxLength: 50, title: 'Circuit ID' }),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Circuit' },
)

export const CircuitTerminationSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  circuit: NestedCircuitSchema,
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['Not Connected', 'Connected'], { default: undefined }),
        value: t.Union([t.Union([t.Literal(false), t.Literal(true)]), t.Null()]),
      },
      { title: 'Connection status', readOnly: true },
    ),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  port_speed: t.Integer({ minimum: 0, maximum: 2147483647, title: 'Port speed (Kbps)' }),
  pp_info: t.Optional(t.String({ maxLength: 100, title: 'Patch panel/port(s)' })),
  site: NestedSiteSchema,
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
  xconnect_id: t.Optional(t.String({ maxLength: 50, title: 'Cross-connect ID' })),
})

export const CircuitTypeSchema = t.Object({
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
})

export const NestedClusterGroupSchema = t.Object({
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const NestedClusterTypeSchema = t.Object(
  {
    cluster_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Type' },
)

export const ClusterSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  group: t.Optional(NestedClusterGroupSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  site: t.Optional(NestedSiteSchema),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(NestedTenantSchema),
  type: NestedClusterTypeSchema,
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
})

export const ClusterGroupSchema = t.Object({
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
})

export const ClusterTypeSchema = t.Object({
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
})

export const NestedClusterSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    virtualmachine_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
    ),
  },
  { title: 'Cluster' },
)

export const NestedPlatformSchema = t.Object(
  {
    device_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    virtualmachine_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
    ),
  },
  { title: 'Platform' },
)

export const NestedRegionSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    site_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
    ),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Parent' },
)

export const NestedDeviceRoleSchema = t.Object(
  {
    device_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    virtualmachine_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
    ),
  },
  { title: 'Device role' },
)

export const NestedTenantGroupSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  tenant_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Tenant count', readOnly: true }),
  ),
  url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
})

export const ConfigContextSchema = t.Object({
  cluster_groups: t.Optional(t.Array(NestedClusterGroupSchema, { uniqueItems: true })),
  clusters: t.Optional(t.Array(NestedClusterSchema, { uniqueItems: true })),
  data: t.String({ title: 'Data' }),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_active: t.Optional(t.Boolean({ title: 'Is active' })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  platforms: t.Optional(t.Array(NestedPlatformSchema, { uniqueItems: true })),
  regions: t.Optional(t.Array(NestedRegionSchema, { uniqueItems: true })),
  roles: t.Optional(t.Array(NestedDeviceRoleSchema, { uniqueItems: true })),
  sites: t.Optional(t.Array(NestedSiteSchema, { uniqueItems: true })),
  tags: t.Optional(t.Array(t.String({ pattern: '^[-a-zA-Z0-9_]+$' }), { uniqueItems: true })),
  tenant_groups: t.Optional(t.Array(NestedTenantGroupSchema, { uniqueItems: true })),
  tenants: t.Optional(t.Array(NestedTenantSchema, { uniqueItems: true })),
  weight: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Weight' })),
})

export const ConsolePortSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['Not Connected', 'Connected'], { default: undefined }),
        value: t.Union([t.Union([t.Literal(false), t.Literal(true)]), t.Null()]),
      },
      { title: 'Connection status', readOnly: true },
    ),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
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
            'USB Type A',
            'USB Type B',
            'USB Type C',
            'USB Mini A',
            'USB Mini B',
            'USB Micro A',
            'USB Micro B',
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
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
})

export const NestedManufacturerSchema = t.Object(
  {
    devicetype_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Devicetype count', readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Manufacturer' },
)

export const NestedDeviceTypeSchema = t.Object(
  {
    device_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
    ),
    display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    manufacturer: t.Optional(NestedManufacturerSchema),
    model: t.String({ minLength: 1, maxLength: 50, title: 'Model' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Device type' },
)

export const ConsolePortTemplateSchema = t.Object({
  device_type: NestedDeviceTypeSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
            'USB Type A',
            'USB Type B',
            'USB Type C',
            'USB Mini A',
            'USB Mini B',
            'USB Micro A',
            'USB Micro B',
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
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
})

export const ConsoleServerPortSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['Not Connected', 'Connected'], { default: undefined }),
        value: t.Union([t.Union([t.Literal(false), t.Literal(true)]), t.Null()]),
      },
      { title: 'Connection status', readOnly: true },
    ),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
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
            'USB Type A',
            'USB Type B',
            'USB Type C',
            'USB Mini A',
            'USB Mini B',
            'USB Micro A',
            'USB Micro B',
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
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
})

export const ConsoleServerPortTemplateSchema = t.Object({
  device_type: NestedDeviceTypeSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
            'USB Type A',
            'USB Type B',
            'USB Type C',
            'USB Mini A',
            'USB Mini B',
            'USB Micro A',
            'USB Micro B',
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
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
})

export const NestedIPAddressSchema = t.Object(
  {
    address: t.String({ title: 'Address', description: 'IPv4 or IPv6 address (with mask)' }),
    family: t.ReadonlyOptional(t.String({ title: 'Family', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Primary ip' },
)

export const NestedRackSchema = t.Object(
  {
    device_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
    ),
    display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Rack' },
)

export const NestedVirtualChassisSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    master: NestedDeviceSchema,
    member_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Member count', readOnly: true }),
    ),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Virtual chassis' },
)

export const DeviceSchema = t.Object({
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
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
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
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  local_context_data: t.Optional(t.Union([t.String({ title: 'Local context data' }), t.Null()])),
  name: t.Optional(t.Union([t.String({ maxLength: 64, title: 'Name' }), t.Null()])),
  parent_device: t.Optional(NestedDeviceSchema),
  platform: t.Optional(NestedPlatformSchema),
  position: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Position (U)',
        description: 'The lowest-numbered unit occupied by the device',
      }),
      t.Null(),
    ]),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(NestedTenantSchema),
  vc_position: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 255, title: 'Vc position' }), t.Null()]),
  ),
  vc_priority: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 255, title: 'Vc priority' }), t.Null()]),
  ),
  virtual_chassis: t.Optional(NestedVirtualChassisSchema),
})

export const DeviceBaySchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  installed_device: t.Optional(NestedDeviceSchema),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const DeviceBayTemplateSchema = t.Object({
  device_type: NestedDeviceTypeSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
})

export const NestedVLANSchema = t.Object(
  {
    display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    vid: t.Integer({ minimum: 1, maximum: 4094, title: 'ID' }),
  },
  { title: 'Untagged vlan' },
)

export const DeviceInterfaceSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['Not Connected', 'Connected'], { default: undefined }),
        value: t.Union([t.Union([t.Literal(false), t.Literal(true)]), t.Null()]),
      },
      { title: 'Connection status', readOnly: true },
    ),
  ),
  count_ipaddresses: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Count ipaddresses', readOnly: true }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  lag: t.Optional(NestedInterfaceSchema),
  mac_address: t.Optional(t.Union([t.String({ title: 'MAC Address' }), t.Null()])),
  mgmt_only: t.Optional(
    t.Boolean({
      title: 'OOB Management',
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
  mtu: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65536, title: 'MTU' }), t.Null()])),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  tagged_vlans: t.Optional(t.Array(NestedVLANSchema, { uniqueItems: true })),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
  untagged_vlan: t.Optional(NestedVLANSchema),
})

export const DeviceNAPALMSchema = t.Object({
  method: t.Record(t.String(), t.String(), { title: 'Method' }),
})

export const DeviceRoleSchema = t.Object({
  color: t.Optional(
    t.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6, title: 'Color' }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
  vm_role: t.Optional(
    t.Boolean({ title: 'VM Role', description: 'Virtual machines may be assigned to this role' }),
  ),
})

export const DeviceTypeSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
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
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  manufacturer: NestedManufacturerSchema,
  model: t.String({ minLength: 1, maxLength: 50, title: 'Model' }),
  part_number: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Part number',
      description: 'Discrete part number (optional)',
    }),
  ),
  rear_image: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Rear image', readOnly: true })),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  subdevice_role: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Parent', 'Child'], { default: undefined }),
        value: t.UnionEnum(['parent', 'child'], { default: undefined }),
      },
      { title: 'Subdevice role' },
    ),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  u_height: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Height (U)' })),
})

export const DeviceWithConfigContextSchema = t.Object({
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
  config_context: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), { title: 'Config context', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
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
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  local_context_data: t.Optional(t.Union([t.String({ title: 'Local context data' }), t.Null()])),
  name: t.Optional(t.Union([t.String({ maxLength: 64, title: 'Name' }), t.Null()])),
  parent_device: t.Optional(NestedDeviceSchema),
  platform: t.Optional(NestedPlatformSchema),
  position: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Position (U)',
        description: 'The lowest-numbered unit occupied by the device',
      }),
      t.Null(),
    ]),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(NestedTenantSchema),
  vc_position: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 255, title: 'Vc position' }), t.Null()]),
  ),
  vc_priority: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 255, title: 'Vc priority' }), t.Null()]),
  ),
  virtual_chassis: t.Optional(NestedVirtualChassisSchema),
})

export const ExportTemplateSchema = t.Object({
  content_type: t.String({ title: 'Content type' }),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  file_extension: t.Optional(
    t.String({
      maxLength: 15,
      title: 'File extension',
      description: 'Extension to append to the rendered filename',
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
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
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
  }),
  template_language: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Django', 'Jinja2'], { default: undefined }),
        value: t.UnionEnum(['django', 'jinja2'], { default: undefined }),
      },
      { title: 'Template language', default: { id: 20, label: 'Jinja2', value: 'jinja2' } },
    ),
  ),
})

export const FrontPortRearPortSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Rear port' },
)

export const FrontPortSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  rear_port: FrontPortRearPortSchema,
  rear_port_position: t.Optional(
    t.Integer({ minimum: 1, maximum: 64, title: 'Rear port position', default: 1 }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
})

export const NestedRearPortTemplateSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Rear port' },
)

export const FrontPortTemplateSchema = t.Object({
  device_type: NestedDeviceTypeSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  rear_port: NestedRearPortTemplateSchema,
  rear_port_position: t.Optional(
    t.Integer({ minimum: 1, maximum: 64, title: 'Rear port position', default: 1 }),
  ),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
})

export const GraphSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  link: t.Optional(t.String({ format: 'uri', maxLength: 200, title: 'Link URL' })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  source: t.String({ minLength: 1, maxLength: 500, title: 'Source URL' }),
  template_language: t.Optional(
    t.UnionEnum(['django', 'jinja2'], { title: 'Template language', default: undefined }),
  ),
  type: t.String({ title: 'Type' }),
  weight: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Weight' })),
})

export const NestedVirtualMachineSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Virtual machine' },
)

export const IPAddressInterfaceSchema = t.Object(
  {
    device: t.Optional(NestedDeviceSchema),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ title: 'Url', readOnly: true })),
    virtual_machine: t.Optional(NestedVirtualMachineSchema),
  },
  { title: 'Interface' },
)

export const IPAddressSchema = t.Object({
  address: t.String({ title: 'Address', description: 'IPv4 or IPv6 address (with mask)' }),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  dns_name: t.Optional(
    t.String({
      pattern: '^[0-9A-Za-z._-]+$',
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
  interface: t.Optional(IPAddressInterfaceSchema),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  nat_inside: t.Optional(NestedIPAddressSchema),
  nat_outside: t.Optional(NestedIPAddressSchema),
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
        label: t.UnionEnum(['Active', 'Reserved', 'Deprecated', 'DHCP'], { default: undefined }),
        value: t.UnionEnum(['active', 'reserved', 'deprecated', 'dhcp'], { default: undefined }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(NestedTenantSchema),
  vrf: t.Optional(NestedVRFSchema),
})

export const ImageAttachmentSchema = t.Object({
  content_type: t.String({ title: 'Content type' }),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  image: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Image', readOnly: true })),
  image_height: t.Integer({ minimum: 0, maximum: 32767, title: 'Image height' }),
  image_width: t.Integer({ minimum: 0, maximum: 32767, title: 'Image width' }),
  name: t.Optional(t.String({ maxLength: 50, title: 'Name' })),
  object_id: t.Integer({ minimum: 0, maximum: 2147483647, title: 'Object id' }),
  parent: t.ReadonlyOptional(t.Record(t.String(), t.String(), { title: 'Parent', readOnly: true })),
})

export const InterfaceConnectionSchema = t.Object({
  connection_status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Not Connected', 'Connected'], { default: undefined }),
        value: t.Union([t.Union([t.Literal(false), t.Literal(true)]), t.Null()]),
      },
      { title: 'Connection status' },
    ),
  ),
  interface_a: t.Optional(NestedInterfaceSchema),
  interface_b: NestedInterfaceSchema,
})

export const InterfaceTemplateSchema = t.Object({
  device_type: NestedDeviceTypeSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  mgmt_only: t.Optional(t.Boolean({ title: 'Management only' })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
})

export const InventoryItemSchema = t.Object({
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
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  discovered: t.Optional(
    t.Boolean({ title: 'Discovered', description: 'This item was automatically discovered' }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  manufacturer: t.Optional(NestedManufacturerSchema),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const ManufacturerSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  devicetype_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Devicetype count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  inventoryitem_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Inventoryitem count', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  platform_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Platform count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
})

export const NestedPowerPanelSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    powerfeed_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Powerfeed count', readOnly: true }),
    ),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Power panel' },
)

export const NestedPowerPortSchema = t.Object(
  {
    cable: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, title: 'Cable' }), t.Null()]),
    ),
    connection_status: t.ReadonlyOptional(
      t.Object(
        {
          label: t.UnionEnum(['Not Connected', 'Connected'], { default: undefined }),
          value: t.Union([t.Union([t.Literal(false), t.Literal(true)]), t.Null()]),
        },
        { title: 'Connection status', readOnly: true },
      ),
    ),
    device: t.Optional(NestedDeviceSchema),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Power port' },
)

export const NestedPowerPortTemplateSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Power port' },
)

export const NestedRackGroupSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    rack_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
    ),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Rack group' },
)

export const NestedRackRoleSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    rack_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
    ),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Role' },
)

export const NestedRoleSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    prefix_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
    ),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    vlan_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
    ),
  },
  { title: 'Role' },
)

export const NestedSecretRoleSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    secret_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Secret count', readOnly: true }),
    ),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
  },
  { title: 'Role' },
)

export const NestedUserSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    username: t.String({
      pattern: '^[\\w.@+-]+$',
      minLength: 1,
      maxLength: 150,
      title: 'Username',
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
  },
  { title: 'User' },
)

export const NestedVLANGroupSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
    url: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Url', readOnly: true })),
    vlan_count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
    ),
  },
  { title: 'Group' },
)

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
    t.Record(t.String(), t.String(), {
      title: 'Changed object',
      description: '\nSerialize a nested representation of the changed object.\n',
      readOnly: true,
    }),
  ),
  changed_object_id: t.Integer({ minimum: 0, maximum: 2147483647, title: 'Changed object id' }),
  changed_object_type: t.ReadonlyOptional(
    t.String({ title: 'Changed object type', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  object_data: t.ReadonlyOptional(t.String({ title: 'Object data', readOnly: true })),
  request_id: t.ReadonlyOptional(t.String({ format: 'uuid', title: 'Request id', readOnly: true })),
  time: t.ReadonlyOptional(t.Date({ title: 'Time', readOnly: true })),
  user: t.Optional(NestedUserSchema),
  user_name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'User name', readOnly: true })),
})

export const PlatformSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  manufacturer: t.Optional(NestedManufacturerSchema),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  napalm_args: t.Optional(
    t.Union([
      t.String({
        title: 'NAPALM arguments',
        description: 'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
      }),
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
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
})

export const PowerFeedSchema = t.Object({
  amperage: t.Optional(t.Integer({ minimum: 1, maximum: 32767, title: 'Amperage' })),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  max_utilization: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      title: 'Max utilization',
      description: 'Maximum permissible draw (percentage)',
    }),
  ),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  phase: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Single phase', 'Three-phase'], { default: undefined }),
        value: t.UnionEnum(['single-phase', 'three-phase'], { default: undefined }),
      },
      { title: 'Phase', default: { id: 1, label: 'Single phase', value: 'single-phase' } },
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
      { title: 'Status', default: { id: 1, label: 'Active', value: 'active' } },
    ),
  ),
  supply: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['AC', 'DC'], { default: undefined }),
        value: t.UnionEnum(['ac', 'dc'], { default: undefined }),
      },
      { title: 'Supply', default: { id: 1, label: 'AC', value: 'ac' } },
    ),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Primary', 'Redundant'], { default: undefined }),
        value: t.UnionEnum(['primary', 'redundant'], { default: undefined }),
      },
      { title: 'Type', default: { id: 1, label: 'Primary', value: 'primary' } },
    ),
  ),
  voltage: t.Optional(t.Integer({ minimum: -32768, maximum: 32767, title: 'Voltage' })),
})

export const PowerOutletSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['Not Connected', 'Connected'], { default: undefined }),
        value: t.Union([t.Union([t.Literal(false), t.Literal(true)]), t.Null()]),
      },
      { title: 'Connection status', readOnly: true },
    ),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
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
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  power_port: t.Optional(NestedPowerPortSchema),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
})

export const PowerOutletTemplateSchema = t.Object({
  device_type: NestedDeviceTypeSchema,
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
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
})

export const PowerPanelSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  powerfeed_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Powerfeed count', readOnly: true }),
  ),
  rack_group: t.Optional(NestedRackGroupSchema),
  site: NestedSiteSchema,
})

export const PowerPortSchema = t.Object({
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
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['Not Connected', 'Connected'], { default: undefined }),
        value: t.Union([t.Union([t.Literal(false), t.Literal(true)]), t.Null()]),
      },
      { title: 'Connection status', readOnly: true },
    ),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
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
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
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
  device_type: NestedDeviceTypeSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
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
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
          ],
          { default: undefined },
        ),
      },
      { title: 'Type' },
    ),
  ),
})

export const PrefixSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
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
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(NestedTenantSchema),
  vlan: t.Optional(NestedVLANSchema),
  vrf: t.Optional(NestedVRFSchema),
})

export const ProviderSchema = t.Object({
  account: t.Optional(t.String({ maxLength: 30, title: 'Account number' })),
  admin_contact: t.Optional(t.String({ title: 'Admin contact' })),
  asn: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 4294967295,
        title: 'ASN',
        description: '32-bit autonomous system number',
      }),
      t.Null(),
    ]),
  ),
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  noc_contact: t.Optional(t.String({ title: 'NOC contact' })),
  portal_url: t.Optional(t.String({ format: 'uri', maxLength: 200, title: 'Portal URL' })),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const RIRSchema = t.Object({
  aggregate_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Aggregate count', readOnly: true }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_private: t.Optional(
    t.Boolean({
      title: 'Private',
      description: 'IP space managed by this RIR is considered private',
    }),
  ),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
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
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  desc_units: t.Optional(
    t.Boolean({ title: 'Descending units', description: 'Units are numbered top-to-bottom' }),
  ),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
  facility_id: t.Optional(
    t.Union([
      t.String({ maxLength: 50, title: 'Facility ID', description: 'Locally-assigned identifier' }),
      t.Null(),
    ]),
  ),
  group: t.Optional(NestedRackGroupSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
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
            'Wall-mounted cabinet',
          ],
          { default: undefined },
        ),
        value: t.UnionEnum(
          ['2-post-frame', '4-post-frame', '4-post-cabinet', 'wall-frame', 'wall-cabinet'],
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

export const RackGroupSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  parent: t.Optional(NestedRackGroupSchema),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  site: NestedSiteSchema,
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
})

export const RackReservationSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  description: t.String({ minLength: 1, maxLength: 200, title: 'Description' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  rack: NestedRackSchema,
  tenant: t.Optional(NestedTenantSchema),
  units: t.Array(t.Integer({ minimum: 0, maximum: 32767, title: 'Units' })),
  user: NestedUserSchema,
})

export const RackRoleSchema = t.Object({
  color: t.Optional(
    t.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6, title: 'Color' }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
})

export const RackUnitSchema = t.Object({
  device: t.Optional(NestedDeviceSchema),
  face: t.ReadonlyOptional(
    t.Object(
      {
        label: t.UnionEnum(['Front', 'Rear'], { default: undefined }),
        value: t.UnionEnum(['front', 'rear'], { default: undefined }),
      },
      { title: 'Face', readOnly: true },
    ),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'Id', readOnly: true })),
  name: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Name', readOnly: true })),
})

export const RearPortSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: NestedDeviceSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  positions: t.Optional(t.Integer({ minimum: 1, maximum: 64, title: 'Positions' })),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
})

export const RearPortTemplateSchema = t.Object({
  device_type: NestedDeviceTypeSchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  positions: t.Optional(t.Integer({ minimum: 1, maximum: 64, title: 'Positions' })),
  type: t.Object(
    {
      label: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      value: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    },
    { title: 'Type' },
  ),
})

export const RegionSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  parent: t.Optional(NestedRegionSchema),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
})

export const RoleSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
  weight: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Weight' })),
})

export const SecretSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  device: NestedDeviceSchema,
  hash: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Hash', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.Optional(t.String({ maxLength: 100, title: 'Name' })),
  plaintext: t.String({ minLength: 1, title: 'Plaintext' }),
  role: NestedSecretRoleSchema,
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const SecretRoleSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  secret_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Secret count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
})

export const ServiceSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Optional(NestedDeviceSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ipaddresses: t.Optional(t.Array(NestedIPAddressSchema, { uniqueItems: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 30, title: 'Name' }),
  port: t.Integer({ minimum: 1, maximum: 65535, title: 'Port number' }),
  protocol: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['TCP', 'UDP'], { default: undefined }),
        value: t.UnionEnum(['tcp', 'udp'], { default: undefined }),
      },
      { title: 'Protocol' },
    ),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  virtual_machine: t.Optional(NestedVirtualMachineSchema),
})

export const SiteSchema = t.Object({
  asn: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 4294967295,
        title: 'ASN',
        description: '32-bit autonomous system number',
      }),
      t.Null(),
    ]),
  ),
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  contact_email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Contact E-mail' })),
  contact_name: t.Optional(t.String({ maxLength: 50, title: 'Contact name' })),
  contact_phone: t.Optional(t.String({ maxLength: 20, title: 'Contact phone' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  facility: t.Optional(
    t.String({ maxLength: 50, title: 'Facility', description: 'Local facility ID or description' }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  latitude: t.Optional(
    t.Union([t.String({ title: 'Latitude', description: 'GPS coordinate (latitude)' }), t.Null()]),
  ),
  longitude: t.Optional(
    t.Union([
      t.String({ title: 'Longitude', description: 'GPS coordinate (longitude)' }),
      t.Null(),
    ]),
  ),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  physical_address: t.Optional(t.String({ maxLength: 200, title: 'Physical address' })),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  region: t.Optional(NestedRegionSchema),
  shipping_address: t.Optional(t.String({ maxLength: 200, title: 'Shipping address' })),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  status: t.Optional(
    t.Object(
      {
        label: t.UnionEnum(['Active', 'Planned', 'Retired'], { default: undefined }),
        value: t.UnionEnum(['active', 'planned', 'retired'], { default: undefined }),
      },
      { title: 'Status' },
    ),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(NestedTenantSchema),
  time_zone: t.Optional(t.String({ title: 'Time zone' })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
})

export const TagSchema = t.Object({
  color: t.Optional(
    t.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6, title: 'Color' }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100, title: 'Slug' }),
  tagged_items: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Tagged items', readOnly: true }),
  ),
})

export const TenantSchema = t.Object({
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  group: t.Optional(NestedTenantGroupSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ipaddress_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Ipaddress count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 30, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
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
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  parent: t.Optional(NestedTenantGroupSchema),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  tenant_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Tenant count', readOnly: true }),
  ),
})

export const VLANSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
  group: t.Optional(NestedVLANGroupSchema),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(NestedTenantSchema),
  vid: t.Integer({ minimum: 1, maximum: 4094, title: 'ID' }),
})

export const VLANGroupSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  site: t.Optional(NestedSiteSchema),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
})

export const VRFSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
  enforce_unique: t.Optional(
    t.Boolean({
      title: 'Enforce unique space',
      description: 'Prevent duplicate prefixes/IP addresses within this VRF',
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ipaddress_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Ipaddress count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(NestedTenantSchema),
})

export const VirtualChassisSchema = t.Object({
  domain: t.Optional(t.String({ maxLength: 30, title: 'Domain' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  master: NestedDeviceSchema,
  member_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Member count', readOnly: true }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const VirtualMachineInterfaceSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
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
  tagged_vlans: t.Optional(t.Array(NestedVLANSchema, { uniqueItems: true })),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.Optional(
    t.Object(
      { label: t.Literal('Virtual'), value: t.Literal('virtual') },
      { title: 'Type', default: { label: 'Virtual', value: 'virtual' } },
    ),
  ),
  untagged_vlan: t.Optional(NestedVLANSchema),
  virtual_machine: NestedVirtualMachineSchema,
})

export const VirtualMachineWithConfigContextSchema = t.Object({
  cluster: NestedClusterSchema,
  comments: t.Optional(t.String({ title: 'Comments' })),
  config_context: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), { title: 'Config context', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  disk: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Disk (GB)' }), t.Null()]),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  local_context_data: t.Optional(t.Union([t.String({ title: 'Local context data' }), t.Null()])),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(NestedTenantSchema),
  vcpus: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 32767, title: 'VCPUs' }), t.Null()])),
})

export const WritableAggregateSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  date_added: t.Optional(t.Union([t.Date({ title: 'Date added' }), t.Null()])),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  family: t.ReadonlyOptional(t.String({ title: 'Family', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  prefix: t.String({ title: 'Prefix' }),
  rir: t.Integer({ maximum: 9007199254740991, title: 'RIR' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const WritableAvailableIPSchema = t.Object({
  address: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Address', readOnly: true })),
  family: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Family', readOnly: true }),
  ),
})

export const WritableCableSchema = t.Object({
  color: t.Optional(t.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6, title: 'Color' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  label: t.Optional(t.String({ maxLength: 100, title: 'Label' })),
  length: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 32767, title: 'Length' }), t.Null()]),
  ),
  length_unit: t.Optional(
    t.UnionEnum(['m', 'cm', 'ft', 'in'], { title: 'Length unit', default: undefined }),
  ),
  status: t.Optional(
    t.UnionEnum(['connected', 'planned', 'decommissioning'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  termination_a: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), { title: 'Termination a', readOnly: true }),
  ),
  termination_a_id: t.Integer({ minimum: 0, maximum: 2147483647, title: 'Termination a id' }),
  termination_a_type: t.String({ title: 'Termination a type' }),
  termination_b: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), { title: 'Termination b', readOnly: true }),
  ),
  termination_b_id: t.Integer({ minimum: 0, maximum: 2147483647, title: 'Termination b id' }),
  termination_b_type: t.String({ title: 'Termination b type' }),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
})

export const WritableCircuitSchema = t.Object({
  cid: t.String({ minLength: 1, maxLength: 50, title: 'Circuit ID' }),
  comments: t.Optional(t.String({ title: 'Comments' })),
  commit_rate: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 2147483647, title: 'Commit rate (Kbps)' }),
      t.Null(),
    ]),
  ),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  install_date: t.Optional(t.Union([t.Date({ title: 'Date installed' }), t.Null()])),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  provider: t.Integer({ maximum: 9007199254740991, title: 'Provider' }),
  status: t.Optional(
    t.UnionEnum(
      ['planned', 'provisioning', 'active', 'offline', 'deprovisioning', 'decommissioned'],
      { title: 'Status', default: undefined },
    ),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  termination_a: t.ReadonlyOptional(t.String({ title: 'Termination a', readOnly: true })),
  termination_z: t.ReadonlyOptional(t.String({ title: 'Termination z', readOnly: true })),
  type: t.Integer({ maximum: 9007199254740991, title: 'Type' }),
})

export const WritableCircuitTerminationSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  circuit: t.Integer({ maximum: 9007199254740991, title: 'Circuit' }),
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], { title: 'Connection status' }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  port_speed: t.Integer({ minimum: 0, maximum: 2147483647, title: 'Port speed (Kbps)' }),
  pp_info: t.Optional(t.String({ maxLength: 100, title: 'Patch panel/port(s)' })),
  site: t.Integer({ maximum: 9007199254740991, title: 'Site' }),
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
  xconnect_id: t.Optional(t.String({ maxLength: 50, title: 'Cross-connect ID' })),
})

export const WritableClusterSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  group: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Group' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  site: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Site' }), t.Null()])),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  type: t.Integer({ maximum: 9007199254740991, title: 'Type' }),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
})

export const WritableConfigContextSchema = t.Object({
  cluster_groups: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  clusters: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  data: t.String({ title: 'Data' }),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_active: t.Optional(t.Boolean({ title: 'Is active' })),
  name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
  platforms: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  regions: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  roles: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  sites: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  tags: t.Optional(t.Array(t.String({ pattern: '^[-a-zA-Z0-9_]+$' }), { uniqueItems: true })),
  tenant_groups: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  tenants: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { uniqueItems: true })),
  weight: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Weight' })),
})

export const WritableConsolePortSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], { title: 'Connection status' }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', description: 'Physical port type', default: undefined },
    ),
  ),
})

export const WritableConsolePortTemplateSchema = t.Object({
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
})

export const WritableConsoleServerPortSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], { title: 'Connection status' }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', description: 'Physical port type', default: undefined },
    ),
  ),
})

export const WritableConsoleServerPortTemplateSchema = t.Object({
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
})

export const WritableDeviceBaySchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  installed_device: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Installed device' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const WritableDeviceBayTemplateSchema = t.Object({
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
})

export const WritableDeviceInterfaceSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], { title: 'Connection status' }),
  ),
  count_ipaddresses: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Count ipaddresses', readOnly: true }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  lag: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent LAG' }), t.Null()]),
  ),
  mac_address: t.Optional(t.Union([t.String({ title: 'MAC Address' }), t.Null()])),
  mgmt_only: t.Optional(
    t.Boolean({
      title: 'OOB Management',
      description: 'This interface is used only for out-of-band management',
    }),
  ),
  mode: t.Optional(
    t.UnionEnum(['access', 'tagged', 'tagged-all'], { title: 'Mode', default: undefined }),
  ),
  mtu: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65536, title: 'MTU' }), t.Null()])),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  tagged_vlans: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991, title: 'Tagged VLANs' }), { uniqueItems: true }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
  untagged_vlan: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Untagged VLAN' }), t.Null()]),
  ),
})

export const WritableDeviceTypeSchema = t.Object({
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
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
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  manufacturer: t.Integer({ maximum: 9007199254740991, title: 'Manufacturer' }),
  model: t.String({ minLength: 1, maxLength: 50, title: 'Model' }),
  part_number: t.Optional(
    t.String({
      maxLength: 50,
      title: 'Part number',
      description: 'Discrete part number (optional)',
    }),
  ),
  rear_image: t.ReadonlyOptional(t.String({ format: 'uri', title: 'Rear image', readOnly: true })),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  subdevice_role: t.Optional(
    t.UnionEnum(['parent', 'child'], {
      title: 'Parent/child status',
      description:
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  u_height: t.Optional(t.Integer({ minimum: 0, maximum: 32767, title: 'Height (U)' })),
})

export const WritableDeviceWithConfigContextSchema = t.Object({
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
  config_context: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), { title: 'Config context', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  device_role: t.Integer({ maximum: 9007199254740991, title: 'Device role' }),
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
  face: t.Optional(t.UnionEnum(['front', 'rear'], { title: 'Rack face', default: undefined })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  local_context_data: t.Optional(t.Union([t.String({ title: 'Local context data' }), t.Null()])),
  name: t.Optional(t.Union([t.String({ maxLength: 64, title: 'Name' }), t.Null()])),
  parent_device: t.Optional(NestedDeviceSchema),
  platform: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Platform' }), t.Null()]),
  ),
  position: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 32767,
        title: 'Position (U)',
        description: 'The lowest-numbered unit occupied by the device',
      }),
      t.Null(),
    ]),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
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

export const WritableExportTemplateSchema = t.Object({
  content_type: t.String({ title: 'Content type' }),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  file_extension: t.Optional(
    t.String({
      maxLength: 15,
      title: 'File extension',
      description: 'Extension to append to the rendered filename',
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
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
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
  }),
  template_language: t.Optional(
    t.UnionEnum(['django', 'jinja2'], { title: 'Template language', default: undefined }),
  ),
})

export const WritableFrontPortSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  rear_port: t.Integer({ maximum: 9007199254740991, title: 'Rear port' }),
  rear_port_position: t.Optional(
    t.Integer({ minimum: 1, maximum: 64, title: 'Rear port position', default: 1 }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
})

export const WritableFrontPortTemplateSchema = t.Object({
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  rear_port: t.Integer({ maximum: 9007199254740991, title: 'Rear port' }),
  rear_port_position: t.Optional(
    t.Integer({ minimum: 1, maximum: 64, title: 'Rear port position', default: 1 }),
  ),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
})

export const WritableIPAddressSchema = t.Object({
  address: t.String({ title: 'Address', description: 'IPv4 or IPv6 address (with mask)' }),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  dns_name: t.Optional(
    t.String({
      pattern: '^[0-9A-Za-z._-]+$',
      maxLength: 255,
      title: 'DNS Name',
      description: 'Hostname or FQDN (not case-sensitive)',
    }),
  ),
  family: t.ReadonlyOptional(t.String({ title: 'Family', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  interface: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Interface' }), t.Null()]),
  ),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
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
  nat_outside: t.Integer({ maximum: 9007199254740991, title: 'Nat outside' }),
  role: t.Optional(
    t.UnionEnum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'], {
      title: 'Role',
      description: 'The functional role of this IP',
      default: undefined,
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['active', 'reserved', 'deprecated', 'dhcp'], {
      title: 'Status',
      description: 'The operational status of this IP',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  vrf: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'VRF' }), t.Null()])),
})

export const WritableInterfaceTemplateSchema = t.Object({
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  mgmt_only: t.Optional(t.Boolean({ title: 'Management only' })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
})

export const WritableInventoryItemSchema = t.Object({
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
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  discovered: t.Optional(
    t.Boolean({ title: 'Discovered', description: 'This item was automatically discovered' }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  manufacturer: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Manufacturer' }), t.Null()]),
  ),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
  serial: t.Optional(t.String({ maxLength: 50, title: 'Serial number' })),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const WritablePlatformSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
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
      t.String({
        title: 'NAPALM arguments',
        description: 'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
      }),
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
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
})

export const WritablePowerFeedSchema = t.Object({
  amperage: t.Optional(t.Integer({ minimum: 1, maximum: 32767, title: 'Amperage' })),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  max_utilization: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      title: 'Max utilization',
      description: 'Maximum permissible draw (percentage)',
    }),
  ),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.Optional(t.UnionEnum(['primary', 'redundant'], { title: 'Type', default: undefined })),
  voltage: t.Optional(t.Integer({ minimum: -32768, maximum: 32767, title: 'Voltage' })),
})

export const WritablePowerOutletSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], { title: 'Connection status' }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  feed_leg: t.Optional(
    t.UnionEnum(['A', 'B', 'C'], {
      title: 'Feed leg',
      description: 'Phase (for three-phase feeds)',
      default: undefined,
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  power_port: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Power port' }), t.Null()]),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', description: 'Physical port type', default: undefined },
    ),
  ),
})

export const WritablePowerOutletTemplateSchema = t.Object({
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  feed_leg: t.Optional(
    t.UnionEnum(['A', 'B', 'C'], {
      title: 'Feed leg',
      description: 'Phase (for three-phase feeds)',
      default: undefined,
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
})

export const WritablePowerPanelSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  powerfeed_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Powerfeed count', readOnly: true }),
  ),
  rack_group: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Rack group' }), t.Null()]),
  ),
  site: t.Integer({ maximum: 9007199254740991, title: 'Site' }),
})

export const WritablePowerPortSchema = t.Object({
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
  connected_endpoint: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), {
      title: 'Connected endpoint',
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: t.ReadonlyOptional(
    t.String({ title: 'Connected endpoint type', readOnly: true }),
  ),
  connection_status: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], { title: 'Connection status' }),
  ),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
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
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', description: 'Physical port type', default: undefined },
    ),
  ),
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
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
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
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { title: 'Type', default: undefined },
    ),
  ),
})

export const WritablePrefixSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  family: t.ReadonlyOptional(t.String({ title: 'Family', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  is_pool: t.Optional(
    t.Boolean({
      title: 'Is a pool',
      description: 'All IP addresses within this prefix are considered usable',
    }),
  ),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  vlan: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'VLAN' }), t.Null()])),
  vrf: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'VRF' }), t.Null()])),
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
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  desc_units: t.Optional(
    t.Boolean({ title: 'Descending units', description: 'Units are numbered top-to-bottom' }),
  ),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
  facility_id: t.Optional(
    t.Union([
      t.String({ maxLength: 50, title: 'Facility ID', description: 'Locally-assigned identifier' }),
      t.Null(),
    ]),
  ),
  group: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, title: 'Group', description: 'Assigned group' }),
      t.Null(),
    ]),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  type: t.Optional(
    t.UnionEnum(['2-post-frame', '4-post-frame', '4-post-cabinet', 'wall-frame', 'wall-cabinet'], {
      title: 'Type',
      default: undefined,
    }),
  ),
  u_height: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      title: 'Height (U)',
      description: 'Height in rack units',
    }),
  ),
  width: t.Optional(
    t.UnionEnum([10, 19, 21, 23], {
      title: 'Width',
      description: 'Rail-to-rail width',
      default: undefined,
    }),
  ),
})

export const WritableRackGroupSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  site: t.Integer({ maximum: 9007199254740991, title: 'Site' }),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
})

export const WritableRackReservationSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  description: t.String({ minLength: 1, maxLength: 200, title: 'Description' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  rack: t.Integer({ maximum: 9007199254740991, title: 'Rack' }),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  units: t.Array(t.Integer({ minimum: 0, maximum: 32767, title: 'Units' })),
  user: t.Integer({ maximum: 9007199254740991, title: 'User' }),
})

export const WritableRearPortSchema = t.Object({
  cable: t.Optional(NestedCableSchema),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  positions: t.Optional(t.Integer({ minimum: 1, maximum: 64, title: 'Positions' })),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
})

export const WritableRearPortTemplateSchema = t.Object({
  device_type: t.Integer({ maximum: 9007199254740991, title: 'Device type' }),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  positions: t.Optional(t.Integer({ minimum: 1, maximum: 64, title: 'Positions' })),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
})

export const WritableRegionSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
})

export const WritableSecretSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  device: t.Integer({ maximum: 9007199254740991, title: 'Device' }),
  hash: t.ReadonlyOptional(t.String({ minLength: 1, title: 'Hash', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.Optional(t.String({ maxLength: 100, title: 'Name' })),
  plaintext: t.String({ minLength: 1, title: 'Plaintext' }),
  role: t.Integer({ maximum: 9007199254740991, title: 'Role' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const WritableServiceSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Device' }), t.Null()]),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ipaddresses: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991, title: 'IP addresses' }), { uniqueItems: true }),
  ),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 30, title: 'Name' }),
  port: t.Integer({ minimum: 1, maximum: 65535, title: 'Port number' }),
  protocol: t.UnionEnum(['tcp', 'udp'], { title: 'Protocol', default: undefined }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  virtual_machine: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Virtual machine' }), t.Null()]),
  ),
})

export const WritableSiteSchema = t.Object({
  asn: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 4294967295,
        title: 'ASN',
        description: '32-bit autonomous system number',
      }),
      t.Null(),
    ]),
  ),
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  contact_email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Contact E-mail' })),
  contact_name: t.Optional(t.String({ maxLength: 50, title: 'Contact name' })),
  contact_phone: t.Optional(t.String({ maxLength: 20, title: 'Contact phone' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  facility: t.Optional(
    t.String({ maxLength: 50, title: 'Facility', description: 'Local facility ID or description' }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  latitude: t.Optional(
    t.Union([t.String({ title: 'Latitude', description: 'GPS coordinate (latitude)' }), t.Null()]),
  ),
  longitude: t.Optional(
    t.Union([
      t.String({ title: 'Longitude', description: 'GPS coordinate (longitude)' }),
      t.Null(),
    ]),
  ),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  status: t.Optional(
    t.UnionEnum(['active', 'planned', 'retired'], { title: 'Status', default: undefined }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  time_zone: t.Optional(t.String({ title: 'Time zone' })),
  virtualmachine_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Virtualmachine count', readOnly: true }),
  ),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
})

export const WritableTenantSchema = t.Object({
  circuit_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Circuit count', readOnly: true }),
  ),
  cluster_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Cluster count', readOnly: true }),
  ),
  comments: t.Optional(t.String({ title: 'Comments' })),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  device_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Device count', readOnly: true }),
  ),
  group: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Group' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ipaddress_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Ipaddress count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 30, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  rack_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Rack count', readOnly: true }),
  ),
  site_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Site count', readOnly: true }),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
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
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  parent: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Parent' }), t.Null()]),
  ),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  tenant_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Tenant count', readOnly: true }),
  ),
})

export const WritableVLANSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
  group: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Group' }), t.Null()])),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  prefix_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Prefix count', readOnly: true }),
  ),
  role: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Role' }), t.Null()])),
  site: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Site' }), t.Null()])),
  status: t.Optional(
    t.UnionEnum(['active', 'reserved', 'deprecated'], { title: 'Status', default: undefined }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  vid: t.Integer({ minimum: 1, maximum: 4094, title: 'ID' }),
})

export const WritableVLANGroupSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
  site: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, title: 'Site' }), t.Null()])),
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50, title: 'Slug' }),
  vlan_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Vlan count', readOnly: true }),
  ),
})

export const WritableVRFSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  display_name: t.ReadonlyOptional(t.String({ title: 'Display name', readOnly: true })),
  enforce_unique: t.Optional(
    t.Boolean({
      title: 'Enforce unique space',
      description: 'Prevent duplicate prefixes/IP addresses within this VRF',
    }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  ipaddress_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Ipaddress count', readOnly: true }),
  ),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  name: t.String({ minLength: 1, maxLength: 50, title: 'Name' }),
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
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
})

export const WritableVirtualChassisSchema = t.Object({
  domain: t.Optional(t.String({ maxLength: 30, title: 'Domain' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  master: t.Integer({ maximum: 9007199254740991, title: 'Master' }),
  member_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Member count', readOnly: true }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const WritableVirtualMachineInterfaceSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 200, title: 'Description' })),
  enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  mac_address: t.Optional(t.Union([t.String({ title: 'MAC Address' }), t.Null()])),
  mode: t.Optional(
    t.UnionEnum(['access', 'tagged', 'tagged-all'], { title: 'Mode', default: undefined }),
  ),
  mtu: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65536, title: 'MTU' }), t.Null()])),
  name: t.String({ minLength: 1, maxLength: 64, title: 'Name' }),
  tagged_vlans: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991, title: 'Tagged VLANs' }), { uniqueItems: true }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  type: t.UnionEnum(
    [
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
    ],
    { title: 'Type', default: undefined },
  ),
  untagged_vlan: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Untagged VLAN' }), t.Null()]),
  ),
  virtual_machine: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Virtual machine' }), t.Null()]),
  ),
})

export const WritableVirtualMachineWithConfigContextSchema = t.Object({
  cluster: t.Integer({ maximum: 9007199254740991, title: 'Cluster' }),
  comments: t.Optional(t.String({ title: 'Comments' })),
  config_context: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), { title: 'Config context', readOnly: true }),
  ),
  created: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
  custom_fields: t.Optional(t.Object({}, { title: 'Custom fields', default: {} })),
  disk: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, title: 'Disk (GB)' }), t.Null()]),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  last_updated: t.ReadonlyOptional(t.Date({ title: 'Last updated', readOnly: true })),
  local_context_data: t.Optional(t.Union([t.String({ title: 'Local context data' }), t.Null()])),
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
  site: t.ReadonlyOptional(t.String({ title: 'Site', readOnly: true })),
  status: t.Optional(
    t.UnionEnum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'], {
      title: 'Status',
      default: undefined,
    }),
  ),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }))),
  tenant: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Tenant' }), t.Null()]),
  ),
  vcpus: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 32767, title: 'VCPUs' }), t.Null()])),
})
