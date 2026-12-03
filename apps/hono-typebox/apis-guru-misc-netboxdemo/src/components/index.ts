import { Type, type Static } from 'typebox'

export const NestedRIRSchema = Type.Object({
  aggregate_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedRIR = Static<typeof NestedRIRSchema>

export const AggregateSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  date_added: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
  description: Type.Optional(Type.String({ maxLength: 200 })),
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
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  prefix: Type.String(),
  rir: NestedRIRSchema,
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type Aggregate = Static<typeof AggregateSchema>

export const NestedVRFSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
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
})

export type NestedVRF = Static<typeof NestedVRFSchema>

export const AvailableIPSchema = Type.Object({
  address: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
  family: Type.Optional(Type.Integer({ readOnly: true })),
  vrf: Type.Optional(NestedVRFSchema),
})

export type AvailableIP = Static<typeof AvailableIPSchema>

export const AvailablePrefixSchema = Type.Object({
  family: Type.Optional(Type.Integer({ readOnly: true })),
  prefix: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
  vrf: Type.Optional(NestedVRFSchema),
})

export type AvailablePrefix = Static<typeof AvailablePrefixSchema>

export const CableSchema = Type.Object({
  color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  label: Type.Optional(Type.String({ maxLength: 100 })),
  length: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()])),
  length_unit: Type.Optional(
    Type.Object({
      label: Type.Union([
        Type.Literal('Meters'),
        Type.Literal('Centimeters'),
        Type.Literal('Feet'),
        Type.Literal('Inches'),
      ]),
      value: Type.Union([
        Type.Literal('m'),
        Type.Literal('cm'),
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
  termination_a: Type.Optional(Type.Record(Type.String(), Type.String(), { readOnly: true })),
  termination_a_id: Type.Integer({ minimum: 0, maximum: 2147483647 }),
  termination_a_type: Type.String(),
  termination_b: Type.Optional(Type.Record(Type.String(), Type.String(), { readOnly: true })),
  termination_b_id: Type.Integer({ minimum: 0, maximum: 2147483647 }),
  termination_b_type: Type.String(),
  type: Type.Optional(
    Type.Union([
      Type.Literal('cat3'),
      Type.Literal('cat5'),
      Type.Literal('cat5e'),
      Type.Literal('cat6'),
      Type.Literal('cat6a'),
      Type.Literal('cat7'),
      Type.Literal('dac-active'),
      Type.Literal('dac-passive'),
      Type.Literal('mrj21-trunk'),
      Type.Literal('coaxial'),
      Type.Literal('mmf'),
      Type.Literal('mmf-om1'),
      Type.Literal('mmf-om2'),
      Type.Literal('mmf-om3'),
      Type.Literal('mmf-om4'),
      Type.Literal('smf'),
      Type.Literal('smf-os1'),
      Type.Literal('smf-os2'),
      Type.Literal('aoc'),
      Type.Literal('power'),
    ]),
  ),
})

export type Cable = Static<typeof CableSchema>

export const NestedProviderSchema = Type.Object({
  circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedProvider = Static<typeof NestedProviderSchema>

export const NestedTenantSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 30 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedTenant = Static<typeof NestedTenantSchema>

export const NestedDeviceSchema = Type.Object({
  display_name: Type.Optional(Type.String({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedDevice = Static<typeof NestedDeviceSchema>

export const NestedInterfaceSchema = Type.Object({
  cable: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  connection_status: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Not Connected'), Type.Literal('Connected')]),
        value: Type.Union([Type.Union([Type.Literal(false), Type.Literal(true)]), Type.Null()]),
      },
      { readOnly: true },
    ),
  ),
  device: Type.Optional(NestedDeviceSchema),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedInterface = Static<typeof NestedInterfaceSchema>

export const NestedSiteSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedSite = Static<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = Type.Object({
  connected_endpoint: NestedInterfaceSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  port_speed: Type.Integer({ minimum: 0, maximum: 2147483647 }),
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
})

export type CircuitCircuitTermination = Static<typeof CircuitCircuitTerminationSchema>

export const NestedCircuitTypeSchema = Type.Object({
  circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedCircuitType = Static<typeof NestedCircuitTypeSchema>

export const CircuitSchema = Type.Object({
  cid: Type.String({ minLength: 1, maxLength: 50 }),
  comments: Type.Optional(Type.String()),
  commit_rate: Type.Optional(
    Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
  ),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  install_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
  termination_a: Type.Optional(CircuitCircuitTerminationSchema),
  termination_z: Type.Optional(CircuitCircuitTerminationSchema),
  type: NestedCircuitTypeSchema,
})

export type Circuit = Static<typeof CircuitSchema>

export const NestedCableSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  label: Type.Optional(Type.String({ maxLength: 100 })),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedCable = Static<typeof NestedCableSchema>

export const NestedCircuitSchema = Type.Object({
  cid: Type.String({ minLength: 1, maxLength: 50 }),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedCircuit = Static<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  circuit: NestedCircuitSchema,
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Not Connected'), Type.Literal('Connected')]),
        value: Type.Union([Type.Union([Type.Literal(false), Type.Literal(true)]), Type.Null()]),
      },
      { readOnly: true },
    ),
  ),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  port_speed: Type.Integer({ minimum: 0, maximum: 2147483647 }),
  pp_info: Type.Optional(Type.String({ maxLength: 100 })),
  site: NestedSiteSchema,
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
  xconnect_id: Type.Optional(Type.String({ maxLength: 50 })),
})

export type CircuitTermination = Static<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = Type.Object({
  circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type CircuitType = Static<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = Type.Object({
  cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedClusterGroup = Static<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = Type.Object({
  cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedClusterType = Static<typeof NestedClusterTypeSchema>

export const ClusterSchema = Type.Object({
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  group: Type.Optional(NestedClusterGroupSchema),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  site: Type.Optional(NestedSiteSchema),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
  type: NestedClusterTypeSchema,
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type Cluster = Static<typeof ClusterSchema>

export const ClusterGroupSchema = Type.Object({
  cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type ClusterGroup = Static<typeof ClusterGroupSchema>

export const ClusterTypeSchema = Type.Object({
  cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type ClusterType = Static<typeof ClusterTypeSchema>

export const NestedClusterSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type NestedCluster = Static<typeof NestedClusterSchema>

export const NestedPlatformSchema = Type.Object({
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type NestedPlatform = Static<typeof NestedPlatformSchema>

export const NestedRegionSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  site_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedRegion = Static<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = Type.Object({
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type NestedDeviceRole = Static<typeof NestedDeviceRoleSchema>

export const NestedTenantGroupSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  tenant_count: Type.Optional(Type.Integer({ readOnly: true })),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedTenantGroup = Static<typeof NestedTenantGroupSchema>

export const ConfigContextSchema = Type.Object({
  cluster_groups: Type.Optional(Type.Array(NestedClusterGroupSchema, { uniqueItems: true })),
  clusters: Type.Optional(Type.Array(NestedClusterSchema, { uniqueItems: true })),
  data: Type.String(),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  is_active: Type.Optional(Type.Boolean()),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  platforms: Type.Optional(Type.Array(NestedPlatformSchema, { uniqueItems: true })),
  regions: Type.Optional(Type.Array(NestedRegionSchema, { uniqueItems: true })),
  roles: Type.Optional(Type.Array(NestedDeviceRoleSchema, { uniqueItems: true })),
  sites: Type.Optional(Type.Array(NestedSiteSchema, { uniqueItems: true })),
  tags: Type.Optional(
    Type.Array(Type.String({ pattern: '^[-a-zA-Z0-9_]+$' }), { uniqueItems: true }),
  ),
  tenant_groups: Type.Optional(Type.Array(NestedTenantGroupSchema, { uniqueItems: true })),
  tenants: Type.Optional(Type.Array(NestedTenantSchema, { uniqueItems: true })),
  weight: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
})

export type ConfigContext = Static<typeof ConfigContextSchema>

export const ConsolePortSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Not Connected'), Type.Literal('Connected')]),
        value: Type.Union([Type.Union([Type.Literal(false), Type.Literal(true)]), Type.Null()]),
      },
      { readOnly: true },
    ),
  ),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: NestedDeviceSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(
    Type.Object({
      label: Type.Union([
        Type.Literal('DE-9'),
        Type.Literal('DB-25'),
        Type.Literal('RJ-11'),
        Type.Literal('RJ-12'),
        Type.Literal('RJ-45'),
        Type.Literal('USB Type A'),
        Type.Literal('USB Type B'),
        Type.Literal('USB Type C'),
        Type.Literal('USB Mini A'),
        Type.Literal('USB Mini B'),
        Type.Literal('USB Micro A'),
        Type.Literal('USB Micro B'),
        Type.Literal('Other'),
      ]),
      value: Type.Union([
        Type.Literal('de-9'),
        Type.Literal('db-25'),
        Type.Literal('rj-11'),
        Type.Literal('rj-12'),
        Type.Literal('rj-45'),
        Type.Literal('usb-a'),
        Type.Literal('usb-b'),
        Type.Literal('usb-c'),
        Type.Literal('usb-mini-a'),
        Type.Literal('usb-mini-b'),
        Type.Literal('usb-micro-a'),
        Type.Literal('usb-micro-b'),
        Type.Literal('other'),
      ]),
    }),
  ),
})

export type ConsolePort = Static<typeof ConsolePortSchema>

export const NestedManufacturerSchema = Type.Object({
  devicetype_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedManufacturer = Static<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = Type.Object({
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  manufacturer: Type.Optional(NestedManufacturerSchema),
  model: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedDeviceType = Static<typeof NestedDeviceTypeSchema>

export const ConsolePortTemplateSchema = Type.Object({
  device_type: NestedDeviceTypeSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  type: Type.Optional(
    Type.Object({
      label: Type.Union([
        Type.Literal('DE-9'),
        Type.Literal('DB-25'),
        Type.Literal('RJ-11'),
        Type.Literal('RJ-12'),
        Type.Literal('RJ-45'),
        Type.Literal('USB Type A'),
        Type.Literal('USB Type B'),
        Type.Literal('USB Type C'),
        Type.Literal('USB Mini A'),
        Type.Literal('USB Mini B'),
        Type.Literal('USB Micro A'),
        Type.Literal('USB Micro B'),
        Type.Literal('Other'),
      ]),
      value: Type.Union([
        Type.Literal('de-9'),
        Type.Literal('db-25'),
        Type.Literal('rj-11'),
        Type.Literal('rj-12'),
        Type.Literal('rj-45'),
        Type.Literal('usb-a'),
        Type.Literal('usb-b'),
        Type.Literal('usb-c'),
        Type.Literal('usb-mini-a'),
        Type.Literal('usb-mini-b'),
        Type.Literal('usb-micro-a'),
        Type.Literal('usb-micro-b'),
        Type.Literal('other'),
      ]),
    }),
  ),
})

export type ConsolePortTemplate = Static<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Not Connected'), Type.Literal('Connected')]),
        value: Type.Union([Type.Union([Type.Literal(false), Type.Literal(true)]), Type.Null()]),
      },
      { readOnly: true },
    ),
  ),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: NestedDeviceSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(
    Type.Object({
      label: Type.Union([
        Type.Literal('DE-9'),
        Type.Literal('DB-25'),
        Type.Literal('RJ-11'),
        Type.Literal('RJ-12'),
        Type.Literal('RJ-45'),
        Type.Literal('USB Type A'),
        Type.Literal('USB Type B'),
        Type.Literal('USB Type C'),
        Type.Literal('USB Mini A'),
        Type.Literal('USB Mini B'),
        Type.Literal('USB Micro A'),
        Type.Literal('USB Micro B'),
        Type.Literal('Other'),
      ]),
      value: Type.Union([
        Type.Literal('de-9'),
        Type.Literal('db-25'),
        Type.Literal('rj-11'),
        Type.Literal('rj-12'),
        Type.Literal('rj-45'),
        Type.Literal('usb-a'),
        Type.Literal('usb-b'),
        Type.Literal('usb-c'),
        Type.Literal('usb-mini-a'),
        Type.Literal('usb-mini-b'),
        Type.Literal('usb-micro-a'),
        Type.Literal('usb-micro-b'),
        Type.Literal('other'),
      ]),
    }),
  ),
})

export type ConsoleServerPort = Static<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = Type.Object({
  device_type: NestedDeviceTypeSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  type: Type.Optional(
    Type.Object({
      label: Type.Union([
        Type.Literal('DE-9'),
        Type.Literal('DB-25'),
        Type.Literal('RJ-11'),
        Type.Literal('RJ-12'),
        Type.Literal('RJ-45'),
        Type.Literal('USB Type A'),
        Type.Literal('USB Type B'),
        Type.Literal('USB Type C'),
        Type.Literal('USB Mini A'),
        Type.Literal('USB Mini B'),
        Type.Literal('USB Micro A'),
        Type.Literal('USB Micro B'),
        Type.Literal('Other'),
      ]),
      value: Type.Union([
        Type.Literal('de-9'),
        Type.Literal('db-25'),
        Type.Literal('rj-11'),
        Type.Literal('rj-12'),
        Type.Literal('rj-45'),
        Type.Literal('usb-a'),
        Type.Literal('usb-b'),
        Type.Literal('usb-c'),
        Type.Literal('usb-mini-a'),
        Type.Literal('usb-mini-b'),
        Type.Literal('usb-micro-a'),
        Type.Literal('usb-micro-b'),
        Type.Literal('other'),
      ]),
    }),
  ),
})

export type ConsoleServerPortTemplate = Static<typeof ConsoleServerPortTemplateSchema>

export const NestedIPAddressSchema = Type.Object({
  address: Type.String({ description: 'IPv4 or IPv6 address (with mask)' }),
  family: Type.Optional(Type.String({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedIPAddress = Static<typeof NestedIPAddressSchema>

export const NestedRackSchema = Type.Object({
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedRack = Static<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  master: NestedDeviceSchema,
  member_count: Type.Optional(Type.Integer({ readOnly: true })),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedVirtualChassis = Static<typeof NestedVirtualChassisSchema>

export const DeviceSchema = Type.Object({
  asset_tag: Type.Optional(
    Type.Union([
      Type.String({ maxLength: 50, description: 'A unique tag used to identify this device' }),
      Type.Null(),
    ]),
  ),
  cluster: Type.Optional(NestedClusterSchema),
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: Type.Optional(Type.String({ readOnly: true })),
  face: Type.Optional(
    Type.Object({
      label: Type.Union([Type.Literal('Front'), Type.Literal('Rear')]),
      value: Type.Union([Type.Literal('front'), Type.Literal('rear')]),
    }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  local_context_data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  name: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
  parent_device: Type.Optional(NestedDeviceSchema),
  platform: Type.Optional(NestedPlatformSchema),
  position: Type.Optional(
    Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 32767,
        description: 'The lowest-numbered unit occupied by the device',
      }),
      Type.Null(),
    ]),
  ),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
  vc_position: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()])),
  vc_priority: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()])),
  virtual_chassis: Type.Optional(NestedVirtualChassisSchema),
})

export type Device = Static<typeof DeviceSchema>

export const DeviceBaySchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: NestedDeviceSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  installed_device: Type.Optional(NestedDeviceSchema),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type DeviceBay = Static<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = Type.Object({
  device_type: NestedDeviceTypeSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
})

export type DeviceBayTemplate = Static<typeof DeviceBayTemplateSchema>

export const NestedVLANSchema = Type.Object({
  display_name: Type.Optional(Type.String({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  vid: Type.Integer({ minimum: 1, maximum: 4094 }),
})

export type NestedVLAN = Static<typeof NestedVLANSchema>

export const DeviceInterfaceSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Not Connected'), Type.Literal('Connected')]),
        value: Type.Union([Type.Union([Type.Literal(false), Type.Literal(true)]), Type.Null()]),
      },
      { readOnly: true },
    ),
  ),
  count_ipaddresses: Type.Optional(Type.Integer({ readOnly: true })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: NestedDeviceSchema,
  enabled: Type.Optional(Type.Boolean()),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  lag: Type.Optional(NestedInterfaceSchema),
  mac_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
  mtu: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65536 }), Type.Null()])),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  tagged_vlans: Type.Optional(Type.Array(NestedVLANSchema, { uniqueItems: true })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Object({
    label: Type.Union([
      Type.Literal('Virtual'),
      Type.Literal('Link Aggregation Group (LAG)'),
      Type.Literal('100BASE-TX (10/100ME)'),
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
      Type.Literal('IEEE 802.11a'),
      Type.Literal('IEEE 802.11b/g'),
      Type.Literal('IEEE 802.11n'),
      Type.Literal('IEEE 802.11ac'),
      Type.Literal('IEEE 802.11ad'),
      Type.Literal('IEEE 802.11ax'),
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
      Type.Literal('Cisco StackWise'),
      Type.Literal('Cisco StackWise Plus'),
      Type.Literal('Cisco FlexStack'),
      Type.Literal('Cisco FlexStack Plus'),
      Type.Literal('Juniper VCP'),
      Type.Literal('Extreme SummitStack'),
      Type.Literal('Extreme SummitStack-128'),
      Type.Literal('Extreme SummitStack-256'),
      Type.Literal('Extreme SummitStack-512'),
      Type.Literal('Other'),
    ]),
    value: Type.Union([
      Type.Literal('virtual'),
      Type.Literal('lag'),
      Type.Literal('100base-tx'),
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
      Type.Literal('ieee802.11a'),
      Type.Literal('ieee802.11g'),
      Type.Literal('ieee802.11n'),
      Type.Literal('ieee802.11ac'),
      Type.Literal('ieee802.11ad'),
      Type.Literal('ieee802.11ax'),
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
      Type.Literal('128gfc-sfp28'),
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
      Type.Literal('cisco-stackwise'),
      Type.Literal('cisco-stackwise-plus'),
      Type.Literal('cisco-flexstack'),
      Type.Literal('cisco-flexstack-plus'),
      Type.Literal('juniper-vcp'),
      Type.Literal('extreme-summitstack'),
      Type.Literal('extreme-summitstack-128'),
      Type.Literal('extreme-summitstack-256'),
      Type.Literal('extreme-summitstack-512'),
      Type.Literal('other'),
    ]),
  }),
  untagged_vlan: Type.Optional(NestedVLANSchema),
})

export type DeviceInterface = Static<typeof DeviceInterfaceSchema>

export const DeviceNAPALMSchema = Type.Object({ method: Type.Record(Type.String(), Type.String()) })

export type DeviceNAPALM = Static<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = Type.Object({
  color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6 })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
  vm_role: Type.Optional(
    Type.Boolean({ description: 'Virtual machines may be assigned to this role' }),
  ),
})

export type DeviceRole = Static<typeof DeviceRoleSchema>

export const DeviceTypeSchema = Type.Object({
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  front_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  is_full_depth: Type.Optional(
    Type.Boolean({ description: 'Device consumes both front and rear rack faces' }),
  ),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  manufacturer: NestedManufacturerSchema,
  model: Type.String({ minLength: 1, maxLength: 50 }),
  part_number: Type.Optional(
    Type.String({ maxLength: 50, description: 'Discrete part number (optional)' }),
  ),
  rear_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  subdevice_role: Type.Optional(
    Type.Object({
      label: Type.Union([Type.Literal('Parent'), Type.Literal('Child')]),
      value: Type.Union([Type.Literal('parent'), Type.Literal('child')]),
    }),
  ),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  u_height: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
})

export type DeviceType = Static<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = Type.Object({
  asset_tag: Type.Optional(
    Type.Union([
      Type.String({ maxLength: 50, description: 'A unique tag used to identify this device' }),
      Type.Null(),
    ]),
  ),
  cluster: Type.Optional(NestedClusterSchema),
  comments: Type.Optional(Type.String()),
  config_context: Type.Optional(Type.Record(Type.String(), Type.String(), { readOnly: true })),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: Type.Optional(Type.String({ readOnly: true })),
  face: Type.Optional(
    Type.Object({
      label: Type.Union([Type.Literal('Front'), Type.Literal('Rear')]),
      value: Type.Union([Type.Literal('front'), Type.Literal('rear')]),
    }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  local_context_data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  name: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
  parent_device: Type.Optional(NestedDeviceSchema),
  platform: Type.Optional(NestedPlatformSchema),
  position: Type.Optional(
    Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 32767,
        description: 'The lowest-numbered unit occupied by the device',
      }),
      Type.Null(),
    ]),
  ),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
  vc_position: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()])),
  vc_priority: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()])),
  virtual_chassis: Type.Optional(NestedVirtualChassisSchema),
})

export type DeviceWithConfigContext = Static<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = Type.Object({
  content_type: Type.String(),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  file_extension: Type.Optional(
    Type.String({ maxLength: 15, description: 'Extension to append to the rendered filename' }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  mime_type: Type.Optional(
    Type.String({ maxLength: 50, description: 'Defaults to <code>text/plain</code>' }),
  ),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  template_code: Type.String({
    minLength: 1,
    description:
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
  }),
  template_language: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Django'), Type.Literal('Jinja2')]),
        value: Type.Union([Type.Literal('django'), Type.Literal('jinja2')]),
      },
      { default: { label: 'Jinja2', value: 'jinja2' } },
    ),
  ),
})

export type ExportTemplate = Static<typeof ExportTemplateSchema>

export const FrontPortRearPortSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type FrontPortRearPort = Static<typeof FrontPortRearPortSchema>

export const FrontPortSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: NestedDeviceSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  rear_port: FrontPortRearPortSchema,
  rear_port_position: Type.Optional(Type.Integer({ minimum: 1, maximum: 64, default: 1 })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Object({
    label: Type.Union([
      Type.Literal('8P8C'),
      Type.Literal('110 Punch'),
      Type.Literal('BNC'),
      Type.Literal('MRJ21'),
      Type.Literal('FC'),
      Type.Literal('LC'),
      Type.Literal('LC/APC'),
      Type.Literal('LSH'),
      Type.Literal('LSH/APC'),
      Type.Literal('MPO'),
      Type.Literal('MTRJ'),
      Type.Literal('SC'),
      Type.Literal('SC/APC'),
      Type.Literal('ST'),
    ]),
    value: Type.Union([
      Type.Literal('8p8c'),
      Type.Literal('110-punch'),
      Type.Literal('bnc'),
      Type.Literal('mrj21'),
      Type.Literal('fc'),
      Type.Literal('lc'),
      Type.Literal('lc-apc'),
      Type.Literal('lsh'),
      Type.Literal('lsh-apc'),
      Type.Literal('mpo'),
      Type.Literal('mtrj'),
      Type.Literal('sc'),
      Type.Literal('sc-apc'),
      Type.Literal('st'),
    ]),
  }),
})

export type FrontPort = Static<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedRearPortTemplate = Static<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = Type.Object({
  device_type: NestedDeviceTypeSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  rear_port: NestedRearPortTemplateSchema,
  rear_port_position: Type.Optional(Type.Integer({ minimum: 1, maximum: 64, default: 1 })),
  type: Type.Object({
    label: Type.Union([
      Type.Literal('8P8C'),
      Type.Literal('110 Punch'),
      Type.Literal('BNC'),
      Type.Literal('MRJ21'),
      Type.Literal('FC'),
      Type.Literal('LC'),
      Type.Literal('LC/APC'),
      Type.Literal('LSH'),
      Type.Literal('LSH/APC'),
      Type.Literal('MPO'),
      Type.Literal('MTRJ'),
      Type.Literal('SC'),
      Type.Literal('SC/APC'),
      Type.Literal('ST'),
    ]),
    value: Type.Union([
      Type.Literal('8p8c'),
      Type.Literal('110-punch'),
      Type.Literal('bnc'),
      Type.Literal('mrj21'),
      Type.Literal('fc'),
      Type.Literal('lc'),
      Type.Literal('lc-apc'),
      Type.Literal('lsh'),
      Type.Literal('lsh-apc'),
      Type.Literal('mpo'),
      Type.Literal('mtrj'),
      Type.Literal('sc'),
      Type.Literal('sc-apc'),
      Type.Literal('st'),
    ]),
  }),
})

export type FrontPortTemplate = Static<typeof FrontPortTemplateSchema>

export const GraphSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  link: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  source: Type.String({ minLength: 1, maxLength: 500 }),
  template_language: Type.Optional(Type.Union([Type.Literal('django'), Type.Literal('jinja2')])),
  type: Type.String(),
  weight: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
})

export type Graph = Static<typeof GraphSchema>

export const NestedVirtualMachineSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedVirtualMachine = Static<typeof NestedVirtualMachineSchema>

export const IPAddressInterfaceSchema = Type.Object({
  device: Type.Optional(NestedDeviceSchema),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  url: Type.Optional(Type.String({ readOnly: true })),
  virtual_machine: Type.Optional(NestedVirtualMachineSchema),
})

export type IPAddressInterface = Static<typeof IPAddressInterfaceSchema>

export const IPAddressSchema = Type.Object({
  address: Type.String({ description: 'IPv4 or IPv6 address (with mask)' }),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  dns_name: Type.Optional(
    Type.String({
      pattern: '^[0-9A-Za-z._-]+$',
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
  interface: Type.Optional(IPAddressInterfaceSchema),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  nat_inside: Type.Optional(NestedIPAddressSchema),
  nat_outside: Type.Optional(NestedIPAddressSchema),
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
      ]),
      value: Type.Union([
        Type.Literal('active'),
        Type.Literal('reserved'),
        Type.Literal('deprecated'),
        Type.Literal('dhcp'),
      ]),
    }),
  ),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
  vrf: Type.Optional(NestedVRFSchema),
})

export type IPAddress = Static<typeof IPAddressSchema>

export const ImageAttachmentSchema = Type.Object({
  content_type: Type.String(),
  created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  image_height: Type.Integer({ minimum: 0, maximum: 32767 }),
  image_width: Type.Integer({ minimum: 0, maximum: 32767 }),
  name: Type.Optional(Type.String({ maxLength: 50 })),
  object_id: Type.Integer({ minimum: 0, maximum: 2147483647 }),
  parent: Type.Optional(Type.Record(Type.String(), Type.String(), { readOnly: true })),
})

export type ImageAttachment = Static<typeof ImageAttachmentSchema>

export const InterfaceConnectionSchema = Type.Object({
  connection_status: Type.Optional(
    Type.Object({
      label: Type.Union([Type.Literal('Not Connected'), Type.Literal('Connected')]),
      value: Type.Union([Type.Union([Type.Literal(false), Type.Literal(true)]), Type.Null()]),
    }),
  ),
  interface_a: Type.Optional(NestedInterfaceSchema),
  interface_b: NestedInterfaceSchema,
})

export type InterfaceConnection = Static<typeof InterfaceConnectionSchema>

export const InterfaceTemplateSchema = Type.Object({
  device_type: NestedDeviceTypeSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  mgmt_only: Type.Optional(Type.Boolean()),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  type: Type.Object({
    label: Type.Union([
      Type.Literal('Virtual'),
      Type.Literal('Link Aggregation Group (LAG)'),
      Type.Literal('100BASE-TX (10/100ME)'),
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
      Type.Literal('IEEE 802.11a'),
      Type.Literal('IEEE 802.11b/g'),
      Type.Literal('IEEE 802.11n'),
      Type.Literal('IEEE 802.11ac'),
      Type.Literal('IEEE 802.11ad'),
      Type.Literal('IEEE 802.11ax'),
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
      Type.Literal('Cisco StackWise'),
      Type.Literal('Cisco StackWise Plus'),
      Type.Literal('Cisco FlexStack'),
      Type.Literal('Cisco FlexStack Plus'),
      Type.Literal('Juniper VCP'),
      Type.Literal('Extreme SummitStack'),
      Type.Literal('Extreme SummitStack-128'),
      Type.Literal('Extreme SummitStack-256'),
      Type.Literal('Extreme SummitStack-512'),
      Type.Literal('Other'),
    ]),
    value: Type.Union([
      Type.Literal('virtual'),
      Type.Literal('lag'),
      Type.Literal('100base-tx'),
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
      Type.Literal('ieee802.11a'),
      Type.Literal('ieee802.11g'),
      Type.Literal('ieee802.11n'),
      Type.Literal('ieee802.11ac'),
      Type.Literal('ieee802.11ad'),
      Type.Literal('ieee802.11ax'),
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
      Type.Literal('128gfc-sfp28'),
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
      Type.Literal('cisco-stackwise'),
      Type.Literal('cisco-stackwise-plus'),
      Type.Literal('cisco-flexstack'),
      Type.Literal('cisco-flexstack-plus'),
      Type.Literal('juniper-vcp'),
      Type.Literal('extreme-summitstack'),
      Type.Literal('extreme-summitstack-128'),
      Type.Literal('extreme-summitstack-256'),
      Type.Literal('extreme-summitstack-512'),
      Type.Literal('other'),
    ]),
  }),
})

export type InterfaceTemplate = Static<typeof InterfaceTemplateSchema>

export const InventoryItemSchema = Type.Object({
  asset_tag: Type.Optional(
    Type.Union([
      Type.String({ maxLength: 50, description: 'A unique tag used to identify this item' }),
      Type.Null(),
    ]),
  ),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: NestedDeviceSchema,
  discovered: Type.Optional(
    Type.Boolean({ description: 'This item was automatically discovered' }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  manufacturer: Type.Optional(NestedManufacturerSchema),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  part_id: Type.Optional(
    Type.String({ maxLength: 50, description: 'Manufacturer-assigned part identifier' }),
  ),
  serial: Type.Optional(Type.String({ maxLength: 50 })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type InventoryItem = Static<typeof InventoryItemSchema>

export const ManufacturerSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  devicetype_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  inventoryitem_count: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  platform_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type Manufacturer = Static<typeof ManufacturerSchema>

export const NestedPowerPanelSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  powerfeed_count: Type.Optional(Type.Integer({ readOnly: true })),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedPowerPanel = Static<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = Type.Object({
  cable: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  connection_status: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Not Connected'), Type.Literal('Connected')]),
        value: Type.Union([Type.Union([Type.Literal(false), Type.Literal(true)]), Type.Null()]),
      },
      { readOnly: true },
    ),
  ),
  device: Type.Optional(NestedDeviceSchema),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedPowerPort = Static<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedPowerPortTemplate = Static<typeof NestedPowerPortTemplateSchema>

export const NestedRackGroupSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  rack_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedRackGroup = Static<typeof NestedRackGroupSchema>

export const NestedRackRoleSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  rack_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedRackRole = Static<typeof NestedRackRoleSchema>

export const NestedRoleSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type NestedRole = Static<typeof NestedRoleSchema>

export const NestedSecretRoleSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  secret_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
})

export type NestedSecretRole = Static<typeof NestedSecretRoleSchema>

export const NestedUserSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  username: Type.String({
    pattern: '^[\\w.@+-]+$',
    minLength: 1,
    maxLength: 150,
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
})

export type NestedUser = Static<typeof NestedUserSchema>

export const NestedVLANGroupSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type NestedVLANGroup = Static<typeof NestedVLANGroupSchema>

export const ObjectChangeSchema = Type.Object({
  action: Type.Optional(
    Type.Object(
      {
        label: Type.Union([
          Type.Literal('Created'),
          Type.Literal('Updated'),
          Type.Literal('Deleted'),
        ]),
        value: Type.Union([Type.Literal('create'), Type.Literal('update'), Type.Literal('delete')]),
      },
      { readOnly: true },
    ),
  ),
  changed_object: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nSerialize a nested representation of the changed object.\n',
      readOnly: true,
    }),
  ),
  changed_object_id: Type.Integer({ minimum: 0, maximum: 2147483647 }),
  changed_object_type: Type.Optional(Type.String({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  object_data: Type.Optional(Type.String({ readOnly: true })),
  request_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
  time: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  user: Type.Optional(NestedUserSchema),
  user_name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
})

export type ObjectChange = Static<typeof ObjectChangeSchema>

export const PlatformSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  manufacturer: Type.Optional(NestedManufacturerSchema),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  napalm_args: Type.Optional(
    Type.Union([
      Type.String({
        description: 'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
      }),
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
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type Platform = Static<typeof PlatformSchema>

export const PowerFeedSchema = Type.Object({
  amperage: Type.Optional(Type.Integer({ minimum: 1, maximum: 32767 })),
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  max_utilization: Type.Optional(
    Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum permissible draw (percentage)',
    }),
  ),
  name: Type.String({ minLength: 1, maxLength: 50 }),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Primary'), Type.Literal('Redundant')]),
        value: Type.Union([Type.Literal('primary'), Type.Literal('redundant')]),
      },
      { default: { label: 'Primary', value: 'primary' } },
    ),
  ),
  voltage: Type.Optional(Type.Integer({ minimum: -32768, maximum: 32767 })),
})

export type PowerFeed = Static<typeof PowerFeedSchema>

export const PowerOutletSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Not Connected'), Type.Literal('Connected')]),
        value: Type.Union([Type.Union([Type.Literal(false), Type.Literal(true)]), Type.Null()]),
      },
      { readOnly: true },
    ),
  ),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: NestedDeviceSchema,
  feed_leg: Type.Optional(
    Type.Object({
      label: Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')]),
      value: Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')]),
    }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  power_port: Type.Optional(NestedPowerPortSchema),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(
    Type.Object({
      label: Type.Union([
        Type.Literal('C5'),
        Type.Literal('C7'),
        Type.Literal('C13'),
        Type.Literal('C15'),
        Type.Literal('C19'),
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
        Type.Literal('NEMA L21-20R'),
        Type.Literal('NEMA L21-30R'),
        Type.Literal('CS6360C'),
        Type.Literal('CS6364C'),
        Type.Literal('CS8164C'),
        Type.Literal('CS8264C'),
        Type.Literal('CS8364C'),
        Type.Literal('CS8464C'),
        Type.Literal('ITA Type E (CEE7/5)'),
        Type.Literal('ITA Type F (CEE7/3)'),
        Type.Literal('ITA Type G (BS 1363)'),
        Type.Literal('ITA Type H'),
        Type.Literal('ITA Type I'),
        Type.Literal('ITA Type J'),
        Type.Literal('ITA Type K'),
        Type.Literal('ITA Type L (CEI 23-50)'),
        Type.Literal('ITA Type M (BS 546)'),
        Type.Literal('ITA Type N'),
        Type.Literal('ITA Type O'),
        Type.Literal('HDOT Cx'),
      ]),
      value: Type.Union([
        Type.Literal('iec-60320-c5'),
        Type.Literal('iec-60320-c7'),
        Type.Literal('iec-60320-c13'),
        Type.Literal('iec-60320-c15'),
        Type.Literal('iec-60320-c19'),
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
        Type.Literal('nema-l21-20r'),
        Type.Literal('nema-l21-30r'),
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
        Type.Literal('hdot-cx'),
      ]),
    }),
  ),
})

export type PowerOutlet = Static<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = Type.Object({
  device_type: NestedDeviceTypeSchema,
  feed_leg: Type.Optional(
    Type.Object({
      label: Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')]),
      value: Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')]),
    }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  power_port: Type.Optional(NestedPowerPortTemplateSchema),
  type: Type.Optional(
    Type.Object({
      label: Type.Union([
        Type.Literal('C5'),
        Type.Literal('C7'),
        Type.Literal('C13'),
        Type.Literal('C15'),
        Type.Literal('C19'),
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
        Type.Literal('NEMA L21-20R'),
        Type.Literal('NEMA L21-30R'),
        Type.Literal('CS6360C'),
        Type.Literal('CS6364C'),
        Type.Literal('CS8164C'),
        Type.Literal('CS8264C'),
        Type.Literal('CS8364C'),
        Type.Literal('CS8464C'),
        Type.Literal('ITA Type E (CEE7/5)'),
        Type.Literal('ITA Type F (CEE7/3)'),
        Type.Literal('ITA Type G (BS 1363)'),
        Type.Literal('ITA Type H'),
        Type.Literal('ITA Type I'),
        Type.Literal('ITA Type J'),
        Type.Literal('ITA Type K'),
        Type.Literal('ITA Type L (CEI 23-50)'),
        Type.Literal('ITA Type M (BS 546)'),
        Type.Literal('ITA Type N'),
        Type.Literal('ITA Type O'),
        Type.Literal('HDOT Cx'),
      ]),
      value: Type.Union([
        Type.Literal('iec-60320-c5'),
        Type.Literal('iec-60320-c7'),
        Type.Literal('iec-60320-c13'),
        Type.Literal('iec-60320-c15'),
        Type.Literal('iec-60320-c19'),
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
        Type.Literal('nema-l21-20r'),
        Type.Literal('nema-l21-30r'),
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
        Type.Literal('hdot-cx'),
      ]),
    }),
  ),
})

export type PowerOutletTemplate = Static<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  powerfeed_count: Type.Optional(Type.Integer({ readOnly: true })),
  rack_group: Type.Optional(NestedRackGroupSchema),
  site: NestedSiteSchema,
})

export type PowerPanel = Static<typeof PowerPanelSchema>

export const PowerPortSchema = Type.Object({
  allocated_draw: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 1, maximum: 32767, description: 'Allocated power draw (watts)' }),
      Type.Null(),
    ]),
  ),
  cable: Type.Optional(NestedCableSchema),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Not Connected'), Type.Literal('Connected')]),
        value: Type.Union([Type.Union([Type.Literal(false), Type.Literal(true)]), Type.Null()]),
      },
      { readOnly: true },
    ),
  ),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: NestedDeviceSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  maximum_draw: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 1, maximum: 32767, description: 'Maximum power draw (watts)' }),
      Type.Null(),
    ]),
  ),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(
    Type.Object({
      label: Type.Union([
        Type.Literal('C6'),
        Type.Literal('C8'),
        Type.Literal('C14'),
        Type.Literal('C16'),
        Type.Literal('C20'),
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
        Type.Literal('NEMA L21-20P'),
        Type.Literal('NEMA L21-30P'),
        Type.Literal('CS6361C'),
        Type.Literal('CS6365C'),
        Type.Literal('CS8165C'),
        Type.Literal('CS8265C'),
        Type.Literal('CS8365C'),
        Type.Literal('CS8465C'),
        Type.Literal('ITA Type E (CEE 7/5)'),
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
      ]),
      value: Type.Union([
        Type.Literal('iec-60320-c6'),
        Type.Literal('iec-60320-c8'),
        Type.Literal('iec-60320-c14'),
        Type.Literal('iec-60320-c16'),
        Type.Literal('iec-60320-c20'),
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
        Type.Literal('nema-l21-20p'),
        Type.Literal('nema-l21-30p'),
        Type.Literal('cs6361c'),
        Type.Literal('cs6365c'),
        Type.Literal('cs8165c'),
        Type.Literal('cs8265c'),
        Type.Literal('cs8365c'),
        Type.Literal('cs8465c'),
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
      ]),
    }),
  ),
})

export type PowerPort = Static<typeof PowerPortSchema>

export const PowerPortTemplateSchema = Type.Object({
  allocated_draw: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 1, maximum: 32767, description: 'Allocated power draw (watts)' }),
      Type.Null(),
    ]),
  ),
  device_type: NestedDeviceTypeSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  maximum_draw: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 1, maximum: 32767, description: 'Maximum power draw (watts)' }),
      Type.Null(),
    ]),
  ),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  type: Type.Optional(
    Type.Object({
      label: Type.Union([
        Type.Literal('C6'),
        Type.Literal('C8'),
        Type.Literal('C14'),
        Type.Literal('C16'),
        Type.Literal('C20'),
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
        Type.Literal('NEMA L21-20P'),
        Type.Literal('NEMA L21-30P'),
        Type.Literal('CS6361C'),
        Type.Literal('CS6365C'),
        Type.Literal('CS8165C'),
        Type.Literal('CS8265C'),
        Type.Literal('CS8365C'),
        Type.Literal('CS8465C'),
        Type.Literal('ITA Type E (CEE 7/5)'),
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
      ]),
      value: Type.Union([
        Type.Literal('iec-60320-c6'),
        Type.Literal('iec-60320-c8'),
        Type.Literal('iec-60320-c14'),
        Type.Literal('iec-60320-c16'),
        Type.Literal('iec-60320-c20'),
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
        Type.Literal('nema-l21-20p'),
        Type.Literal('nema-l21-30p'),
        Type.Literal('cs6361c'),
        Type.Literal('cs6365c'),
        Type.Literal('cs8165c'),
        Type.Literal('cs8265c'),
        Type.Literal('cs8365c'),
        Type.Literal('cs8465c'),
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
      ]),
    }),
  ),
})

export type PowerPortTemplate = Static<typeof PowerPortTemplateSchema>

export const PrefixSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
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
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
  vlan: Type.Optional(NestedVLANSchema),
  vrf: Type.Optional(NestedVRFSchema),
})

export type Prefix = Static<typeof PrefixSchema>

export const ProviderSchema = Type.Object({
  account: Type.Optional(Type.String({ maxLength: 30 })),
  admin_contact: Type.Optional(Type.String()),
  asn: Type.Optional(
    Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 4294967295,
        description: '32-bit autonomous system number',
      }),
      Type.Null(),
    ]),
  ),
  circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  noc_contact: Type.Optional(Type.String()),
  portal_url: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type Provider = Static<typeof ProviderSchema>

export const RIRSchema = Type.Object({
  aggregate_count: Type.Optional(Type.Integer({ readOnly: true })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  is_private: Type.Optional(
    Type.Boolean({ description: 'IP space managed by this RIR is considered private' }),
  ),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type RIR = Static<typeof RIRSchema>

export const RackSchema = Type.Object({
  asset_tag: Type.Optional(
    Type.Union([
      Type.String({ maxLength: 50, description: 'A unique tag used to identify this rack' }),
      Type.Null(),
    ]),
  ),
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  desc_units: Type.Optional(Type.Boolean({ description: 'Units are numbered top-to-bottom' })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  facility_id: Type.Optional(
    Type.Union([
      Type.String({ maxLength: 50, description: 'Locally-assigned identifier' }),
      Type.Null(),
    ]),
  ),
  group: Type.Optional(NestedRackGroupSchema),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  outer_depth: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 0, maximum: 32767, description: 'Outer dimension of rack (depth)' }),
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
      Type.Integer({ minimum: 0, maximum: 32767, description: 'Outer dimension of rack (width)' }),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
  type: Type.Optional(
    Type.Object({
      label: Type.Union([
        Type.Literal('2-post frame'),
        Type.Literal('4-post frame'),
        Type.Literal('4-post cabinet'),
        Type.Literal('Wall-mounted frame'),
        Type.Literal('Wall-mounted cabinet'),
      ]),
      value: Type.Union([
        Type.Literal('2-post-frame'),
        Type.Literal('4-post-frame'),
        Type.Literal('4-post-cabinet'),
        Type.Literal('wall-frame'),
        Type.Literal('wall-cabinet'),
      ]),
    }),
  ),
  u_height: Type.Optional(
    Type.Integer({ minimum: 1, maximum: 100, description: 'Height in rack units' }),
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
})

export type Rack = Static<typeof RackSchema>

export const RackGroupSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  parent: Type.Optional(NestedRackGroupSchema),
  rack_count: Type.Optional(Type.Integer({ readOnly: true })),
  site: NestedSiteSchema,
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type RackGroup = Static<typeof RackGroupSchema>

export const RackReservationSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  description: Type.String({ minLength: 1, maxLength: 200 }),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  rack: NestedRackSchema,
  tenant: Type.Optional(NestedTenantSchema),
  units: Type.Array(Type.Integer({ minimum: 0, maximum: 32767 })),
  user: NestedUserSchema,
})

export type RackReservation = Static<typeof RackReservationSchema>

export const RackRoleSchema = Type.Object({
  color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6 })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  rack_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type RackRole = Static<typeof RackRoleSchema>

export const RackUnitSchema = Type.Object({
  device: Type.Optional(NestedDeviceSchema),
  face: Type.Optional(
    Type.Object(
      {
        label: Type.Union([Type.Literal('Front'), Type.Literal('Rear')]),
        value: Type.Union([Type.Literal('front'), Type.Literal('rear')]),
      },
      { readOnly: true },
    ),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
})

export type RackUnit = Static<typeof RackUnitSchema>

export const RearPortSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: NestedDeviceSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  positions: Type.Optional(Type.Integer({ minimum: 1, maximum: 64 })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Object({
    label: Type.Union([
      Type.Literal('8P8C'),
      Type.Literal('110 Punch'),
      Type.Literal('BNC'),
      Type.Literal('MRJ21'),
      Type.Literal('FC'),
      Type.Literal('LC'),
      Type.Literal('LC/APC'),
      Type.Literal('LSH'),
      Type.Literal('LSH/APC'),
      Type.Literal('MPO'),
      Type.Literal('MTRJ'),
      Type.Literal('SC'),
      Type.Literal('SC/APC'),
      Type.Literal('ST'),
    ]),
    value: Type.Union([
      Type.Literal('8p8c'),
      Type.Literal('110-punch'),
      Type.Literal('bnc'),
      Type.Literal('mrj21'),
      Type.Literal('fc'),
      Type.Literal('lc'),
      Type.Literal('lc-apc'),
      Type.Literal('lsh'),
      Type.Literal('lsh-apc'),
      Type.Literal('mpo'),
      Type.Literal('mtrj'),
      Type.Literal('sc'),
      Type.Literal('sc-apc'),
      Type.Literal('st'),
    ]),
  }),
})

export type RearPort = Static<typeof RearPortSchema>

export const RearPortTemplateSchema = Type.Object({
  device_type: NestedDeviceTypeSchema,
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  positions: Type.Optional(Type.Integer({ minimum: 1, maximum: 64 })),
  type: Type.Object({
    label: Type.Union([
      Type.Literal('8P8C'),
      Type.Literal('110 Punch'),
      Type.Literal('BNC'),
      Type.Literal('MRJ21'),
      Type.Literal('FC'),
      Type.Literal('LC'),
      Type.Literal('LC/APC'),
      Type.Literal('LSH'),
      Type.Literal('LSH/APC'),
      Type.Literal('MPO'),
      Type.Literal('MTRJ'),
      Type.Literal('SC'),
      Type.Literal('SC/APC'),
      Type.Literal('ST'),
    ]),
    value: Type.Union([
      Type.Literal('8p8c'),
      Type.Literal('110-punch'),
      Type.Literal('bnc'),
      Type.Literal('mrj21'),
      Type.Literal('fc'),
      Type.Literal('lc'),
      Type.Literal('lc-apc'),
      Type.Literal('lsh'),
      Type.Literal('lsh-apc'),
      Type.Literal('mpo'),
      Type.Literal('mtrj'),
      Type.Literal('sc'),
      Type.Literal('sc-apc'),
      Type.Literal('st'),
    ]),
  }),
})

export type RearPortTemplate = Static<typeof RearPortTemplateSchema>

export const RegionSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  parent: Type.Optional(NestedRegionSchema),
  site_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type Region = Static<typeof RegionSchema>

export const RoleSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
  weight: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
})

export type Role = Static<typeof RoleSchema>

export const SecretSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  device: NestedDeviceSchema,
  hash: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.Optional(Type.String({ maxLength: 100 })),
  plaintext: Type.String({ minLength: 1 }),
  role: NestedSecretRoleSchema,
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type Secret = Static<typeof SecretSchema>

export const SecretRoleSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  secret_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type SecretRole = Static<typeof SecretRoleSchema>

export const ServiceSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Optional(NestedDeviceSchema),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  ipaddresses: Type.Optional(Type.Array(NestedIPAddressSchema, { uniqueItems: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 30 }),
  port: Type.Integer({ minimum: 1, maximum: 65535 }),
  protocol: Type.Optional(
    Type.Object({
      label: Type.Union([Type.Literal('TCP'), Type.Literal('UDP')]),
      value: Type.Union([Type.Literal('tcp'), Type.Literal('udp')]),
    }),
  ),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  virtual_machine: Type.Optional(NestedVirtualMachineSchema),
})

export type Service = Static<typeof ServiceSchema>

export const SiteSchema = Type.Object({
  asn: Type.Optional(
    Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 4294967295,
        description: '32-bit autonomous system number',
      }),
      Type.Null(),
    ]),
  ),
  circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
  comments: Type.Optional(Type.String()),
  contact_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
  contact_name: Type.Optional(Type.String({ maxLength: 50 })),
  contact_phone: Type.Optional(Type.String({ maxLength: 20 })),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  facility: Type.Optional(
    Type.String({ maxLength: 50, description: 'Local facility ID or description' }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  latitude: Type.Optional(
    Type.Union([Type.String({ description: 'GPS coordinate (latitude)' }), Type.Null()]),
  ),
  longitude: Type.Optional(
    Type.Union([Type.String({ description: 'GPS coordinate (longitude)' }), Type.Null()]),
  ),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  physical_address: Type.Optional(Type.String({ maxLength: 200 })),
  prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
  rack_count: Type.Optional(Type.Integer({ readOnly: true })),
  region: Type.Optional(NestedRegionSchema),
  shipping_address: Type.Optional(Type.String({ maxLength: 200 })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  status: Type.Optional(
    Type.Object({
      label: Type.Union([Type.Literal('Active'), Type.Literal('Planned'), Type.Literal('Retired')]),
      value: Type.Union([Type.Literal('active'), Type.Literal('planned'), Type.Literal('retired')]),
    }),
  ),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
  time_zone: Type.Optional(Type.String()),
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
  vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type Site = Static<typeof SiteSchema>

export const TagSchema = Type.Object({
  color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', minLength: 1, maxLength: 6 })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 100 }),
  tagged_items: Type.Optional(Type.Integer({ readOnly: true })),
})

export type Tag = Static<typeof TagSchema>

export const TenantSchema = Type.Object({
  circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
  cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  group: Type.Optional(NestedTenantGroupSchema),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  ipaddress_count: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 30 }),
  prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
  rack_count: Type.Optional(Type.Integer({ readOnly: true })),
  site_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
  vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
  vrf_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type Tenant = Static<typeof TenantSchema>

export const TenantGroupSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  parent: Type.Optional(NestedTenantGroupSchema),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  tenant_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type TenantGroup = Static<typeof TenantGroupSchema>

export const VLANSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  group: Type.Optional(NestedVLANGroupSchema),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
  vid: Type.Integer({ minimum: 1, maximum: 4094 }),
})

export type VLAN = Static<typeof VLANSchema>

export const VLANGroupSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  site: Type.Optional(NestedSiteSchema),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type VLANGroup = Static<typeof VLANGroupSchema>

export const VRFSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  enforce_unique: Type.Optional(
    Type.Boolean({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  ipaddress_count: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
})

export type VRF = Static<typeof VRFSchema>

export const VirtualChassisSchema = Type.Object({
  domain: Type.Optional(Type.String({ maxLength: 30 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  master: NestedDeviceSchema,
  member_count: Type.Optional(Type.Integer({ readOnly: true })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type VirtualChassis = Static<typeof VirtualChassisSchema>

export const VirtualMachineInterfaceSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  enabled: Type.Optional(Type.Boolean()),
  id: Type.Optional(Type.Integer({ readOnly: true })),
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
  tagged_vlans: Type.Optional(Type.Array(NestedVLANSchema, { uniqueItems: true })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(
    Type.Object(
      { label: Type.Literal('Virtual'), value: Type.Literal('virtual') },
      { default: { label: 'Virtual', value: 'virtual' } },
    ),
  ),
  untagged_vlan: Type.Optional(NestedVLANSchema),
  virtual_machine: NestedVirtualMachineSchema,
})

export type VirtualMachineInterface = Static<typeof VirtualMachineInterfaceSchema>

export const VirtualMachineWithConfigContextSchema = Type.Object({
  cluster: NestedClusterSchema,
  comments: Type.Optional(Type.String()),
  config_context: Type.Optional(Type.Record(Type.String(), Type.String(), { readOnly: true })),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  disk: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()])),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  local_context_data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(NestedTenantSchema),
  vcpus: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()])),
})

export type VirtualMachineWithConfigContext = Static<typeof VirtualMachineWithConfigContextSchema>

export const WritableAggregateSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  date_added: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  family: Type.Optional(Type.String({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  prefix: Type.String(),
  rir: Type.Integer(),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type WritableAggregate = Static<typeof WritableAggregateSchema>

export const WritableAvailableIPSchema = Type.Object({
  address: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
  family: Type.Optional(Type.Integer({ readOnly: true })),
})

export type WritableAvailableIP = Static<typeof WritableAvailableIPSchema>

export const WritableCableSchema = Type.Object({
  color: Type.Optional(Type.String({ pattern: '^[0-9a-f]{6}$', maxLength: 6 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  label: Type.Optional(Type.String({ maxLength: 100 })),
  length: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()])),
  length_unit: Type.Optional(
    Type.Union([Type.Literal('m'), Type.Literal('cm'), Type.Literal('ft'), Type.Literal('in')]),
  ),
  status: Type.Optional(
    Type.Union([
      Type.Literal('connected'),
      Type.Literal('planned'),
      Type.Literal('decommissioning'),
    ]),
  ),
  termination_a: Type.Optional(Type.Record(Type.String(), Type.String(), { readOnly: true })),
  termination_a_id: Type.Integer({ minimum: 0, maximum: 2147483647 }),
  termination_a_type: Type.String(),
  termination_b: Type.Optional(Type.Record(Type.String(), Type.String(), { readOnly: true })),
  termination_b_id: Type.Integer({ minimum: 0, maximum: 2147483647 }),
  termination_b_type: Type.String(),
  type: Type.Optional(
    Type.Union([
      Type.Literal('cat3'),
      Type.Literal('cat5'),
      Type.Literal('cat5e'),
      Type.Literal('cat6'),
      Type.Literal('cat6a'),
      Type.Literal('cat7'),
      Type.Literal('dac-active'),
      Type.Literal('dac-passive'),
      Type.Literal('mrj21-trunk'),
      Type.Literal('coaxial'),
      Type.Literal('mmf'),
      Type.Literal('mmf-om1'),
      Type.Literal('mmf-om2'),
      Type.Literal('mmf-om3'),
      Type.Literal('mmf-om4'),
      Type.Literal('smf'),
      Type.Literal('smf-os1'),
      Type.Literal('smf-os2'),
      Type.Literal('aoc'),
      Type.Literal('power'),
    ]),
  ),
})

export type WritableCable = Static<typeof WritableCableSchema>

export const WritableCircuitSchema = Type.Object({
  cid: Type.String({ minLength: 1, maxLength: 50 }),
  comments: Type.Optional(Type.String()),
  commit_rate: Type.Optional(
    Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
  ),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  install_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  termination_a: Type.Optional(Type.String({ readOnly: true })),
  termination_z: Type.Optional(Type.String({ readOnly: true })),
  type: Type.Integer(),
})

export type WritableCircuit = Static<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  circuit: Type.Integer(),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  port_speed: Type.Integer({ minimum: 0, maximum: 2147483647 }),
  pp_info: Type.Optional(Type.String({ maxLength: 100 })),
  site: Type.Integer(),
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
  xconnect_id: Type.Optional(Type.String({ maxLength: 50 })),
})

export type WritableCircuitTermination = Static<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = Type.Object({
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  group: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  site: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  type: Type.Integer(),
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type WritableCluster = Static<typeof WritableClusterSchema>

export const WritableConfigContextSchema = Type.Object({
  cluster_groups: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  clusters: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  data: Type.String(),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  is_active: Type.Optional(Type.Boolean()),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  platforms: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  regions: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  roles: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  sites: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  tags: Type.Optional(
    Type.Array(Type.String({ pattern: '^[-a-zA-Z0-9_]+$' }), { uniqueItems: true }),
  ),
  tenant_groups: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  tenants: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  weight: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
})

export type WritableConfigContext = Static<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(
    Type.Union(
      [
        Type.Literal('de-9'),
        Type.Literal('db-25'),
        Type.Literal('rj-11'),
        Type.Literal('rj-12'),
        Type.Literal('rj-45'),
        Type.Literal('usb-a'),
        Type.Literal('usb-b'),
        Type.Literal('usb-c'),
        Type.Literal('usb-mini-a'),
        Type.Literal('usb-mini-b'),
        Type.Literal('usb-micro-a'),
        Type.Literal('usb-micro-b'),
        Type.Literal('other'),
      ],
      { description: 'Physical port type' },
    ),
  ),
})

export type WritableConsolePort = Static<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = Type.Object({
  device_type: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  type: Type.Optional(
    Type.Union([
      Type.Literal('de-9'),
      Type.Literal('db-25'),
      Type.Literal('rj-11'),
      Type.Literal('rj-12'),
      Type.Literal('rj-45'),
      Type.Literal('usb-a'),
      Type.Literal('usb-b'),
      Type.Literal('usb-c'),
      Type.Literal('usb-mini-a'),
      Type.Literal('usb-mini-b'),
      Type.Literal('usb-micro-a'),
      Type.Literal('usb-micro-b'),
      Type.Literal('other'),
    ]),
  ),
})

export type WritableConsolePortTemplate = Static<typeof WritableConsolePortTemplateSchema>

export const WritableConsoleServerPortSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(
    Type.Union(
      [
        Type.Literal('de-9'),
        Type.Literal('db-25'),
        Type.Literal('rj-11'),
        Type.Literal('rj-12'),
        Type.Literal('rj-45'),
        Type.Literal('usb-a'),
        Type.Literal('usb-b'),
        Type.Literal('usb-c'),
        Type.Literal('usb-mini-a'),
        Type.Literal('usb-mini-b'),
        Type.Literal('usb-micro-a'),
        Type.Literal('usb-micro-b'),
        Type.Literal('other'),
      ],
      { description: 'Physical port type' },
    ),
  ),
})

export type WritableConsoleServerPort = Static<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = Type.Object({
  device_type: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  type: Type.Optional(
    Type.Union([
      Type.Literal('de-9'),
      Type.Literal('db-25'),
      Type.Literal('rj-11'),
      Type.Literal('rj-12'),
      Type.Literal('rj-45'),
      Type.Literal('usb-a'),
      Type.Literal('usb-b'),
      Type.Literal('usb-c'),
      Type.Literal('usb-mini-a'),
      Type.Literal('usb-mini-b'),
      Type.Literal('usb-micro-a'),
      Type.Literal('usb-micro-b'),
      Type.Literal('other'),
    ]),
  ),
})

export type WritableConsoleServerPortTemplate = Static<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableDeviceBaySchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  installed_device: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type WritableDeviceBay = Static<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = Type.Object({
  device_type: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
})

export type WritableDeviceBayTemplate = Static<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceInterfaceSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
  count_ipaddresses: Type.Optional(Type.Integer({ readOnly: true })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Integer(),
  enabled: Type.Optional(Type.Boolean()),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  lag: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  mac_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  mgmt_only: Type.Optional(
    Type.Boolean({ description: 'This interface is used only for out-of-band management' }),
  ),
  mode: Type.Optional(
    Type.Union([Type.Literal('access'), Type.Literal('tagged'), Type.Literal('tagged-all')]),
  ),
  mtu: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65536 }), Type.Null()])),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  tagged_vlans: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Union([
    Type.Literal('virtual'),
    Type.Literal('lag'),
    Type.Literal('100base-tx'),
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
    Type.Literal('ieee802.11a'),
    Type.Literal('ieee802.11g'),
    Type.Literal('ieee802.11n'),
    Type.Literal('ieee802.11ac'),
    Type.Literal('ieee802.11ad'),
    Type.Literal('ieee802.11ax'),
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
    Type.Literal('128gfc-sfp28'),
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
    Type.Literal('cisco-stackwise'),
    Type.Literal('cisco-stackwise-plus'),
    Type.Literal('cisco-flexstack'),
    Type.Literal('cisco-flexstack-plus'),
    Type.Literal('juniper-vcp'),
    Type.Literal('extreme-summitstack'),
    Type.Literal('extreme-summitstack-128'),
    Type.Literal('extreme-summitstack-256'),
    Type.Literal('extreme-summitstack-512'),
    Type.Literal('other'),
  ]),
  untagged_vlan: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
})

export type WritableDeviceInterface = Static<typeof WritableDeviceInterfaceSchema>

export const WritableDeviceTypeSchema = Type.Object({
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  front_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  is_full_depth: Type.Optional(
    Type.Boolean({ description: 'Device consumes both front and rear rack faces' }),
  ),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  manufacturer: Type.Integer(),
  model: Type.String({ minLength: 1, maxLength: 50 }),
  part_number: Type.Optional(
    Type.String({ maxLength: 50, description: 'Discrete part number (optional)' }),
  ),
  rear_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  subdevice_role: Type.Optional(
    Type.Union([Type.Literal('parent'), Type.Literal('child')], {
      description:
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
    }),
  ),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  u_height: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
})

export type WritableDeviceType = Static<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = Type.Object({
  asset_tag: Type.Optional(
    Type.Union([
      Type.String({ maxLength: 50, description: 'A unique tag used to identify this device' }),
      Type.Null(),
    ]),
  ),
  cluster: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  comments: Type.Optional(Type.String()),
  config_context: Type.Optional(Type.Record(Type.String(), Type.String(), { readOnly: true })),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  device_role: Type.Integer(),
  device_type: Type.Integer(),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  face: Type.Optional(Type.Union([Type.Literal('front'), Type.Literal('rear')])),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  local_context_data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  name: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
  parent_device: Type.Optional(NestedDeviceSchema),
  platform: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  position: Type.Optional(
    Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 32767,
        description: 'The lowest-numbered unit occupied by the device',
      }),
      Type.Null(),
    ]),
  ),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  vc_position: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()])),
  vc_priority: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 255 }), Type.Null()])),
  virtual_chassis: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
})

export type WritableDeviceWithConfigContext = Static<typeof WritableDeviceWithConfigContextSchema>

export const WritableExportTemplateSchema = Type.Object({
  content_type: Type.String(),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  file_extension: Type.Optional(
    Type.String({ maxLength: 15, description: 'Extension to append to the rendered filename' }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  mime_type: Type.Optional(
    Type.String({ maxLength: 50, description: 'Defaults to <code>text/plain</code>' }),
  ),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  template_code: Type.String({
    minLength: 1,
    description:
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
  }),
  template_language: Type.Optional(Type.Union([Type.Literal('django'), Type.Literal('jinja2')])),
})

export type WritableExportTemplate = Static<typeof WritableExportTemplateSchema>

export const WritableFrontPortSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  rear_port: Type.Integer(),
  rear_port_position: Type.Optional(Type.Integer({ minimum: 1, maximum: 64, default: 1 })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Union([
    Type.Literal('8p8c'),
    Type.Literal('110-punch'),
    Type.Literal('bnc'),
    Type.Literal('mrj21'),
    Type.Literal('fc'),
    Type.Literal('lc'),
    Type.Literal('lc-apc'),
    Type.Literal('lsh'),
    Type.Literal('lsh-apc'),
    Type.Literal('mpo'),
    Type.Literal('mtrj'),
    Type.Literal('sc'),
    Type.Literal('sc-apc'),
    Type.Literal('st'),
  ]),
})

export type WritableFrontPort = Static<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = Type.Object({
  device_type: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  rear_port: Type.Integer(),
  rear_port_position: Type.Optional(Type.Integer({ minimum: 1, maximum: 64, default: 1 })),
  type: Type.Union([
    Type.Literal('8p8c'),
    Type.Literal('110-punch'),
    Type.Literal('bnc'),
    Type.Literal('mrj21'),
    Type.Literal('fc'),
    Type.Literal('lc'),
    Type.Literal('lc-apc'),
    Type.Literal('lsh'),
    Type.Literal('lsh-apc'),
    Type.Literal('mpo'),
    Type.Literal('mtrj'),
    Type.Literal('sc'),
    Type.Literal('sc-apc'),
    Type.Literal('st'),
  ]),
})

export type WritableFrontPortTemplate = Static<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = Type.Object({
  address: Type.String({ description: 'IPv4 or IPv6 address (with mask)' }),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  dns_name: Type.Optional(
    Type.String({
      pattern: '^[0-9A-Za-z._-]+$',
      maxLength: 255,
      description: 'Hostname or FQDN (not case-sensitive)',
    }),
  ),
  family: Type.Optional(Type.String({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  interface: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  nat_inside: Type.Optional(
    Type.Union([
      Type.Integer({ description: 'The IP for which this address is the "outside" IP' }),
      Type.Null(),
    ]),
  ),
  nat_outside: Type.Integer(),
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
      ],
      { description: 'The operational status of this IP' },
    ),
  ),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  vrf: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
})

export type WritableIPAddress = Static<typeof WritableIPAddressSchema>

export const WritableInterfaceTemplateSchema = Type.Object({
  device_type: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  mgmt_only: Type.Optional(Type.Boolean()),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  type: Type.Union([
    Type.Literal('virtual'),
    Type.Literal('lag'),
    Type.Literal('100base-tx'),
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
    Type.Literal('ieee802.11a'),
    Type.Literal('ieee802.11g'),
    Type.Literal('ieee802.11n'),
    Type.Literal('ieee802.11ac'),
    Type.Literal('ieee802.11ad'),
    Type.Literal('ieee802.11ax'),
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
    Type.Literal('128gfc-sfp28'),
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
    Type.Literal('cisco-stackwise'),
    Type.Literal('cisco-stackwise-plus'),
    Type.Literal('cisco-flexstack'),
    Type.Literal('cisco-flexstack-plus'),
    Type.Literal('juniper-vcp'),
    Type.Literal('extreme-summitstack'),
    Type.Literal('extreme-summitstack-128'),
    Type.Literal('extreme-summitstack-256'),
    Type.Literal('extreme-summitstack-512'),
    Type.Literal('other'),
  ]),
})

export type WritableInterfaceTemplate = Static<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = Type.Object({
  asset_tag: Type.Optional(
    Type.Union([
      Type.String({ maxLength: 50, description: 'A unique tag used to identify this item' }),
      Type.Null(),
    ]),
  ),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Integer(),
  discovered: Type.Optional(
    Type.Boolean({ description: 'This item was automatically discovered' }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  manufacturer: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  part_id: Type.Optional(
    Type.String({ maxLength: 50, description: 'Manufacturer-assigned part identifier' }),
  ),
  serial: Type.Optional(Type.String({ maxLength: 50 })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type WritableInventoryItem = Static<typeof WritableInventoryItemSchema>

export const WritablePlatformSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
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
      Type.String({
        description: 'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
      }),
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
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type WritablePlatform = Static<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = Type.Object({
  amperage: Type.Optional(Type.Integer({ minimum: 1, maximum: 32767 })),
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  max_utilization: Type.Optional(
    Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum permissible draw (percentage)',
    }),
  ),
  name: Type.String({ minLength: 1, maxLength: 50 }),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(Type.Union([Type.Literal('primary'), Type.Literal('redundant')])),
  voltage: Type.Optional(Type.Integer({ minimum: -32768, maximum: 32767 })),
})

export type WritablePowerFeed = Static<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Integer(),
  feed_leg: Type.Optional(
    Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')], {
      description: 'Phase (for three-phase feeds)',
    }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  power_port: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(
    Type.Union(
      [
        Type.Literal('iec-60320-c5'),
        Type.Literal('iec-60320-c7'),
        Type.Literal('iec-60320-c13'),
        Type.Literal('iec-60320-c15'),
        Type.Literal('iec-60320-c19'),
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
        Type.Literal('nema-l21-20r'),
        Type.Literal('nema-l21-30r'),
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
        Type.Literal('hdot-cx'),
      ],
      { description: 'Physical port type' },
    ),
  ),
})

export type WritablePowerOutlet = Static<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = Type.Object({
  device_type: Type.Integer(),
  feed_leg: Type.Optional(
    Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')], {
      description: 'Phase (for three-phase feeds)',
    }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  power_port: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  type: Type.Optional(
    Type.Union([
      Type.Literal('iec-60320-c5'),
      Type.Literal('iec-60320-c7'),
      Type.Literal('iec-60320-c13'),
      Type.Literal('iec-60320-c15'),
      Type.Literal('iec-60320-c19'),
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
      Type.Literal('nema-l21-20r'),
      Type.Literal('nema-l21-30r'),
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
      Type.Literal('hdot-cx'),
    ]),
  ),
})

export type WritablePowerOutletTemplate = Static<typeof WritablePowerOutletTemplateSchema>

export const WritablePowerPanelSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  powerfeed_count: Type.Optional(Type.Integer({ readOnly: true })),
  rack_group: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  site: Type.Integer(),
})

export type WritablePowerPanel = Static<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = Type.Object({
  allocated_draw: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 1, maximum: 32767, description: 'Allocated power draw (watts)' }),
      Type.Null(),
    ]),
  ),
  cable: Type.Optional(NestedCableSchema),
  connected_endpoint: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Type.Optional(Type.String({ readOnly: true })),
  connection_status: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  maximum_draw: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 1, maximum: 32767, description: 'Maximum power draw (watts)' }),
      Type.Null(),
    ]),
  ),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Optional(
    Type.Union(
      [
        Type.Literal('iec-60320-c6'),
        Type.Literal('iec-60320-c8'),
        Type.Literal('iec-60320-c14'),
        Type.Literal('iec-60320-c16'),
        Type.Literal('iec-60320-c20'),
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
        Type.Literal('nema-l21-20p'),
        Type.Literal('nema-l21-30p'),
        Type.Literal('cs6361c'),
        Type.Literal('cs6365c'),
        Type.Literal('cs8165c'),
        Type.Literal('cs8265c'),
        Type.Literal('cs8365c'),
        Type.Literal('cs8465c'),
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
      ],
      { description: 'Physical port type' },
    ),
  ),
})

export type WritablePowerPort = Static<typeof WritablePowerPortSchema>

export const WritablePowerPortTemplateSchema = Type.Object({
  allocated_draw: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 1, maximum: 32767, description: 'Allocated power draw (watts)' }),
      Type.Null(),
    ]),
  ),
  device_type: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  maximum_draw: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 1, maximum: 32767, description: 'Maximum power draw (watts)' }),
      Type.Null(),
    ]),
  ),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  type: Type.Optional(
    Type.Union([
      Type.Literal('iec-60320-c6'),
      Type.Literal('iec-60320-c8'),
      Type.Literal('iec-60320-c14'),
      Type.Literal('iec-60320-c16'),
      Type.Literal('iec-60320-c20'),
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
      Type.Literal('nema-l21-20p'),
      Type.Literal('nema-l21-30p'),
      Type.Literal('cs6361c'),
      Type.Literal('cs6365c'),
      Type.Literal('cs8165c'),
      Type.Literal('cs8265c'),
      Type.Literal('cs8365c'),
      Type.Literal('cs8465c'),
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
    ]),
  ),
})

export type WritablePowerPortTemplate = Static<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  family: Type.Optional(Type.String({ readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  is_pool: Type.Optional(
    Type.Boolean({ description: 'All IP addresses within this prefix are considered usable' }),
  ),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  prefix: Type.String({ description: 'IPv4 or IPv6 network with mask' }),
  role: Type.Optional(
    Type.Union([Type.Integer({ description: 'The primary function of this prefix' }), Type.Null()]),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  vlan: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  vrf: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
})

export type WritablePrefix = Static<typeof WritablePrefixSchema>

export const WritableRackSchema = Type.Object({
  asset_tag: Type.Optional(
    Type.Union([
      Type.String({ maxLength: 50, description: 'A unique tag used to identify this rack' }),
      Type.Null(),
    ]),
  ),
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  desc_units: Type.Optional(Type.Boolean({ description: 'Units are numbered top-to-bottom' })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  facility_id: Type.Optional(
    Type.Union([
      Type.String({ maxLength: 50, description: 'Locally-assigned identifier' }),
      Type.Null(),
    ]),
  ),
  group: Type.Optional(Type.Union([Type.Integer({ description: 'Assigned group' }), Type.Null()])),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  outer_depth: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 0, maximum: 32767, description: 'Outer dimension of rack (depth)' }),
      Type.Null(),
    ]),
  ),
  outer_unit: Type.Optional(Type.Union([Type.Literal('mm'), Type.Literal('in')])),
  outer_width: Type.Optional(
    Type.Union([
      Type.Integer({ minimum: 0, maximum: 32767, description: 'Outer dimension of rack (width)' }),
      Type.Null(),
    ]),
  ),
  powerfeed_count: Type.Optional(Type.Integer({ readOnly: true })),
  role: Type.Optional(Type.Union([Type.Integer({ description: 'Functional role' }), Type.Null()])),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  type: Type.Optional(
    Type.Union([
      Type.Literal('2-post-frame'),
      Type.Literal('4-post-frame'),
      Type.Literal('4-post-cabinet'),
      Type.Literal('wall-frame'),
      Type.Literal('wall-cabinet'),
    ]),
  ),
  u_height: Type.Optional(
    Type.Integer({ minimum: 1, maximum: 100, description: 'Height in rack units' }),
  ),
  width: Type.Optional(
    Type.Union([Type.Literal(10), Type.Literal(19), Type.Literal(21), Type.Literal(23)], {
      description: 'Rail-to-rail width',
    }),
  ),
})

export type WritableRack = Static<typeof WritableRackSchema>

export const WritableRackGroupSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  rack_count: Type.Optional(Type.Integer({ readOnly: true })),
  site: Type.Integer(),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type WritableRackGroup = Static<typeof WritableRackGroupSchema>

export const WritableRackReservationSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  description: Type.String({ minLength: 1, maxLength: 200 }),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  rack: Type.Integer(),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  units: Type.Array(Type.Integer({ minimum: 0, maximum: 32767 })),
  user: Type.Integer(),
})

export type WritableRackReservation = Static<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = Type.Object({
  cable: Type.Optional(NestedCableSchema),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  positions: Type.Optional(Type.Integer({ minimum: 1, maximum: 64 })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Union([
    Type.Literal('8p8c'),
    Type.Literal('110-punch'),
    Type.Literal('bnc'),
    Type.Literal('mrj21'),
    Type.Literal('fc'),
    Type.Literal('lc'),
    Type.Literal('lc-apc'),
    Type.Literal('lsh'),
    Type.Literal('lsh-apc'),
    Type.Literal('mpo'),
    Type.Literal('mtrj'),
    Type.Literal('sc'),
    Type.Literal('sc-apc'),
    Type.Literal('st'),
  ]),
})

export type WritableRearPort = Static<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = Type.Object({
  device_type: Type.Integer(),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  positions: Type.Optional(Type.Integer({ minimum: 1, maximum: 64 })),
  type: Type.Union([
    Type.Literal('8p8c'),
    Type.Literal('110-punch'),
    Type.Literal('bnc'),
    Type.Literal('mrj21'),
    Type.Literal('fc'),
    Type.Literal('lc'),
    Type.Literal('lc-apc'),
    Type.Literal('lsh'),
    Type.Literal('lsh-apc'),
    Type.Literal('mpo'),
    Type.Literal('mtrj'),
    Type.Literal('sc'),
    Type.Literal('sc-apc'),
    Type.Literal('st'),
  ]),
})

export type WritableRearPortTemplate = Static<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  site_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
})

export type WritableRegion = Static<typeof WritableRegionSchema>

export const WritableSecretSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  device: Type.Integer(),
  hash: Type.Optional(Type.String({ minLength: 1, readOnly: true })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.Optional(Type.String({ maxLength: 100 })),
  plaintext: Type.String({ minLength: 1 }),
  role: Type.Integer(),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type WritableSecret = Static<typeof WritableSecretSchema>

export const WritableServiceSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  ipaddresses: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 30 }),
  port: Type.Integer({ minimum: 1, maximum: 65535 }),
  protocol: Type.Union([Type.Literal('tcp'), Type.Literal('udp')]),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  virtual_machine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
})

export type WritableService = Static<typeof WritableServiceSchema>

export const WritableSiteSchema = Type.Object({
  asn: Type.Optional(
    Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 4294967295,
        description: '32-bit autonomous system number',
      }),
      Type.Null(),
    ]),
  ),
  circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
  comments: Type.Optional(Type.String()),
  contact_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
  contact_name: Type.Optional(Type.String({ maxLength: 50 })),
  contact_phone: Type.Optional(Type.String({ maxLength: 20 })),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  facility: Type.Optional(
    Type.String({ maxLength: 50, description: 'Local facility ID or description' }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  latitude: Type.Optional(
    Type.Union([Type.String({ description: 'GPS coordinate (latitude)' }), Type.Null()]),
  ),
  longitude: Type.Optional(
    Type.Union([Type.String({ description: 'GPS coordinate (longitude)' }), Type.Null()]),
  ),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  physical_address: Type.Optional(Type.String({ maxLength: 200 })),
  prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
  rack_count: Type.Optional(Type.Integer({ readOnly: true })),
  region: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  shipping_address: Type.Optional(Type.String({ maxLength: 200 })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  status: Type.Optional(
    Type.Union([Type.Literal('active'), Type.Literal('planned'), Type.Literal('retired')]),
  ),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  time_zone: Type.Optional(Type.String()),
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
  vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type WritableSite = Static<typeof WritableSiteSchema>

export const WritableTenantSchema = Type.Object({
  circuit_count: Type.Optional(Type.Integer({ readOnly: true })),
  cluster_count: Type.Optional(Type.Integer({ readOnly: true })),
  comments: Type.Optional(Type.String()),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  device_count: Type.Optional(Type.Integer({ readOnly: true })),
  group: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  ipaddress_count: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 30 }),
  prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
  rack_count: Type.Optional(Type.Integer({ readOnly: true })),
  site_count: Type.Optional(Type.Integer({ readOnly: true })),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  virtualmachine_count: Type.Optional(Type.Integer({ readOnly: true })),
  vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
  vrf_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type WritableTenant = Static<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  tenant_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type WritableTenantGroup = Static<typeof WritableTenantGroupSchema>

export const WritableVLANSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  group: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  prefix_count: Type.Optional(Type.Integer({ readOnly: true })),
  role: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  site: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  status: Type.Optional(
    Type.Union([Type.Literal('active'), Type.Literal('reserved'), Type.Literal('deprecated')]),
  ),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  vid: Type.Integer({ minimum: 1, maximum: 4094 }),
})

export type WritableVLAN = Static<typeof WritableVLANSchema>

export const WritableVLANGroupSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
  site: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 50 }),
  vlan_count: Type.Optional(Type.Integer({ readOnly: true })),
})

export type WritableVLANGroup = Static<typeof WritableVLANGroupSchema>

export const WritableVRFSchema = Type.Object({
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  description: Type.Optional(Type.String({ maxLength: 200 })),
  display_name: Type.Optional(Type.String({ readOnly: true })),
  enforce_unique: Type.Optional(
    Type.Boolean({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' }),
  ),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  ipaddress_count: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  name: Type.String({ minLength: 1, maxLength: 50 }),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
})

export type WritableVRF = Static<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = Type.Object({
  domain: Type.Optional(Type.String({ maxLength: 30 })),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  master: Type.Integer(),
  member_count: Type.Optional(Type.Integer({ readOnly: true })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
})

export type WritableVirtualChassis = Static<typeof WritableVirtualChassisSchema>

export const WritableVirtualMachineInterfaceSchema = Type.Object({
  description: Type.Optional(Type.String({ maxLength: 200 })),
  enabled: Type.Optional(Type.Boolean()),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  mac_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  mode: Type.Optional(
    Type.Union([Type.Literal('access'), Type.Literal('tagged'), Type.Literal('tagged-all')]),
  ),
  mtu: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65536 }), Type.Null()])),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  tagged_vlans: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  type: Type.Union([
    Type.Literal('virtual'),
    Type.Literal('lag'),
    Type.Literal('100base-tx'),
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
    Type.Literal('ieee802.11a'),
    Type.Literal('ieee802.11g'),
    Type.Literal('ieee802.11n'),
    Type.Literal('ieee802.11ac'),
    Type.Literal('ieee802.11ad'),
    Type.Literal('ieee802.11ax'),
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
    Type.Literal('128gfc-sfp28'),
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
    Type.Literal('cisco-stackwise'),
    Type.Literal('cisco-stackwise-plus'),
    Type.Literal('cisco-flexstack'),
    Type.Literal('cisco-flexstack-plus'),
    Type.Literal('juniper-vcp'),
    Type.Literal('extreme-summitstack'),
    Type.Literal('extreme-summitstack-128'),
    Type.Literal('extreme-summitstack-256'),
    Type.Literal('extreme-summitstack-512'),
    Type.Literal('other'),
  ]),
  untagged_vlan: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  virtual_machine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
})

export type WritableVirtualMachineInterface = Static<typeof WritableVirtualMachineInterfaceSchema>

export const WritableVirtualMachineWithConfigContextSchema = Type.Object({
  cluster: Type.Integer(),
  comments: Type.Optional(Type.String()),
  config_context: Type.Optional(Type.Record(Type.String(), Type.String(), { readOnly: true })),
  created: Type.Optional(Type.String({ format: 'date', readOnly: true })),
  custom_fields: Type.Optional(Type.Object({}, { default: {} })),
  disk: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()])),
  id: Type.Optional(Type.Integer({ readOnly: true })),
  last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  local_context_data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  memory: Type.Optional(
    Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
  ),
  name: Type.String({ minLength: 1, maxLength: 64 }),
  platform: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  primary_ip: Type.Optional(Type.String({ readOnly: true })),
  primary_ip4: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  primary_ip6: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  role: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  site: Type.Optional(Type.String({ readOnly: true })),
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
  tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  tenant: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  vcpus: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()])),
})

export type WritableVirtualMachineWithConfigContext = Static<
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
