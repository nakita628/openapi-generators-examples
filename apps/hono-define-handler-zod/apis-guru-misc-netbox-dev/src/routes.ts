import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NestedTagSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .min(1)
    .max(6)
    .exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z.string().min(1).max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedTag = z.infer<typeof NestedTagSchema>

export const NestedTenantSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedTenant = z.infer<typeof NestedTenantSchema>

export const ASNSchema = z.object({
  asn: z.int().min(1).max(4294967295).meta({ description: '32-bit autonomous system number' }),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  provider_count: z.int().meta({ readOnly: true }).exactOptional(),
  rir: z.int(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ASN = z.infer<typeof ASNSchema>

export const NestedRIRSchema = z.object({
  aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedRIR = z.infer<typeof NestedRIRSchema>

export const AggregateSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  date_added: z.iso.date().nullable().exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  family: z
    .object({ label: z.enum(['IPv4', 'IPv6']), value: z.union([z.literal(4), z.literal(6)]) })
    .meta({ readOnly: true })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  prefix: z.string(),
  rir: NestedRIRSchema,
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Aggregate = z.infer<typeof AggregateSchema>

export const NestedVRFSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
    rd: z
      .string()
      .max(21)
      .nullable()
      .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
      .exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedVRF = z.infer<typeof NestedVRFSchema>

export const AvailableIPSchema = z.object({
  address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  family: z.int().meta({ readOnly: true }).exactOptional(),
  vrf: NestedVRFSchema.exactOptional(),
})

export type AvailableIP = z.infer<typeof AvailableIPSchema>

export const AvailablePrefixSchema = z.object({
  family: z.int().meta({ readOnly: true }).exactOptional(),
  prefix: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  vrf: NestedVRFSchema.exactOptional(),
})

export type AvailablePrefix = z.infer<typeof AvailablePrefixSchema>

export const NestedVLANGroupSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type NestedVLANGroup = z.infer<typeof NestedVLANGroupSchema>

export const AvailableVLANSchema = z.object({
  group: NestedVLANGroupSchema.exactOptional(),
  vid: z.int().meta({ readOnly: true }).exactOptional(),
})

export type AvailableVLAN = z.infer<typeof AvailableVLANSchema>

export const GenericObjectSchema = z.object({
  object: z.object({}).meta({ readOnly: true }).exactOptional(),
  object_id: z.int(),
  object_type: z.string(),
})

export type GenericObject = z.infer<typeof GenericObjectSchema>

export const CableSchema = z.object({
  a_terminations: z.array(GenericObjectSchema).exactOptional(),
  b_terminations: z.array(GenericObjectSchema).exactOptional(),
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(100).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  length: z.number().nullable().exactOptional(),
  length_unit: z
    .object({
      label: z.enum(['Kilometers', 'Meters', 'Centimeters', 'Miles', 'Feet', 'Inches']),
      value: z.enum(['km', 'm', 'cm', 'mi', 'ft', 'in']),
    })
    .exactOptional(),
  status: z
    .object({
      label: z.enum(['Connected', 'Planned', 'Decommissioning']),
      value: z.enum(['connected', 'planned', 'decommissioning']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Cable = z.infer<typeof CableSchema>

export const CableTerminationSchema = z.object({
  cable: z.int(),
  cable_end: z.enum(['A', 'B']),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  termination: z.object({}).meta({ readOnly: true }).exactOptional(),
  termination_id: z.int().min(0).max(9223372036854776000),
  termination_type: z.string(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type CableTermination = z.infer<typeof CableTerminationSchema>

export const NestedProviderSchema = z.object({
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedProvider = z.infer<typeof NestedProviderSchema>

export const NestedProviderNetworkSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedProviderNetwork = z.infer<typeof NestedProviderNetworkSchema>

export const NestedSiteSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedSite = z.infer<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = z.object({
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  port_speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
  provider_network: NestedProviderNetworkSchema,
  site: NestedSiteSchema,
  upstream_speed: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Upstream speed, if different from port speed' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  xconnect_id: z.string().max(50).exactOptional(),
})

export type CircuitCircuitTermination = z.infer<typeof CircuitCircuitTerminationSchema>

export const NestedCircuitTypeSchema = z.object({
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedCircuitType = z.infer<typeof NestedCircuitTypeSchema>

export const CircuitSchema = z.object({
  cid: z.string().min(1).max(100),
  comments: z.string().exactOptional(),
  commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  install_date: z.iso.date().nullable().exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  provider: NestedProviderSchema,
  status: z
    .object({
      label: z.enum([
        'Planned',
        'Provisioning',
        'Active',
        'Offline',
        'Deprovisioning',
        'Decommissioned',
      ]),
      value: z.enum([
        'planned',
        'provisioning',
        'active',
        'offline',
        'deprovisioning',
        'decommissioned',
      ]),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  termination_a: CircuitCircuitTerminationSchema.exactOptional(),
  termination_date: z.iso.date().nullable().exactOptional(),
  termination_z: CircuitCircuitTerminationSchema.exactOptional(),
  type: NestedCircuitTypeSchema,
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Circuit = z.infer<typeof CircuitSchema>

export const NestedCableSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(100).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedCable = z.infer<typeof NestedCableSchema>

export const NestedCircuitSchema = z.object({
  cid: z.string().min(1).max(100),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedCircuit = z.infer<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  circuit: NestedCircuitSchema,
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  port_speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
  pp_info: z.string().max(100).exactOptional(),
  provider_network: NestedProviderNetworkSchema.exactOptional(),
  site: NestedSiteSchema.exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  term_side: z.enum(['A', 'Z']),
  upstream_speed: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Upstream speed, if different from port speed' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  xconnect_id: z.string().max(50).exactOptional(),
})

export type CircuitTermination = z.infer<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = z.object({
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type CircuitType = z.infer<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = z.object({
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedClusterGroup = z.infer<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = z.object({
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedClusterType = z.infer<typeof NestedClusterTypeSchema>

export const ClusterSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group: NestedClusterGroupSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  site: NestedSiteSchema.exactOptional(),
  status: z
    .object({
      label: z.enum(['Planned', 'Staging', 'Active', 'Decommissioning', 'Offline']),
      value: z.enum(['planned', 'staging', 'active', 'decommissioning', 'offline']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  type: NestedClusterTypeSchema,
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Cluster = z.infer<typeof ClusterSchema>

export const ClusterGroupSchema = z.object({
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ClusterGroup = z.infer<typeof ClusterGroupSchema>

export const ClusterTypeSchema = z.object({
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ClusterType = z.infer<typeof ClusterTypeSchema>

export const ModuleNestedModuleBaySchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ModuleNestedModuleBay = z.infer<typeof ModuleNestedModuleBaySchema>

export const ComponentNestedModuleSchema = z
  .object({
    device: z.int(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    module_bay: ModuleNestedModuleBaySchema.exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type ComponentNestedModule = z.infer<typeof ComponentNestedModuleSchema>

export const NestedClusterSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedCluster = z.infer<typeof NestedClusterSchema>

export const NestedManufacturerSchema = z.object({
  devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedManufacturer = z.infer<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = z.object({
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  manufacturer: NestedManufacturerSchema.exactOptional(),
  model: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedDeviceType = z.infer<typeof NestedDeviceTypeSchema>

export const NestedLocationSchema = z
  .object({
    _depth: z.int().meta({ readOnly: true }).exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    rack_count: z.int().meta({ readOnly: true }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedLocation = z.infer<typeof NestedLocationSchema>

export const NestedPlatformSchema = z
  .object({
    device_count: z.int().meta({ readOnly: true }).exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedPlatform = z.infer<typeof NestedPlatformSchema>

export const NestedRegionSchema = z
  .object({
    _depth: z.int().meta({ readOnly: true }).exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    site_count: z.int().meta({ readOnly: true }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedRegion = z.infer<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = z.object({
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type NestedDeviceRole = z.infer<typeof NestedDeviceRoleSchema>

export const NestedSiteGroupSchema = z
  .object({
    _depth: z.int().meta({ readOnly: true }).exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    site_count: z.int().meta({ readOnly: true }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedSiteGroup = z.infer<typeof NestedSiteGroupSchema>

export const NestedTenantGroupSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedTenantGroup = z.infer<typeof NestedTenantGroupSchema>

export const ConfigContextSchema = z.object({
  cluster_groups: z
    .array(NestedClusterGroupSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  cluster_types: z
    .array(NestedClusterTypeSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  clusters: z
    .array(NestedClusterSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  data: z.object({}),
  description: z.string().max(200).exactOptional(),
  device_types: z
    .array(NestedDeviceTypeSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_active: z.boolean().exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  locations: z
    .array(NestedLocationSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  name: z.string().min(1).max(100),
  platforms: z
    .array(NestedPlatformSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  regions: z
    .array(NestedRegionSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  roles: z
    .array(NestedDeviceRoleSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  site_groups: z
    .array(NestedSiteGroupSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  sites: z
    .array(NestedSiteSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z
    .array(z.string().regex(/^[-\w]+$/))
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tenant_groups: z
    .array(NestedTenantGroupSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tenants: z
    .array(NestedTenantSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  weight: z.int().min(0).max(32767).exactOptional(),
})

export type ConfigContext = z.infer<typeof ConfigContextSchema>

export const NestedDeviceSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().max(64).nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedDevice = z.infer<typeof NestedDeviceSchema>

export const ConsolePortSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  module: ComponentNestedModuleSchema.exactOptional(),
  name: z.string().min(1).max(64),
  speed: z
    .object({
      label: z.enum([
        '1200 bps',
        '2400 bps',
        '4800 bps',
        '9600 bps',
        '19.2 kbps',
        '38.4 kbps',
        '57.6 kbps',
        '115.2 kbps',
      ]),
      value: z.union([
        z.literal(1200),
        z.literal(2400),
        z.literal(4800),
        z.literal(9600),
        z.literal(19200),
        z.literal(38400),
        z.literal(57600),
        z.literal(115200),
      ]),
    })
    .nullable()
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ConsolePort = z.infer<typeof ConsolePortSchema>

export const NestedModuleTypeSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    manufacturer: NestedManufacturerSchema.exactOptional(),
    model: z.string().min(1).max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedModuleType = z.infer<typeof NestedModuleTypeSchema>

export const ConsolePortTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: NestedDeviceTypeSchema.exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_type: NestedModuleTypeSchema.exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ConsolePortTemplate = z.infer<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  module: ComponentNestedModuleSchema.exactOptional(),
  name: z.string().min(1).max(64),
  speed: z
    .object({
      label: z.enum([
        '1200 bps',
        '2400 bps',
        '4800 bps',
        '9600 bps',
        '19.2 kbps',
        '38.4 kbps',
        '57.6 kbps',
        '115.2 kbps',
      ]),
      value: z.union([
        z.literal(1200),
        z.literal(2400),
        z.literal(4800),
        z.literal(9600),
        z.literal(19200),
        z.literal(38400),
        z.literal(57600),
        z.literal(115200),
      ]),
    })
    .nullable()
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ConsoleServerPort = z.infer<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: NestedDeviceTypeSchema.exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_type: NestedModuleTypeSchema.exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ConsoleServerPortTemplate = z.infer<typeof ConsoleServerPortTemplateSchema>

export const NestedContactGroupSchema = z
  .object({
    _depth: z.int().meta({ readOnly: true }).exactOptional(),
    contact_count: z.int().meta({ readOnly: true }).exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedContactGroup = z.infer<typeof NestedContactGroupSchema>

export const ContactSchema = z.object({
  address: z.string().max(200).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  email: z.email().max(254).exactOptional(),
  group: NestedContactGroupSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link: z.url().max(200).exactOptional(),
  name: z.string().min(1).max(100),
  phone: z.string().max(50).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  title: z.string().max(100).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Contact = z.infer<typeof ContactSchema>

export const NestedContactSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedContact = z.infer<typeof NestedContactSchema>

export const NestedContactRoleSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedContactRole = z.infer<typeof NestedContactRoleSchema>

export const ContactAssignmentSchema = z.object({
  contact: NestedContactSchema,
  content_type: z.string(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  object: z.object({}).meta({ readOnly: true }).exactOptional(),
  object_id: z.int().min(0).max(9223372036854776000),
  priority: z
    .object({
      label: z.enum(['Primary', 'Secondary', 'Tertiary', 'Inactive']),
      value: z.enum(['primary', 'secondary', 'tertiary', 'inactive']),
    })
    .exactOptional(),
  role: NestedContactRoleSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ContactAssignment = z.infer<typeof ContactAssignmentSchema>

export const ContactGroupSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  contact_count: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: NestedContactGroupSchema.exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ContactGroup = z.infer<typeof ContactGroupSchema>

export const ContactRoleSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ContactRole = z.infer<typeof ContactRoleSchema>

export const ContentTypeSchema = z.object({
  app_label: z.string().min(1).max(100),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  model: z.string().min(1).max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ContentType = z.infer<typeof ContentTypeSchema>

export const CustomFieldSchema = z.object({
  choices: z
    .array(z.string().min(1).max(100))
    .nullable()
    .meta({ description: 'Comma-separated list of available choices (for selection fields)' })
    .exactOptional(),
  content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  data_type: z.string().meta({ readOnly: true }).exactOptional(),
  default: z
    .object({})
    .nullable()
    .meta({
      description:
        'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
    })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  filter_logic: z
    .object({
      label: z.enum(['Disabled', 'Loose', 'Exact']),
      value: z.enum(['disabled', 'loose', 'exact']),
    })
    .exactOptional(),
  group_name: z
    .string()
    .max(50)
    .meta({ description: 'Custom fields within the same group will be displayed together' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z
    .string()
    .max(50)
    .meta({
      description:
        "Name of the field as displayed to users (if not provided, the field's name will be used)",
    })
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .regex(/^[a-z0-9_]+$/)
    .min(1)
    .max(50)
    .meta({ description: 'Internal field name' }),
  object_type: z.string().exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'If true, this field is required when creating new objects or editing an existing object.',
    })
    .exactOptional(),
  search_weight: z
    .int()
    .min(0)
    .max(32767)
    .meta({
      description:
        'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
    })
    .exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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
  ui_visibility: z
    .object({
      label: z.enum(['Read/Write', 'Read-only', 'Hidden']),
      value: z.enum(['read-write', 'read-only', 'hidden']),
    })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  validation_maximum: z
    .int()
    .min(-2147483648)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Maximum allowed value (for numeric fields)' })
    .exactOptional(),
  validation_minimum: z
    .int()
    .min(-2147483648)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Minimum allowed value (for numeric fields)' })
    .exactOptional(),
  validation_regex: z
    .string()
    .max(500)
    .meta({
      description:
        'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
    })
    .exactOptional(),
  weight: z
    .int()
    .min(0)
    .max(32767)
    .meta({ description: 'Fields with higher weights appear lower in a form.' })
    .exactOptional(),
})

export type CustomField = z.infer<typeof CustomFieldSchema>

export const CustomLinkSchema = z.object({
  button_class: z
    .enum([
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
    ])
    .meta({
      description: 'The class of the first link in a group will be used for the dropdown button',
    })
    .exactOptional(),
  content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  enabled: z.boolean().exactOptional(),
  group_name: z
    .string()
    .max(50)
    .meta({ description: 'Links with the same group will appear as a dropdown menu' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_text: z.string().min(1).meta({ description: 'Jinja2 template code for link text' }),
  link_url: z.string().min(1).meta({ description: 'Jinja2 template code for link URL' }),
  name: z.string().min(1).max(100),
  new_window: z
    .boolean()
    .meta({ description: 'Force link to open in a new window' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  weight: z.int().min(0).max(32767).exactOptional(),
})

export type CustomLink = z.infer<typeof CustomLinkSchema>

export const NestedIPAddressSchema = z.object({
  address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  family: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedIPAddress = z.infer<typeof NestedIPAddressSchema>

export const NestedRackSchema = z
  .object({
    device_count: z.int().meta({ readOnly: true }).exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedRack = z.infer<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    master: NestedDeviceSchema,
    member_count: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedVirtualChassis = z.infer<typeof NestedVirtualChassisSchema>

export const DeviceSchema = z.object({
  airflow: z
    .object({
      label: z.enum([
        'Front to rear',
        'Rear to front',
        'Left to right',
        'Right to left',
        'Side to rear',
        'Passive',
        'Mixed',
      ]),
      value: z.enum([
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ]),
    })
    .exactOptional(),
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this device' })
    .exactOptional(),
  cluster: NestedClusterSchema.exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  face: z
    .object({ label: z.enum(['Front', 'Rear']), value: z.enum(['front', 'rear']) })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  local_context_data: z.object({}).nullable().exactOptional(),
  location: NestedLocationSchema.exactOptional(),
  name: z.string().max(64).nullable().exactOptional(),
  parent_device: NestedDeviceSchema.exactOptional(),
  platform: NestedPlatformSchema.exactOptional(),
  position: z.number().min(0.5).nullable().exactOptional(),
  primary_ip: NestedIPAddressSchema.exactOptional(),
  primary_ip4: NestedIPAddressSchema.exactOptional(),
  primary_ip6: NestedIPAddressSchema.exactOptional(),
  rack: NestedRackSchema.exactOptional(),
  serial: z.string().max(50).exactOptional(),
  site: NestedSiteSchema,
  status: z
    .object({
      label: z.enum([
        'Offline',
        'Active',
        'Planned',
        'Staged',
        'Failed',
        'Inventory',
        'Decommissioning',
      ]),
      value: z.enum([
        'offline',
        'active',
        'planned',
        'staged',
        'failed',
        'inventory',
        'decommissioning',
      ]),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vc_position: z.int().min(0).max(255).nullable().exactOptional(),
  vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
  virtual_chassis: NestedVirtualChassisSchema.exactOptional(),
})

export type Device = z.infer<typeof DeviceSchema>

export const DeviceBaySchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  installed_device: NestedDeviceSchema.exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(64),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type DeviceBay = z.infer<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: NestedDeviceTypeSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type DeviceBayTemplate = z.infer<typeof DeviceBayTemplateSchema>

export const DeviceNAPALMSchema = z.object({ method: z.object({}) })

export type DeviceNAPALM = z.infer<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .min(1)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  vm_role: z
    .boolean()
    .meta({ description: 'Virtual machines may be assigned to this role' })
    .exactOptional(),
})

export type DeviceRole = z.infer<typeof DeviceRoleSchema>

export const DeviceTypeSchema = z.object({
  airflow: z
    .object({
      label: z.enum([
        'Front to rear',
        'Rear to front',
        'Left to right',
        'Right to left',
        'Side to rear',
        'Passive',
        'Mixed',
      ]),
      value: z.enum([
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ]),
    })
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  front_image: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_full_depth: z
    .boolean()
    .meta({ description: 'Device consumes both front and rear rack faces' })
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  manufacturer: NestedManufacturerSchema,
  model: z.string().min(1).max(100),
  part_number: z
    .string()
    .max(50)
    .meta({ description: 'Discrete part number (optional)' })
    .exactOptional(),
  rear_image: z.url().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  subdevice_role: z
    .object({ label: z.enum(['Parent', 'Child']), value: z.enum(['parent', 'child']) })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  u_height: z.number().min(0).default(1).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  weight: z.number().nullable().exactOptional(),
  weight_unit: z
    .object({
      label: z.enum(['Kilograms', 'Grams', 'Pounds', 'Ounces']),
      value: z.enum(['kg', 'g', 'lb', 'oz']),
    })
    .exactOptional(),
})

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = z.object({
  airflow: z
    .object({
      label: z.enum([
        'Front to rear',
        'Rear to front',
        'Left to right',
        'Right to left',
        'Side to rear',
        'Passive',
        'Mixed',
      ]),
      value: z.enum([
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ]),
    })
    .exactOptional(),
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this device' })
    .exactOptional(),
  cluster: NestedClusterSchema.exactOptional(),
  comments: z.string().exactOptional(),
  config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  face: z
    .object({ label: z.enum(['Front', 'Rear']), value: z.enum(['front', 'rear']) })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  local_context_data: z.object({}).nullable().exactOptional(),
  location: NestedLocationSchema.exactOptional(),
  name: z.string().max(64).nullable().exactOptional(),
  parent_device: NestedDeviceSchema.exactOptional(),
  platform: NestedPlatformSchema.exactOptional(),
  position: z.number().min(0.5).nullable().exactOptional(),
  primary_ip: NestedIPAddressSchema.exactOptional(),
  primary_ip4: NestedIPAddressSchema.exactOptional(),
  primary_ip6: NestedIPAddressSchema.exactOptional(),
  rack: NestedRackSchema.exactOptional(),
  serial: z.string().max(50).exactOptional(),
  site: NestedSiteSchema,
  status: z
    .object({
      label: z.enum([
        'Offline',
        'Active',
        'Planned',
        'Staged',
        'Failed',
        'Inventory',
        'Decommissioning',
      ]),
      value: z.enum([
        'offline',
        'active',
        'planned',
        'staged',
        'failed',
        'inventory',
        'decommissioning',
      ]),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vc_position: z.int().min(0).max(255).nullable().exactOptional(),
  vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
  virtual_chassis: NestedVirtualChassisSchema.exactOptional(),
})

export type DeviceWithConfigContext = z.infer<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = z.object({
  as_attachment: z.boolean().meta({ description: 'Download file as attachment' }).exactOptional(),
  content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  file_extension: z
    .string()
    .max(15)
    .meta({ description: 'Extension to append to the rendered filename' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  mime_type: z
    .string()
    .max(50)
    .meta({ description: 'Defaults to <code>text/plain</code>' })
    .exactOptional(),
  name: z.string().min(1).max(100),
  template_code: z
    .string()
    .min(1)
    .meta({
      description:
        'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    }),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ExportTemplate = z.infer<typeof ExportTemplateSchema>

export const FHRPGroupSchema = z.object({
  auth_key: z.string().max(255).exactOptional(),
  auth_type: z.enum(['plaintext', 'md5']).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group_id: z.int().min(0).max(32767),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ip_addresses: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().max(100).exactOptional(),
  protocol: z.enum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type FHRPGroup = z.infer<typeof FHRPGroupSchema>

export const NestedFHRPGroupSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group_id: z.int().min(0).max(32767),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  protocol: z.enum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedFHRPGroup = z.infer<typeof NestedFHRPGroupSchema>

export const FHRPGroupAssignmentSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group: NestedFHRPGroupSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  interface: z.object({}).meta({ readOnly: true }).exactOptional(),
  interface_id: z.int().min(0).max(9223372036854776000),
  interface_type: z.string(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  priority: z.int().min(0).max(255),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type FHRPGroupAssignment = z.infer<typeof FHRPGroupAssignmentSchema>

export const FrontPortRearPortSchema = z.object({
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  name: z.string().min(1).max(64),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type FrontPortRearPort = z.infer<typeof FrontPortRearPortSchema>

export const FrontPortSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  module: ComponentNestedModuleSchema.exactOptional(),
  name: z.string().min(1).max(64),
  rear_port: FrontPortRearPortSchema,
  rear_port_position: z.int().min(1).max(1024).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type FrontPort = z.infer<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedRearPortTemplate = z.infer<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: NestedDeviceTypeSchema.exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_type: NestedModuleTypeSchema.exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  rear_port: NestedRearPortTemplateSchema,
  rear_port_position: z.int().min(1).max(1024).exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type FrontPortTemplate = z.infer<typeof FrontPortTemplateSchema>

export const GroupSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(150),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  user_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Group = z.infer<typeof GroupSchema>

export const IPAddressSchema = z.object({
  address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
  assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
  assigned_object_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
  assigned_object_type: z.string().nullable().exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  dns_name: z
    .string()
    .regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
    .max(255)
    .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
    .exactOptional(),
  family: z
    .object({ label: z.enum(['IPv4', 'IPv6']), value: z.union([z.literal(4), z.literal(6)]) })
    .meta({ readOnly: true })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  nat_inside: NestedIPAddressSchema.exactOptional(),
  nat_outside: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
  role: z
    .object({
      label: z.enum(['Loopback', 'Secondary', 'Anycast', 'VIP', 'VRRP', 'HSRP', 'GLBP', 'CARP']),
      value: z.enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
    })
    .exactOptional(),
  status: z
    .object({
      label: z.enum(['Active', 'Reserved', 'Deprecated', 'DHCP', 'SLAAC']),
      value: z.enum(['active', 'reserved', 'deprecated', 'dhcp', 'slaac']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vrf: NestedVRFSchema.exactOptional(),
})

export type IPAddress = z.infer<typeof IPAddressSchema>

export const IPNetworkSchema = z.object({})

export type IPNetwork = z.infer<typeof IPNetworkSchema>

export const NestedRoleSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedRole = z.infer<typeof NestedRoleSchema>

export const IPRangeSchema = z.object({
  children: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  end_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
  family: z
    .object({ label: z.enum(['IPv4', 'IPv6']), value: z.union([z.literal(4), z.literal(6)]) })
    .meta({ readOnly: true })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  role: NestedRoleSchema.exactOptional(),
  size: z.int().meta({ readOnly: true }).exactOptional(),
  start_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
  status: z
    .object({
      label: z.enum(['Active', 'Reserved', 'Deprecated']),
      value: z.enum(['active', 'reserved', 'deprecated']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vrf: NestedVRFSchema.exactOptional(),
})

export type IPRange = z.infer<typeof IPRangeSchema>

export const ImageAttachmentSchema = z.object({
  content_type: z.string(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().meta({ readOnly: true }).exactOptional(),
  image_height: z.int().min(0).max(32767),
  image_width: z.int().min(0).max(32767),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().max(50).exactOptional(),
  object_id: z.int().min(0).max(9223372036854776000),
  parent: z.object({}).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ImageAttachment = z.infer<typeof ImageAttachmentSchema>

export const NestedInterfaceSchema = z
  .object({
    _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
    cable: z.int().nullable().exactOptional(),
    device: NestedDeviceSchema.exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedInterface = z.infer<typeof NestedInterfaceSchema>

export const NestedL2VPNSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  identifier: z.int().min(-9223372036854776000).max(9223372036854776000).nullable().exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  type: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedL2VPN = z.infer<typeof NestedL2VPNSchema>

export const NestedL2VPNTerminationSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  l2vpn: NestedL2VPNSchema,
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedL2VPNTermination = z.infer<typeof NestedL2VPNTerminationSchema>

export const NestedVLANSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    vid: z.int().min(1).max(4094),
  })
  .nullable()

export type NestedVLAN = z.infer<typeof NestedVLANSchema>

export const NestedVirtualDeviceContextSchema = z.object({
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  identifier: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'Numeric identifier unique to the parent device' })
    .exactOptional(),
  name: z.string().min(1).max(64),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedVirtualDeviceContext = z.infer<typeof NestedVirtualDeviceContextSchema>

export const NestedWirelessLANSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ssid: z.string().min(1).max(32),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedWirelessLAN = z.infer<typeof NestedWirelessLANSchema>

export const NestedWirelessLinkSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ssid: z.string().max(32).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedWirelessLink = z.infer<typeof NestedWirelessLinkSchema>

export const InterfaceSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  bridge: NestedInterfaceSchema.exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
  count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  duplex: z
    .object({ label: z.enum(['Half', 'Full', 'Auto']), value: z.enum(['half', 'full', 'auto']) })
    .exactOptional(),
  enabled: z.boolean().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  l2vpn_termination: NestedL2VPNTerminationSchema.exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  lag: NestedInterfaceSchema.exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mac_address: z.string().nullable().exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  mgmt_only: z
    .boolean()
    .meta({ description: 'This interface is used only for out-of-band management' })
    .exactOptional(),
  mode: z
    .object({
      label: z.enum(['Access', 'Tagged', 'Tagged (All)']),
      value: z.enum(['access', 'tagged', 'tagged-all']),
    })
    .exactOptional(),
  module: ComponentNestedModuleSchema.exactOptional(),
  mtu: z.int().min(1).max(65536).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  parent: NestedInterfaceSchema.exactOptional(),
  poe_mode: z
    .object({ label: z.enum(['PD', 'PSE']), value: z.enum(['pd', 'pse']) })
    .exactOptional(),
  poe_type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  rf_channel: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  rf_channel_frequency: z.number().nullable().exactOptional(),
  rf_channel_width: z.number().nullable().exactOptional(),
  rf_role: z
    .object({ label: z.enum(['Access point', 'Station']), value: z.enum(['ap', 'station']) })
    .exactOptional(),
  speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
  tagged_vlans: z
    .array(NestedVLANSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tx_power: z.int().min(0).max(127).nullable().exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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
  untagged_vlan: NestedVLANSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vdcs: z
    .array(NestedVirtualDeviceContextSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  vrf: NestedVRFSchema.exactOptional(),
  wireless_lans: z
    .array(NestedWirelessLANSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  wireless_link: NestedWirelessLinkSchema.exactOptional(),
  wwn: z.string().nullable().meta({ description: '64-bit World Wide Name' }).exactOptional(),
})

export type Interface = z.infer<typeof InterfaceSchema>

export const InterfaceTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: NestedDeviceTypeSchema.exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  mgmt_only: z.boolean().exactOptional(),
  module_type: NestedModuleTypeSchema.exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  poe_mode: z
    .object({ label: z.enum(['PD', 'PSE']), value: z.enum(['pd', 'pse']) })
    .exactOptional(),
  poe_type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type InterfaceTemplate = z.infer<typeof InterfaceTemplateSchema>

export const NestedInventoryItemRoleSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedInventoryItemRole = z.infer<typeof NestedInventoryItemRoleSchema>

export const InventoryItemSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this item' })
    .exactOptional(),
  component: z.object({}).meta({ readOnly: true }).exactOptional(),
  component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
  component_type: z.string().nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  discovered: z
    .boolean()
    .meta({ description: 'This item was automatically discovered' })
    .exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  manufacturer: NestedManufacturerSchema.exactOptional(),
  name: z.string().min(1).max(64),
  parent: z.int().nullable().exactOptional(),
  part_id: z
    .string()
    .max(50)
    .meta({ description: 'Manufacturer-assigned part identifier' })
    .exactOptional(),
  role: NestedInventoryItemRoleSchema.exactOptional(),
  serial: z.string().max(50).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type InventoryItem = z.infer<typeof InventoryItemSchema>

export const InventoryItemRoleSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .min(1)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type InventoryItemRole = z.infer<typeof InventoryItemRoleSchema>

export const InventoryItemTemplateSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  component: z.object({}).meta({ readOnly: true }).exactOptional(),
  component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
  component_type: z.string().nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: NestedDeviceTypeSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  manufacturer: NestedManufacturerSchema.exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  parent: z.int().nullable().exactOptional(),
  part_id: z
    .string()
    .max(50)
    .meta({ description: 'Manufacturer-assigned part identifier' })
    .exactOptional(),
  role: NestedInventoryItemRoleSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type InventoryItemTemplate = z.infer<typeof InventoryItemTemplateSchema>

export const NestedUserSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  username: z
    .string()
    .regex(/^[\w.@+-]+$/)
    .min(1)
    .max(150)
    .meta({
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
})

export type NestedUser = z.infer<typeof NestedUserSchema>

export const JobResultSchema = z.object({
  completed: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  data: z.object({}).nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  interval: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Recurrence interval (in minutes)' })
    .exactOptional(),
  job_id: z.uuid(),
  name: z.string().min(1).max(255),
  obj_type: z.string().meta({ readOnly: true }).exactOptional(),
  scheduled: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  started: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  status: z
    .object({
      label: z.enum(['Pending', 'Scheduled', 'Running', 'Completed', 'Errored', 'Failed']),
      value: z.enum(['pending', 'scheduled', 'running', 'completed', 'errored', 'failed']),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  user: NestedUserSchema.exactOptional(),
})

export type JobResult = z.infer<typeof JobResultSchema>

export const JournalEntrySchema = z.object({
  assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
  assigned_object_id: z.int().min(0).max(9223372036854776000),
  assigned_object_type: z.string(),
  comments: z.string().min(1),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  created_by: z.int().nullable().exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  kind: z
    .object({
      label: z.enum(['Info', 'Success', 'Warning', 'Danger']),
      value: z.enum(['info', 'success', 'warning', 'danger']),
    })
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type JournalEntry = z.infer<typeof JournalEntrySchema>

export const NestedRouteTargetSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z
    .string()
    .min(1)
    .max(21)
    .meta({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedRouteTarget = z.infer<typeof NestedRouteTargetSchema>

export const L2VPNSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  export_targets: z
    .array(NestedRouteTargetSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  identifier: z.int().min(-9223372036854776000).max(9223372036854776000).nullable().exactOptional(),
  import_targets: z
    .array(NestedRouteTargetSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type L2VPN = z.infer<typeof L2VPNSchema>

export const L2VPNTerminationSchema = z.object({
  assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
  assigned_object_id: z.int().min(0).max(9223372036854776000),
  assigned_object_type: z.string(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  l2vpn: NestedL2VPNSchema,
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type L2VPNTermination = z.infer<typeof L2VPNTerminationSchema>

export const LocationSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: NestedLocationSchema.exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  site: NestedSiteSchema,
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  status: z
    .object({
      label: z.enum(['Planned', 'Staging', 'Active', 'Decommissioning', 'Retired']),
      value: z.enum(['planned', 'staging', 'active', 'decommissioning', 'retired']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

export const ManufacturerSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  platform_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Manufacturer = z.infer<typeof ManufacturerSchema>

export const NestedModuleSchema = z.object({
  device: NestedDeviceSchema.exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  module_bay: ModuleNestedModuleBaySchema.exactOptional(),
  module_type: NestedModuleTypeSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedModule = z.infer<typeof NestedModuleSchema>

export const NestedModuleBaySchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  module: NestedModuleSchema.exactOptional(),
  name: z.string().min(1).max(64),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedModuleBay = z.infer<typeof NestedModuleBaySchema>

export const ModuleSchema = z.object({
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this device' })
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_bay: NestedModuleBaySchema,
  module_type: NestedModuleTypeSchema,
  serial: z.string().max(50).exactOptional(),
  status: z
    .object({
      label: z.enum(['Offline', 'Active', 'Planned', 'Staged', 'Failed', 'Decommissioning']),
      value: z.enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Module = z.infer<typeof ModuleSchema>

export const ModuleBayNestedModuleSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    serial: z.string().max(50).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type ModuleBayNestedModule = z.infer<typeof ModuleBayNestedModuleSchema>

export const ModuleBaySchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  installed_module: ModuleBayNestedModuleSchema.exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(64),
  position: z
    .string()
    .max(30)
    .meta({ description: 'Identifier to reference when renaming installed components' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ModuleBay = z.infer<typeof ModuleBaySchema>

export const ModuleBayTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: NestedDeviceTypeSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  position: z
    .string()
    .max(30)
    .meta({ description: 'Identifier to reference when renaming installed components' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ModuleBayTemplate = z.infer<typeof ModuleBayTemplateSchema>

export const ModuleTypeSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  manufacturer: NestedManufacturerSchema,
  model: z.string().min(1).max(100),
  part_number: z
    .string()
    .max(50)
    .meta({ description: 'Discrete part number (optional)' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  weight: z.number().nullable().exactOptional(),
  weight_unit: z
    .object({
      label: z.enum(['Kilograms', 'Grams', 'Pounds', 'Ounces']),
      value: z.enum(['kg', 'g', 'lb', 'oz']),
    })
    .exactOptional(),
})

export type ModuleType = z.infer<typeof ModuleTypeSchema>

export const NestedASNSchema = z.object({
  asn: z.int().min(1).max(4294967295).meta({ description: '32-bit autonomous system number' }),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedASN = z.infer<typeof NestedASNSchema>

export const NestedGroupSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(150),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedGroup = z.infer<typeof NestedGroupSchema>

export const NestedPowerPanelSchema = z.object({
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedPowerPanel = z.infer<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = z
  .object({
    _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
    cable: z.int().nullable().exactOptional(),
    device: NestedDeviceSchema.exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedPowerPort = z.infer<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
      }),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedPowerPortTemplate = z.infer<typeof NestedPowerPortTemplateSchema>

export const NestedRackRoleSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    rack_count: z.int().meta({ readOnly: true }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedRackRole = z.infer<typeof NestedRackRoleSchema>

export const NestedVirtualMachineSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedVirtualMachine = z.infer<typeof NestedVirtualMachineSchema>

export const NestedVMInterfaceSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    virtual_machine: NestedVirtualMachineSchema.exactOptional(),
  })
  .nullable()

export type NestedVMInterface = z.infer<typeof NestedVMInterfaceSchema>

export const NestedWirelessLANGroupSchema = z
  .object({
    _depth: z.int().meta({ readOnly: true }).exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    wirelesslan_count: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type NestedWirelessLANGroup = z.infer<typeof NestedWirelessLANGroupSchema>

export const ObjectChangeSchema = z.object({
  action: z
    .object({
      label: z.enum(['Created', 'Updated', 'Deleted']),
      value: z.enum(['create', 'update', 'delete']),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  changed_object: z
    .object({})
    .meta({
      description: '\nSerialize a nested representation of the changed object.\n',
      readOnly: true,
    })
    .exactOptional(),
  changed_object_id: z.int().min(0).max(9223372036854776000),
  changed_object_type: z.string().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  postchange_data: z.object({}).nullable().meta({ readOnly: true }).exactOptional(),
  prechange_data: z.object({}).nullable().meta({ readOnly: true }).exactOptional(),
  request_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  time: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  user: NestedUserSchema.exactOptional(),
  user_name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
})

export type ObjectChange = z.infer<typeof ObjectChangeSchema>

export const ObjectPermissionSchema = z.object({
  actions: z
    .array(z.string().min(1).max(30))
    .meta({ description: 'The list of actions granted by this permission' }),
  constraints: z
    .object({})
    .nullable()
    .meta({
      description: 'Queryset filter matching the applicable objects of the selected type(s)',
    })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  enabled: z.boolean().exactOptional(),
  groups: z
    .array(NestedGroupSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  object_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  users: z
    .array(NestedUserSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type ObjectPermission = z.infer<typeof ObjectPermissionSchema>

export const PlatformSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  manufacturer: NestedManufacturerSchema.exactOptional(),
  name: z.string().min(1).max(100),
  napalm_args: z
    .object({})
    .nullable()
    .meta({
      description: 'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
    })
    .exactOptional(),
  napalm_driver: z
    .string()
    .max(50)
    .meta({ description: 'The name of the NAPALM driver to use when interacting with devices' })
    .exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Platform = z.infer<typeof PlatformSchema>

export const PowerFeedSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  amperage: z.int().min(1).max(32767).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  max_utilization: z
    .int()
    .min(1)
    .max(100)
    .meta({ description: 'Maximum permissible draw (percentage)' })
    .exactOptional(),
  name: z.string().min(1).max(100),
  phase: z
    .object({
      label: z.enum(['Single phase', 'Three-phase']),
      value: z.enum(['single-phase', 'three-phase']),
    })
    .default({ label: 'Single phase', value: 'single-phase' })
    .exactOptional(),
  power_panel: NestedPowerPanelSchema,
  rack: NestedRackSchema.exactOptional(),
  status: z
    .object({
      label: z.enum(['Offline', 'Active', 'Planned', 'Failed']),
      value: z.enum(['offline', 'active', 'planned', 'failed']),
    })
    .default({ label: 'Active', value: 'active' })
    .exactOptional(),
  supply: z
    .object({ label: z.enum(['AC', 'DC']), value: z.enum(['ac', 'dc']) })
    .default({ label: 'AC', value: 'ac' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z
    .object({ label: z.enum(['Primary', 'Redundant']), value: z.enum(['primary', 'redundant']) })
    .default({ label: 'Primary', value: 'primary' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  voltage: z.int().min(-32768).max(32767).exactOptional(),
})

export type PowerFeed = z.infer<typeof PowerFeedSchema>

export const PowerOutletSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  feed_leg: z
    .object({ label: z.enum(['A', 'B', 'C']), value: z.enum(['A', 'B', 'C']) })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  module: ComponentNestedModuleSchema.exactOptional(),
  name: z.string().min(1).max(64),
  power_port: NestedPowerPortSchema.exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PowerOutlet = z.infer<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: NestedDeviceTypeSchema.exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  feed_leg: z
    .object({ label: z.enum(['A', 'B', 'C']), value: z.enum(['A', 'B', 'C']) })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_type: NestedModuleTypeSchema.exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  power_port: NestedPowerPortTemplateSchema.exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PowerOutletTemplate = z.infer<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  location: NestedLocationSchema.exactOptional(),
  name: z.string().min(1).max(100),
  powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
  site: NestedSiteSchema,
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PowerPanel = z.infer<typeof PowerPanelSchema>

export const PowerPortSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  allocated_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Allocated power draw (watts)' })
    .exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  maximum_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Maximum power draw (watts)' })
    .exactOptional(),
  module: ComponentNestedModuleSchema.exactOptional(),
  name: z.string().min(1).max(64),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PowerPort = z.infer<typeof PowerPortSchema>

export const PowerPortTemplateSchema = z.object({
  allocated_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Allocated power draw (watts)' })
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: NestedDeviceTypeSchema.exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  maximum_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Maximum power draw (watts)' })
    .exactOptional(),
  module_type: NestedModuleTypeSchema.exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PowerPortTemplate = z.infer<typeof PowerPortTemplateSchema>

export const PrefixSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  children: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  family: z
    .object({ label: z.enum(['IPv4', 'IPv6']), value: z.union([z.literal(4), z.literal(6)]) })
    .meta({ readOnly: true })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_pool: z
    .boolean()
    .meta({ description: 'All IP addresses within this prefix are considered usable' })
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  mark_utilized: z.boolean().meta({ description: 'Treat as 100% utilized' }).exactOptional(),
  prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
  role: NestedRoleSchema.exactOptional(),
  site: NestedSiteSchema.exactOptional(),
  status: z
    .object({
      label: z.enum(['Container', 'Active', 'Reserved', 'Deprecated']),
      value: z.enum(['container', 'active', 'reserved', 'deprecated']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vlan: NestedVLANSchema.exactOptional(),
  vrf: NestedVRFSchema.exactOptional(),
})

export type Prefix = z.infer<typeof PrefixSchema>

export const PrefixLengthSchema = z.object({ prefix_length: z.int() })

export type PrefixLength = z.infer<typeof PrefixLengthSchema>

export const ProviderSchema = z.object({
  account: z.string().max(30).exactOptional(),
  asns: z
    .array(NestedASNSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Provider = z.infer<typeof ProviderSchema>

export const ProviderNetworkSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  provider: NestedProviderSchema,
  service_id: z.string().max(100).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ProviderNetwork = z.infer<typeof ProviderNetworkSchema>

export const RIRSchema = z.object({
  aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_private: z
    .boolean()
    .meta({ description: 'IP space managed by this RIR is considered private' })
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type RIR = z.infer<typeof RIRSchema>

export const RackSchema = z.object({
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this rack' })
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  desc_units: z.boolean().meta({ description: 'Units are numbered top-to-bottom' }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  facility_id: z.string().max(50).nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  location: NestedLocationSchema.exactOptional(),
  max_weight: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Maximum load capacity for the rack' })
    .exactOptional(),
  mounting_depth: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({
      description:
        'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
    })
    .exactOptional(),
  name: z.string().min(1).max(100),
  outer_depth: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'Outer dimension of rack (depth)' })
    .exactOptional(),
  outer_unit: z
    .object({ label: z.enum(['Millimeters', 'Inches']), value: z.enum(['mm', 'in']) })
    .exactOptional(),
  outer_width: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'Outer dimension of rack (width)' })
    .exactOptional(),
  powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
  role: NestedRackRoleSchema.exactOptional(),
  serial: z.string().max(50).exactOptional(),
  site: NestedSiteSchema,
  status: z
    .object({
      label: z.enum(['Reserved', 'Available', 'Planned', 'Active', 'Deprecated']),
      value: z.enum(['reserved', 'available', 'planned', 'active', 'deprecated']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  type: z
    .object({
      label: z.enum([
        '2-post frame',
        '4-post frame',
        '4-post cabinet',
        'Wall-mounted frame',
        'Wall-mounted frame (vertical)',
        'Wall-mounted cabinet',
        'Wall-mounted cabinet (vertical)',
      ]),
      value: z.enum([
        '2-post-frame',
        '4-post-frame',
        '4-post-cabinet',
        'wall-frame',
        'wall-frame-vertical',
        'wall-cabinet',
        'wall-cabinet-vertical',
      ]),
    })
    .exactOptional(),
  u_height: z.int().min(1).max(100).meta({ description: 'Height in rack units' }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  weight: z.number().nullable().exactOptional(),
  weight_unit: z
    .object({
      label: z.enum(['Kilograms', 'Grams', 'Pounds', 'Ounces']),
      value: z.enum(['kg', 'g', 'lb', 'oz']),
    })
    .exactOptional(),
  width: z
    .object({
      label: z.enum(['10 inches', '19 inches', '21 inches', '23 inches']),
      value: z.union([z.literal(10), z.literal(19), z.literal(21), z.literal(23)]),
    })
    .exactOptional(),
})

export type Rack = z.infer<typeof RackSchema>

export const RackReservationSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().min(1).max(200),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  rack: NestedRackSchema,
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  units: z.array(z.int().min(0).max(32767)),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  user: NestedUserSchema,
})

export type RackReservation = z.infer<typeof RackReservationSchema>

export const RackRoleSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .min(1)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type RackRole = z.infer<typeof RackRoleSchema>

export const RackUnitSchema = z.object({
  device: NestedDeviceSchema.exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  face: z
    .object({ label: z.enum(['Front', 'Rear']), value: z.enum(['front', 'rear']) })
    .meta({ readOnly: true })
    .exactOptional(),
  id: z.number().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type RackUnit = z.infer<typeof RackUnitSchema>

export const RearPortSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  module: ComponentNestedModuleSchema.exactOptional(),
  name: z.string().min(1).max(64),
  positions: z.int().min(1).max(1024).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type RearPort = z.infer<typeof RearPortSchema>

export const RearPortTemplateSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: NestedDeviceTypeSchema.exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_type: NestedModuleTypeSchema.exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  positions: z.int().min(1).max(1024).exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type RearPortTemplate = z.infer<typeof RearPortTemplateSchema>

export const RegionSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: NestedRegionSchema.exactOptional(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Region = z.infer<typeof RegionSchema>

export const RoleSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
  weight: z.int().min(0).max(32767).exactOptional(),
})

export type Role = z.infer<typeof RoleSchema>

export const RouteTargetSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(21)
    .meta({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type RouteTarget = z.infer<typeof RouteTargetSchema>

export const SavedFilterSchema = z.object({
  content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  enabled: z.boolean().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parameters: z.object({}),
  shared: z.boolean().exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  user: z.int().nullable().exactOptional(),
  weight: z.int().min(0).max(32767).exactOptional(),
})

export type SavedFilter = z.infer<typeof SavedFilterSchema>

export const ServiceSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema.exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ipaddresses: z
    .array(NestedIPAddressSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  ports: z.array(z.int().min(1).max(65535)),
  protocol: z
    .object({ label: z.enum(['TCP', 'UDP', 'SCTP']), value: z.enum(['tcp', 'udp', 'sctp']) })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtual_machine: NestedVirtualMachineSchema.exactOptional(),
})

export type Service = z.infer<typeof ServiceSchema>

export const ServiceTemplateSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  ports: z.array(z.int().min(1).max(65535)),
  protocol: z
    .object({ label: z.enum(['TCP', 'UDP', 'SCTP']), value: z.enum(['tcp', 'udp', 'sctp']) })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type ServiceTemplate = z.infer<typeof ServiceTemplateSchema>

export const SiteSchema = z.object({
  asns: z
    .array(NestedASNSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  facility: z
    .string()
    .max(50)
    .meta({ description: 'Local facility ID or description' })
    .exactOptional(),
  group: NestedSiteGroupSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  latitude: z
    .number()
    .nullable()
    .meta({ description: 'GPS coordinate (latitude)' })
    .exactOptional(),
  longitude: z
    .number()
    .nullable()
    .meta({ description: 'GPS coordinate (longitude)' })
    .exactOptional(),
  name: z.string().min(1).max(100),
  physical_address: z.string().max(200).exactOptional(),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  region: NestedRegionSchema.exactOptional(),
  shipping_address: z.string().max(200).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  status: z
    .object({
      label: z.enum(['Planned', 'Staging', 'Active', 'Decommissioning', 'Retired']),
      value: z.enum(['planned', 'staging', 'active', 'decommissioning', 'retired']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  time_zone: z.string().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Site = z.infer<typeof SiteSchema>

export const SiteGroupSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: NestedSiteGroupSchema.exactOptional(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type SiteGroup = z.infer<typeof SiteGroupSchema>

export const TagSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .min(1)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z.string().min(1).max(100),
  tagged_items: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const TenantSchema = z.object({
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group: NestedTenantGroupSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
  vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Tenant = z.infer<typeof TenantSchema>

export const TenantGroupSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: NestedTenantGroupSchema.exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type TenantGroup = z.infer<typeof TenantGroupSchema>

export const TokenSchema = z.object({
  allowed_ips: z.array(IPNetworkSchema).default([]).exactOptional(),
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  key: z.string().length(40).exactOptional(),
  last_used: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  user: NestedUserSchema,
  write_enabled: z
    .boolean()
    .meta({ description: 'Permit create/update/delete operations using this key' })
    .exactOptional(),
})

export type Token = z.infer<typeof TokenSchema>

export const UserSchema = z.object({
  date_joined: z.iso.datetime({ offset: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  email: z.email().max(254).exactOptional(),
  first_name: z.string().max(150).exactOptional(),
  groups: z
    .array(NestedGroupSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_active: z
    .boolean()
    .meta({
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    })
    .exactOptional(),
  is_staff: z
    .boolean()
    .meta({ description: 'Designates whether the user can log into this admin site.' })
    .exactOptional(),
  last_name: z.string().max(150).exactOptional(),
  password: z.string().min(1).max(128),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  username: z
    .string()
    .regex(/^[\w.@+-]+$/)
    .min(1)
    .max(150)
    .meta({
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
})

export type User = z.infer<typeof UserSchema>

export const VLANSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group: NestedVLANGroupSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  l2vpn_termination: NestedL2VPNTerminationSchema.exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(64),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  role: NestedRoleSchema.exactOptional(),
  site: NestedSiteSchema.exactOptional(),
  status: z
    .object({
      label: z.enum(['Active', 'Reserved', 'Deprecated']),
      value: z.enum(['active', 'reserved', 'deprecated']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vid: z.int().min(1).max(4094),
})

export type VLAN = z.infer<typeof VLANSchema>

export const VLANGroupSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  max_vid: z
    .int()
    .min(1)
    .max(4094)
    .meta({ description: 'Highest permissible ID of a child VLAN' })
    .exactOptional(),
  min_vid: z
    .int()
    .min(1)
    .max(4094)
    .meta({ description: 'Lowest permissible ID of a child VLAN' })
    .exactOptional(),
  name: z.string().min(1).max(100),
  scope: z.object({}).meta({ readOnly: true }).exactOptional(),
  scope_id: z.int().nullable().exactOptional(),
  scope_type: z.string().nullable().exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type VLANGroup = z.infer<typeof VLANGroupSchema>

export const VMInterfaceSchema = z.object({
  bridge: NestedVMInterfaceSchema.exactOptional(),
  count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
  count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  enabled: z.boolean().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  l2vpn_termination: NestedL2VPNTerminationSchema.exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  mac_address: z.string().nullable().exactOptional(),
  mode: z
    .object({
      label: z.enum(['Access', 'Tagged', 'Tagged (All)']),
      value: z.enum(['access', 'tagged', 'tagged-all']),
    })
    .exactOptional(),
  mtu: z.int().min(1).max(65536).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  parent: NestedVMInterfaceSchema.exactOptional(),
  tagged_vlans: z
    .array(NestedVLANSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  untagged_vlan: NestedVLANSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtual_machine: NestedVirtualMachineSchema,
  vrf: NestedVRFSchema.exactOptional(),
})

export type VMInterface = z.infer<typeof VMInterfaceSchema>

export const VRFSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  enforce_unique: z
    .boolean()
    .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
    .exactOptional(),
  export_targets: z
    .array(NestedRouteTargetSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  import_targets: z
    .array(NestedRouteTargetSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rd: z
    .string()
    .max(21)
    .nullable()
    .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type VRF = z.infer<typeof VRFSchema>

export const VirtualChassisSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  domain: z.string().max(30).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  master: NestedDeviceSchema.exactOptional(),
  member_count: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type VirtualChassis = z.infer<typeof VirtualChassisSchema>

export const VirtualDeviceContextSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  identifier: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'Numeric identifier unique to the parent device' })
    .exactOptional(),
  interface_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(64),
  primary_ip: NestedIPAddressSchema.exactOptional(),
  primary_ip4: NestedIPAddressSchema.exactOptional(),
  primary_ip6: NestedIPAddressSchema.exactOptional(),
  status: z.enum(['active', 'planned', 'offline']),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type VirtualDeviceContext = z.infer<typeof VirtualDeviceContextSchema>

export const VirtualMachineWithConfigContextSchema = z.object({
  cluster: NestedClusterSchema.exactOptional(),
  comments: z.string().exactOptional(),
  config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema.exactOptional(),
  disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  local_context_data: z.object({}).nullable().exactOptional(),
  memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  platform: NestedPlatformSchema.exactOptional(),
  primary_ip: NestedIPAddressSchema.exactOptional(),
  primary_ip4: NestedIPAddressSchema.exactOptional(),
  primary_ip6: NestedIPAddressSchema.exactOptional(),
  role: NestedDeviceRoleSchema.exactOptional(),
  site: NestedSiteSchema.exactOptional(),
  status: z
    .object({
      label: z.enum(['Offline', 'Active', 'Planned', 'Staged', 'Failed', 'Decommissioning']),
      value: z.enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vcpus: z.number().min(0.01).nullable().exactOptional(),
})

export type VirtualMachineWithConfigContext = z.infer<typeof VirtualMachineWithConfigContextSchema>

export const WebhookSchema = z.object({
  additional_headers: z
    .string()
    .meta({
      description:
        'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
    })
    .exactOptional(),
  body_template: z
    .string()
    .meta({
      description:
        'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
    })
    .exactOptional(),
  ca_file_path: z
    .string()
    .max(4096)
    .nullable()
    .meta({
      description:
        'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
    })
    .exactOptional(),
  conditions: z
    .object({})
    .nullable()
    .meta({
      description: 'A set of conditions which determine whether the webhook will be generated.',
    })
    .exactOptional(),
  content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  enabled: z.boolean().exactOptional(),
  http_content_type: z
    .string()
    .min(1)
    .max(100)
    .meta({
      description:
        'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
    })
    .exactOptional(),
  http_method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(150),
  payload_url: z
    .string()
    .min(1)
    .max(500)
    .meta({
      description:
        'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
    }),
  secret: z
    .string()
    .max(255)
    .meta({
      description:
        "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
    })
    .exactOptional(),
  ssl_verification: z
    .boolean()
    .meta({ description: 'Enable SSL certificate verification. Disable with caution!' })
    .exactOptional(),
  type_create: z
    .boolean()
    .meta({ description: 'Call this webhook when a matching object is created.' })
    .exactOptional(),
  type_delete: z
    .boolean()
    .meta({ description: 'Call this webhook when a matching object is deleted.' })
    .exactOptional(),
  type_update: z
    .boolean()
    .meta({ description: 'Call this webhook when a matching object is updated.' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const WirelessLANSchema = z.object({
  auth_cipher: z
    .object({ label: z.enum(['Auto', 'TKIP', 'AES']), value: z.enum(['auto', 'tkip', 'aes']) })
    .exactOptional(),
  auth_psk: z.string().max(64).exactOptional(),
  auth_type: z
    .object({
      label: z.enum(['Open', 'WEP', 'WPA Personal (PSK)', 'WPA Enterprise']),
      value: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']),
    })
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group: NestedWirelessLANGroupSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  ssid: z.string().min(1).max(32),
  status: z
    .object({
      label: z.enum(['Active', 'Reserved', 'Disabled', 'Deprecated']),
      value: z.enum(['active', 'reserved', 'disabled', 'deprecated']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vlan: NestedVLANSchema.exactOptional(),
})

export type WirelessLAN = z.infer<typeof WirelessLANSchema>

export const WirelessLANGroupSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: NestedWirelessLANGroupSchema.exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  wirelesslan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WirelessLANGroup = z.infer<typeof WirelessLANGroupSchema>

export const WirelessLinkSchema = z.object({
  auth_cipher: z
    .object({ label: z.enum(['Auto', 'TKIP', 'AES']), value: z.enum(['auto', 'tkip', 'aes']) })
    .exactOptional(),
  auth_psk: z.string().max(64).exactOptional(),
  auth_type: z
    .object({
      label: z.enum(['Open', 'WEP', 'WPA Personal (PSK)', 'WPA Enterprise']),
      value: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']),
    })
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  interface_a: NestedInterfaceSchema,
  interface_b: NestedInterfaceSchema,
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  ssid: z.string().max(32).exactOptional(),
  status: z
    .object({
      label: z.enum(['Connected', 'Planned', 'Decommissioning']),
      value: z.enum(['connected', 'planned', 'decommissioning']),
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WirelessLink = z.infer<typeof WirelessLinkSchema>

export const WritableASNSchema = z.object({
  asn: z.int().min(1).max(4294967295).meta({ description: '32-bit autonomous system number' }),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  provider_count: z.int().meta({ readOnly: true }).exactOptional(),
  rir: z.int(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableASN = z.infer<typeof WritableASNSchema>

export const WritableAggregateSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  date_added: z.iso.date().nullable().exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  family: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  prefix: z.string(),
  rir: z.int(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableAggregate = z.infer<typeof WritableAggregateSchema>

export const WritableAvailableIPSchema = z.object({
  address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  family: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableAvailableIP = z.infer<typeof WritableAvailableIPSchema>

export const WritableCableSchema = z.object({
  a_terminations: z.array(GenericObjectSchema).exactOptional(),
  b_terminations: z.array(GenericObjectSchema).exactOptional(),
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(100).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  length: z.number().nullable().exactOptional(),
  length_unit: z.enum(['km', 'm', 'cm', 'mi', 'ft', 'in']).exactOptional(),
  status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableCable = z.infer<typeof WritableCableSchema>

export const WritableCircuitSchema = z.object({
  cid: z.string().min(1).max(100),
  comments: z.string().exactOptional(),
  commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  install_date: z.iso.date().nullable().exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  provider: z.int(),
  status: z
    .enum(['planned', 'provisioning', 'active', 'offline', 'deprovisioning', 'decommissioned'])
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  termination_a: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  termination_date: z.iso.date().nullable().exactOptional(),
  termination_z: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  type: z.int(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableCircuit = z.infer<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  circuit: z.int(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  port_speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
  pp_info: z.string().max(100).exactOptional(),
  provider_network: z.int().nullable().exactOptional(),
  site: z.int().nullable().exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  term_side: z.enum(['A', 'Z']),
  upstream_speed: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Upstream speed, if different from port speed' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  xconnect_id: z.string().max(50).exactOptional(),
})

export type WritableCircuitTermination = z.infer<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group: z.int().nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  site: z.int().nullable().exactOptional(),
  status: z.enum(['planned', 'staging', 'active', 'decommissioning', 'offline']).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  type: z.int(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableCluster = z.infer<typeof WritableClusterSchema>

export const WritableConfigContextSchema = z.object({
  cluster_groups: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  cluster_types: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  clusters: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  data: z.object({}),
  description: z.string().max(200).exactOptional(),
  device_types: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_active: z.boolean().exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  locations: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  name: z.string().min(1).max(100),
  platforms: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  regions: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  roles: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  site_groups: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  sites: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z
    .array(z.string().regex(/^[-\w]+$/))
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tenant_groups: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tenants: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  weight: z.int().min(0).max(32767).exactOptional(),
})

export type WritableConfigContext = z.infer<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  module: z.int().nullable().exactOptional(),
  name: z.string().min(1).max(64),
  speed: z
    .union([
      z.literal(1200),
      z.literal(2400),
      z.literal(4800),
      z.literal(9600),
      z.literal(19200),
      z.literal(38400),
      z.literal(57600),
      z.literal(115200),
    ])
    .nullable()
    .meta({ description: 'Port speed in bits per second' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'Physical port type' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableConsolePort = z.infer<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: z.int().nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_type: z.int().nullable().exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableConsolePortTemplate = z.infer<typeof WritableConsolePortTemplateSchema>

export const WritableConsoleServerPortSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  module: z.int().nullable().exactOptional(),
  name: z.string().min(1).max(64),
  speed: z
    .union([
      z.literal(1200),
      z.literal(2400),
      z.literal(4800),
      z.literal(9600),
      z.literal(19200),
      z.literal(38400),
      z.literal(57600),
      z.literal(115200),
    ])
    .nullable()
    .meta({ description: 'Port speed in bits per second' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'Physical port type' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableConsoleServerPort = z.infer<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: z.int().nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_type: z.int().nullable().exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableConsoleServerPortTemplate = z.infer<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableContactSchema = z.object({
  address: z.string().max(200).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  email: z.email().max(254).exactOptional(),
  group: z.int().nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link: z.url().max(200).exactOptional(),
  name: z.string().min(1).max(100),
  phone: z.string().max(50).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  title: z.string().max(100).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableContact = z.infer<typeof WritableContactSchema>

export const WritableContactAssignmentSchema = z.object({
  contact: z.int(),
  content_type: z.string(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  object: z.object({}).meta({ readOnly: true }).exactOptional(),
  object_id: z.int().min(0).max(9223372036854776000),
  priority: z.enum(['primary', 'secondary', 'tertiary', 'inactive']).exactOptional(),
  role: z.int(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableContactAssignment = z.infer<typeof WritableContactAssignmentSchema>

export const WritableContactGroupSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  contact_count: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: z.int().nullable().exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableContactGroup = z.infer<typeof WritableContactGroupSchema>

export const WritableCreateAvailableVLANSchema = z.object({
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  name: z.string().min(1).max(64),
  role: z.int().nullable().exactOptional(),
  site: z.int().nullable().exactOptional(),
  status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
})

export type WritableCreateAvailableVLAN = z.infer<typeof WritableCreateAvailableVLANSchema>

export const WritableCustomFieldSchema = z.object({
  choices: z
    .array(z.string().min(1).max(100))
    .nullable()
    .meta({ description: 'Comma-separated list of available choices (for selection fields)' })
    .exactOptional(),
  content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  data_type: z.string().meta({ readOnly: true }).exactOptional(),
  default: z
    .object({})
    .nullable()
    .meta({
      description:
        'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
    })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  filter_logic: z
    .enum(['disabled', 'loose', 'exact'])
    .meta({
      description: 'Loose matches any instance of a given string; exact matches the entire field.',
    })
    .exactOptional(),
  group_name: z
    .string()
    .max(50)
    .meta({ description: 'Custom fields within the same group will be displayed together' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z
    .string()
    .max(50)
    .meta({
      description:
        "Name of the field as displayed to users (if not provided, the field's name will be used)",
    })
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .regex(/^[a-z0-9_]+$/)
    .min(1)
    .max(50)
    .meta({ description: 'Internal field name' }),
  object_type: z.string().exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'If true, this field is required when creating new objects or editing an existing object.',
    })
    .exactOptional(),
  search_weight: z
    .int()
    .min(0)
    .max(32767)
    .meta({
      description:
        'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'The type of data this custom field holds' })
    .exactOptional(),
  ui_visibility: z
    .enum(['read-write', 'read-only', 'hidden'])
    .meta({ description: 'Specifies the visibility of custom field in the UI' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  validation_maximum: z
    .int()
    .min(-2147483648)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Maximum allowed value (for numeric fields)' })
    .exactOptional(),
  validation_minimum: z
    .int()
    .min(-2147483648)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Minimum allowed value (for numeric fields)' })
    .exactOptional(),
  validation_regex: z
    .string()
    .max(500)
    .meta({
      description:
        'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
    })
    .exactOptional(),
  weight: z
    .int()
    .min(0)
    .max(32767)
    .meta({ description: 'Fields with higher weights appear lower in a form.' })
    .exactOptional(),
})

export type WritableCustomField = z.infer<typeof WritableCustomFieldSchema>

export const WritableDeviceBaySchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  installed_device: z.int().nullable().exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(64),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableDeviceBay = z.infer<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableDeviceBayTemplate = z.infer<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceTypeSchema = z.object({
  airflow: z
    .enum([
      'front-to-rear',
      'rear-to-front',
      'left-to-right',
      'right-to-left',
      'side-to-rear',
      'passive',
      'mixed',
    ])
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  front_image: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_full_depth: z
    .boolean()
    .meta({ description: 'Device consumes both front and rear rack faces' })
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  manufacturer: z.int(),
  model: z.string().min(1).max(100),
  part_number: z
    .string()
    .max(50)
    .meta({ description: 'Discrete part number (optional)' })
    .exactOptional(),
  rear_image: z.url().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  subdevice_role: z
    .enum(['parent', 'child'])
    .meta({
      description:
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
    })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  u_height: z.number().min(0).default(1).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  weight: z.number().nullable().exactOptional(),
  weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
})

export type WritableDeviceType = z.infer<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = z.object({
  airflow: z
    .enum([
      'front-to-rear',
      'rear-to-front',
      'left-to-right',
      'right-to-left',
      'side-to-rear',
      'passive',
      'mixed',
    ])
    .exactOptional(),
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this device' })
    .exactOptional(),
  cluster: z.int().nullable().exactOptional(),
  comments: z.string().exactOptional(),
  config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_role: z.int(),
  device_type: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  face: z.enum(['front', 'rear']).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  local_context_data: z.object({}).nullable().exactOptional(),
  location: z.int().nullable().exactOptional(),
  name: z.string().max(64).nullable().exactOptional(),
  parent_device: NestedDeviceSchema.exactOptional(),
  platform: z.int().nullable().exactOptional(),
  position: z.number().min(0.5).nullable().exactOptional(),
  primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
  primary_ip4: z.int().nullable().exactOptional(),
  primary_ip6: z.int().nullable().exactOptional(),
  rack: z.int().nullable().exactOptional(),
  serial: z.string().max(50).exactOptional(),
  site: z.int(),
  status: z
    .enum(['offline', 'active', 'planned', 'staged', 'failed', 'inventory', 'decommissioning'])
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vc_position: z.int().min(0).max(255).nullable().exactOptional(),
  vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
  virtual_chassis: z.int().nullable().exactOptional(),
})

export type WritableDeviceWithConfigContext = z.infer<typeof WritableDeviceWithConfigContextSchema>

export const WritableFHRPGroupAssignmentSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  interface: z.object({}).meta({ readOnly: true }).exactOptional(),
  interface_id: z.int().min(0).max(9223372036854776000),
  interface_type: z.string(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  priority: z.int().min(0).max(255),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableFHRPGroupAssignment = z.infer<typeof WritableFHRPGroupAssignmentSchema>

export const WritableFrontPortSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  module: z.int().nullable().exactOptional(),
  name: z.string().min(1).max(64),
  rear_port: z.int(),
  rear_port_position: z.int().min(1).max(1024).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableFrontPort = z.infer<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: z.int().nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_type: z.int().nullable().exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  rear_port: z.int(),
  rear_port_position: z.int().min(1).max(1024).exactOptional(),
  type: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableFrontPortTemplate = z.infer<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = z.object({
  address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
  assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
  assigned_object_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
  assigned_object_type: z.string().nullable().exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  dns_name: z
    .string()
    .regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
    .max(255)
    .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
    .exactOptional(),
  family: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  nat_inside: z
    .int()
    .nullable()
    .meta({ description: 'The IP for which this address is the "outside" IP' })
    .exactOptional(),
  nat_outside: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
  role: z
    .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
    .meta({ description: 'The functional role of this IP' })
    .exactOptional(),
  status: z
    .enum(['active', 'reserved', 'deprecated', 'dhcp', 'slaac'])
    .meta({ description: 'The operational status of this IP' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vrf: z.int().nullable().exactOptional(),
})

export type WritableIPAddress = z.infer<typeof WritableIPAddressSchema>

export const WritableIPRangeSchema = z.object({
  children: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  end_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
  family: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  role: z
    .int()
    .nullable()
    .meta({ description: 'The primary function of this range' })
    .exactOptional(),
  size: z.int().meta({ readOnly: true }).exactOptional(),
  start_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
  status: z
    .enum(['active', 'reserved', 'deprecated'])
    .meta({ description: 'Operational status of this range' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vrf: z.int().nullable().exactOptional(),
})

export type WritableIPRange = z.infer<typeof WritableIPRangeSchema>

export const WritableInterfaceSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  bridge: z.int().nullable().exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
  count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  duplex: z.enum(['half', 'full', 'auto']).nullable().exactOptional(),
  enabled: z.boolean().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  lag: z.int().nullable().exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mac_address: z.string().nullable().exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  mgmt_only: z
    .boolean()
    .meta({ description: 'This interface is used only for out-of-band management' })
    .exactOptional(),
  mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
  module: z.int().nullable().exactOptional(),
  mtu: z.int().min(1).max(65536).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  parent: z.int().nullable().exactOptional(),
  poe_mode: z.enum(['pd', 'pse']).exactOptional(),
  poe_type: z
    .enum([
      'type1-ieee802.3af',
      'type2-ieee802.3at',
      'type2-ieee802.3az',
      'type3-ieee802.3bt',
      'type4-ieee802.3bt',
      'passive-24v-2pair',
      'passive-24v-4pair',
      'passive-48v-2pair',
      'passive-48v-4pair',
    ])
    .exactOptional(),
  rf_channel: z
    .enum([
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
    ])
    .exactOptional(),
  rf_channel_frequency: z.number().nullable().exactOptional(),
  rf_channel_width: z.number().nullable().exactOptional(),
  rf_role: z.enum(['ap', 'station']).exactOptional(),
  speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
  tagged_vlans: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tx_power: z.int().min(0).max(127).nullable().exactOptional(),
  type: z.enum([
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
  untagged_vlan: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vdcs: z.array(z.int()).refine((val) => new Set(val).size === val.length),
  vrf: z.int().nullable().exactOptional(),
  wireless_lans: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  wireless_link: z.int().nullable().exactOptional(),
  wwn: z.string().nullable().meta({ description: '64-bit World Wide Name' }).exactOptional(),
})

export type WritableInterface = z.infer<typeof WritableInterfaceSchema>

export const WritableInterfaceTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: z.int().nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  mgmt_only: z.boolean().exactOptional(),
  module_type: z.int().nullable().exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  poe_mode: z.enum(['pd', 'pse']).exactOptional(),
  poe_type: z
    .enum([
      'type1-ieee802.3af',
      'type2-ieee802.3at',
      'type2-ieee802.3az',
      'type3-ieee802.3bt',
      'type4-ieee802.3bt',
      'passive-24v-2pair',
      'passive-24v-4pair',
      'passive-48v-2pair',
      'passive-48v-4pair',
    ])
    .exactOptional(),
  type: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableInterfaceTemplate = z.infer<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this item' })
    .exactOptional(),
  component: z.object({}).meta({ readOnly: true }).exactOptional(),
  component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
  component_type: z.string().nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  discovered: z
    .boolean()
    .meta({ description: 'This item was automatically discovered' })
    .exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  manufacturer: z.int().nullable().exactOptional(),
  name: z.string().min(1).max(64),
  parent: z.int().nullable().exactOptional(),
  part_id: z
    .string()
    .max(50)
    .meta({ description: 'Manufacturer-assigned part identifier' })
    .exactOptional(),
  role: z.int().nullable().exactOptional(),
  serial: z.string().max(50).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableInventoryItem = z.infer<typeof WritableInventoryItemSchema>

export const WritableInventoryItemTemplateSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  component: z.object({}).meta({ readOnly: true }).exactOptional(),
  component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
  component_type: z.string().nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  manufacturer: z.int().nullable().exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  parent: z.int().nullable().exactOptional(),
  part_id: z
    .string()
    .max(50)
    .meta({ description: 'Manufacturer-assigned part identifier' })
    .exactOptional(),
  role: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableInventoryItemTemplate = z.infer<typeof WritableInventoryItemTemplateSchema>

export const WritableJournalEntrySchema = z.object({
  assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
  assigned_object_id: z.int().min(0).max(9223372036854776000),
  assigned_object_type: z.string(),
  comments: z.string().min(1),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  created_by: z.int().nullable().exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  kind: z.enum(['info', 'success', 'warning', 'danger']).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableJournalEntry = z.infer<typeof WritableJournalEntrySchema>

export const WritableL2VPNSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  export_targets: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  identifier: z.int().min(-9223372036854776000).max(9223372036854776000).nullable().exactOptional(),
  import_targets: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  type: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableL2VPN = z.infer<typeof WritableL2VPNSchema>

export const WritableL2VPNTerminationSchema = z.object({
  assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
  assigned_object_id: z.int().min(0).max(9223372036854776000),
  assigned_object_type: z.string(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  l2vpn: z.int(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableL2VPNTermination = z.infer<typeof WritableL2VPNTerminationSchema>

export const WritableLocationSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: z.int().nullable().exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  site: z.int(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  status: z.enum(['planned', 'staging', 'active', 'decommissioning', 'retired']).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableLocation = z.infer<typeof WritableLocationSchema>

export const WritableModuleSchema = z.object({
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this device' })
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_bay: z.int(),
  module_type: z.int(),
  serial: z.string().max(50).exactOptional(),
  status: z
    .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableModule = z.infer<typeof WritableModuleSchema>

export const WritableModuleBaySchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  installed_module: z.int(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(64),
  position: z
    .string()
    .max(30)
    .meta({ description: 'Identifier to reference when renaming installed components' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableModuleBay = z.infer<typeof WritableModuleBaySchema>

export const WritableModuleBayTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  position: z
    .string()
    .max(30)
    .meta({ description: 'Identifier to reference when renaming installed components' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableModuleBayTemplate = z.infer<typeof WritableModuleBayTemplateSchema>

export const WritableModuleTypeSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  manufacturer: z.int(),
  model: z.string().min(1).max(100),
  part_number: z
    .string()
    .max(50)
    .meta({ description: 'Discrete part number (optional)' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  weight: z.number().nullable().exactOptional(),
  weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
})

export type WritableModuleType = z.infer<typeof WritableModuleTypeSchema>

export const WritableObjectPermissionSchema = z.object({
  actions: z
    .array(z.string().min(1).max(30))
    .meta({ description: 'The list of actions granted by this permission' }),
  constraints: z
    .object({})
    .nullable()
    .meta({
      description: 'Queryset filter matching the applicable objects of the selected type(s)',
    })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  enabled: z.boolean().exactOptional(),
  groups: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  object_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  users: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type WritableObjectPermission = z.infer<typeof WritableObjectPermissionSchema>

export const WritablePlatformSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  manufacturer: z
    .int()
    .nullable()
    .meta({ description: 'Optionally limit this platform to devices of a certain manufacturer' })
    .exactOptional(),
  name: z.string().min(1).max(100),
  napalm_args: z
    .object({})
    .nullable()
    .meta({
      description: 'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
    })
    .exactOptional(),
  napalm_driver: z
    .string()
    .max(50)
    .meta({ description: 'The name of the NAPALM driver to use when interacting with devices' })
    .exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritablePlatform = z.infer<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  amperage: z.int().min(1).max(32767).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  max_utilization: z
    .int()
    .min(1)
    .max(100)
    .meta({ description: 'Maximum permissible draw (percentage)' })
    .exactOptional(),
  name: z.string().min(1).max(100),
  phase: z.enum(['single-phase', 'three-phase']).exactOptional(),
  power_panel: z.int(),
  rack: z.int().nullable().exactOptional(),
  status: z.enum(['offline', 'active', 'planned', 'failed']).exactOptional(),
  supply: z.enum(['ac', 'dc']).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z.enum(['primary', 'redundant']).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  voltage: z.int().min(-32768).max(32767).exactOptional(),
})

export type WritablePowerFeed = z.infer<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  feed_leg: z
    .enum(['A', 'B', 'C'])
    .meta({ description: 'Phase (for three-phase feeds)' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  module: z.int().nullable().exactOptional(),
  name: z.string().min(1).max(64),
  power_port: z.int().nullable().exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'Physical port type' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritablePowerOutlet = z.infer<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = z.object({
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: z.int().nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  feed_leg: z
    .enum(['A', 'B', 'C'])
    .meta({ description: 'Phase (for three-phase feeds)' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_type: z.int().nullable().exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  power_port: z.int().nullable().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritablePowerOutletTemplate = z.infer<typeof WritablePowerOutletTemplateSchema>

export const WritablePowerPanelSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  location: z.int().nullable().exactOptional(),
  name: z.string().min(1).max(100),
  powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
  site: z.int(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritablePowerPanel = z.infer<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  allocated_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Allocated power draw (watts)' })
    .exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  connected_endpoints: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
  connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  maximum_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Maximum power draw (watts)' })
    .exactOptional(),
  module: z.int().nullable().exactOptional(),
  name: z.string().min(1).max(64),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'Physical port type' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritablePowerPort = z.infer<typeof WritablePowerPortSchema>

export const WritablePowerPortTemplateSchema = z.object({
  allocated_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Allocated power draw (watts)' })
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: z.int().nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  maximum_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Maximum power draw (watts)' })
    .exactOptional(),
  module_type: z.int().nullable().exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritablePowerPortTemplate = z.infer<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  children: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  family: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_pool: z
    .boolean()
    .meta({ description: 'All IP addresses within this prefix are considered usable' })
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  mark_utilized: z.boolean().meta({ description: 'Treat as 100% utilized' }).exactOptional(),
  prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
  role: z
    .int()
    .nullable()
    .meta({ description: 'The primary function of this prefix' })
    .exactOptional(),
  site: z.int().nullable().exactOptional(),
  status: z
    .enum(['container', 'active', 'reserved', 'deprecated'])
    .meta({ description: 'Operational status of this prefix' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vlan: z.int().nullable().exactOptional(),
  vrf: z.int().nullable().exactOptional(),
})

export type WritablePrefix = z.infer<typeof WritablePrefixSchema>

export const WritableProviderSchema = z.object({
  account: z.string().max(30).exactOptional(),
  asns: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableProvider = z.infer<typeof WritableProviderSchema>

export const WritableProviderNetworkSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  provider: z.int(),
  service_id: z.string().max(100).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableProviderNetwork = z.infer<typeof WritableProviderNetworkSchema>

export const WritableRackSchema = z.object({
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this rack' })
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  desc_units: z.boolean().meta({ description: 'Units are numbered top-to-bottom' }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  facility_id: z.string().max(50).nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  location: z.int().nullable().exactOptional(),
  max_weight: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Maximum load capacity for the rack' })
    .exactOptional(),
  mounting_depth: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({
      description:
        'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
    })
    .exactOptional(),
  name: z.string().min(1).max(100),
  outer_depth: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'Outer dimension of rack (depth)' })
    .exactOptional(),
  outer_unit: z.enum(['mm', 'in']).exactOptional(),
  outer_width: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'Outer dimension of rack (width)' })
    .exactOptional(),
  powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
  role: z.int().nullable().meta({ description: 'Functional role' }).exactOptional(),
  serial: z.string().max(50).exactOptional(),
  site: z.int(),
  status: z.enum(['reserved', 'available', 'planned', 'active', 'deprecated']).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  type: z
    .enum([
      '2-post-frame',
      '4-post-frame',
      '4-post-cabinet',
      'wall-frame',
      'wall-frame-vertical',
      'wall-cabinet',
      'wall-cabinet-vertical',
    ])
    .exactOptional(),
  u_height: z.int().min(1).max(100).meta({ description: 'Height in rack units' }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  weight: z.number().nullable().exactOptional(),
  weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
  width: z
    .union([z.literal(10), z.literal(19), z.literal(21), z.literal(23)])
    .meta({ description: 'Rail-to-rail width' })
    .exactOptional(),
})

export type WritableRack = z.infer<typeof WritableRackSchema>

export const WritableRackReservationSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().min(1).max(200),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  rack: z.int(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  units: z.array(z.int().min(0).max(32767)),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  user: z.int(),
})

export type WritableRackReservation = z.infer<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = z.object({
  _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  link_peers: z
    .array(z.string().nullable())
    .meta({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    })
    .exactOptional(),
  link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
  mark_connected: z
    .boolean()
    .meta({ description: 'Treat as if a cable is connected' })
    .exactOptional(),
  module: z.int().nullable().exactOptional(),
  name: z.string().min(1).max(64),
  positions: z.int().min(1).max(1024).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  type: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableRearPort = z.infer<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_type: z.int().nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  module_type: z.int().nullable().exactOptional(),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
  positions: z.int().min(1).max(1024).exactOptional(),
  type: z.enum([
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
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableRearPortTemplate = z.infer<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: z.int().nullable().exactOptional(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableRegion = z.infer<typeof WritableRegionSchema>

export const WritableRouteTargetSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(21)
    .meta({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableRouteTarget = z.infer<typeof WritableRouteTargetSchema>

export const WritableServiceSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int().nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ipaddresses: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  ports: z.array(z.int().min(1).max(65535)),
  protocol: z.enum(['tcp', 'udp', 'sctp']),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtual_machine: z.int().nullable().exactOptional(),
})

export type WritableService = z.infer<typeof WritableServiceSchema>

export const WritableServiceTemplateSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  ports: z.array(z.int().min(1).max(65535)),
  protocol: z.enum(['tcp', 'udp', 'sctp']),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableServiceTemplate = z.infer<typeof WritableServiceTemplateSchema>

export const WritableSiteSchema = z.object({
  asns: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  facility: z
    .string()
    .max(50)
    .meta({ description: 'Local facility ID or description' })
    .exactOptional(),
  group: z.int().nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  latitude: z
    .number()
    .nullable()
    .meta({ description: 'GPS coordinate (latitude)' })
    .exactOptional(),
  longitude: z
    .number()
    .nullable()
    .meta({ description: 'GPS coordinate (longitude)' })
    .exactOptional(),
  name: z.string().min(1).max(100),
  physical_address: z.string().max(200).exactOptional(),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  region: z.int().nullable().exactOptional(),
  shipping_address: z.string().max(200).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  status: z.enum(['planned', 'staging', 'active', 'decommissioning', 'retired']).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  time_zone: z.string().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableSite = z.infer<typeof WritableSiteSchema>

export const WritableSiteGroupSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: z.int().nullable().exactOptional(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableSiteGroup = z.infer<typeof WritableSiteGroupSchema>

export const WritableTenantSchema = z.object({
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group: z.int().nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
  vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableTenant = z.infer<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: z.int().nullable().exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableTenantGroup = z.infer<typeof WritableTenantGroupSchema>

export const WritableTokenSchema = z.object({
  allowed_ips: z.array(IPNetworkSchema).default([]).exactOptional(),
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  key: z.string().length(40).exactOptional(),
  last_used: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  user: z.int(),
  write_enabled: z
    .boolean()
    .meta({ description: 'Permit create/update/delete operations using this key' })
    .exactOptional(),
})

export type WritableToken = z.infer<typeof WritableTokenSchema>

export const WritableUserSchema = z.object({
  date_joined: z.iso.datetime({ offset: true }).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  email: z.email().max(254).exactOptional(),
  first_name: z.string().max(150).exactOptional(),
  groups: z
    .array(
      z
        .int()
        .meta({
          description:
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
        }),
    )
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
    })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_active: z
    .boolean()
    .meta({
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    })
    .exactOptional(),
  is_staff: z
    .boolean()
    .meta({ description: 'Designates whether the user can log into this admin site.' })
    .exactOptional(),
  last_name: z.string().max(150).exactOptional(),
  password: z.string().min(1).max(128),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  username: z
    .string()
    .regex(/^[\w.@+-]+$/)
    .min(1)
    .max(150)
    .meta({
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
})

export type WritableUser = z.infer<typeof WritableUserSchema>

export const WritableVLANSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group: z.int().nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(64),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  role: z.int().nullable().exactOptional(),
  site: z.int().nullable().exactOptional(),
  status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vid: z.int().min(1).max(4094),
})

export type WritableVLAN = z.infer<typeof WritableVLANSchema>

export const WritableVMInterfaceSchema = z.object({
  bridge: z.int().nullable().exactOptional(),
  count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
  count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  enabled: z.boolean().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  mac_address: z.string().nullable().exactOptional(),
  mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
  mtu: z.int().min(1).max(65536).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  parent: z.int().nullable().exactOptional(),
  tagged_vlans: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  untagged_vlan: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtual_machine: z.int(),
  vrf: z.int().nullable().exactOptional(),
})

export type WritableVMInterface = z.infer<typeof WritableVMInterfaceSchema>

export const WritableVRFSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  enforce_unique: z
    .boolean()
    .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
    .exactOptional(),
  export_targets: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  import_targets: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rd: z
    .string()
    .max(21)
    .nullable()
    .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableVRF = z.infer<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  domain: z.string().max(30).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  master: z.int().nullable().exactOptional(),
  member_count: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableVirtualChassis = z.infer<typeof WritableVirtualChassisSchema>

export const WritableVirtualDeviceContextSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int().nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  identifier: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'Numeric identifier unique to the parent device' })
    .exactOptional(),
  interface_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(64),
  primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
  primary_ip4: z.int().nullable().exactOptional(),
  primary_ip6: z.int().nullable().exactOptional(),
  status: z.enum(['active', 'planned', 'offline']),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableVirtualDeviceContext = z.infer<typeof WritableVirtualDeviceContextSchema>

export const WritableVirtualMachineWithConfigContextSchema = z.object({
  cluster: z.int().nullable().exactOptional(),
  comments: z.string().exactOptional(),
  config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int().nullable().exactOptional(),
  disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  local_context_data: z.object({}).nullable().exactOptional(),
  memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  platform: z.int().nullable().exactOptional(),
  primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
  primary_ip4: z.int().nullable().exactOptional(),
  primary_ip6: z.int().nullable().exactOptional(),
  role: z.int().nullable().exactOptional(),
  site: z.int().nullable().exactOptional(),
  status: z
    .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
    .exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vcpus: z.number().min(0.01).nullable().exactOptional(),
})

export type WritableVirtualMachineWithConfigContext = z.infer<
  typeof WritableVirtualMachineWithConfigContextSchema
>

export const WritableWirelessLANSchema = z.object({
  auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
  auth_psk: z.string().max(64).exactOptional(),
  auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  group: z.int().nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  ssid: z.string().min(1).max(32),
  status: z.enum(['active', 'reserved', 'disabled', 'deprecated']).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vlan: z.int().nullable().exactOptional(),
})

export type WritableWirelessLAN = z.infer<typeof WritableWirelessLANSchema>

export const WritableWirelessLANGroupSchema = z.object({
  _depth: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().min(1).max(100),
  parent: z.int().nullable().exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tags: z.array(NestedTagSchema).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  wirelesslan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableWirelessLANGroup = z.infer<typeof WritableWirelessLANGroupSchema>

export const WritableWirelessLinkSchema = z.object({
  auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
  auth_psk: z.string().max(64).exactOptional(),
  auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  interface_a: z.int(),
  interface_b: z.int(),
  last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  ssid: z.string().max(32).exactOptional(),
  status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
  tags: z.array(NestedTagSchema).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type WritableWirelessLink = z.infer<typeof WritableWirelessLinkSchema>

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
  query: z.object({
    id: z.string().exactOptional(),
    term_side: z.string().exactOptional(),
    port_speed: z.string().exactOptional(),
    upstream_speed: z.string().exactOptional(),
    xconnect_id: z.string().exactOptional(),
    description: z.string().exactOptional(),
    cable_end: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
    occupied: z.string().exactOptional(),
    circuit_id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    provider_network_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    term_side__n: z.string().exactOptional(),
    port_speed__n: z.string().exactOptional(),
    port_speed__lte: z.string().exactOptional(),
    port_speed__lt: z.string().exactOptional(),
    port_speed__gte: z.string().exactOptional(),
    port_speed__gt: z.string().exactOptional(),
    upstream_speed__n: z.string().exactOptional(),
    upstream_speed__lte: z.string().exactOptional(),
    upstream_speed__lt: z.string().exactOptional(),
    upstream_speed__gte: z.string().exactOptional(),
    upstream_speed__gt: z.string().exactOptional(),
    xconnect_id__n: z.string().exactOptional(),
    xconnect_id__ic: z.string().exactOptional(),
    xconnect_id__nic: z.string().exactOptional(),
    xconnect_id__iew: z.string().exactOptional(),
    xconnect_id__niew: z.string().exactOptional(),
    xconnect_id__isw: z.string().exactOptional(),
    xconnect_id__nisw: z.string().exactOptional(),
    xconnect_id__ie: z.string().exactOptional(),
    xconnect_id__nie: z.string().exactOptional(),
    xconnect_id__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    cable_end__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    circuit_id__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    provider_network_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(CircuitTerminationSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CircuitTerminationSchema,
})

export const putCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableCircuitTerminationSchema,
  response: CircuitTerminationSchema,
})

export const deleteCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableCircuitTerminationSchema,
  response: CircuitTerminationSchema,
})

export const getCircuitsCircuitTerminationsIdPathsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CircuitTerminationSchema,
})

export const getCircuitsCircuitTypesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(CircuitTypeSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CircuitTypeSchema,
})

export const putCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CircuitTypeSchema,
  response: CircuitTypeSchema,
})

export const deleteCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CircuitTypeSchema,
  response: CircuitTypeSchema,
})

export const getCircuitsCircuitsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    cid: z.string().exactOptional(),
    description: z.string().exactOptional(),
    install_date: z.string().exactOptional(),
    termination_date: z.string().exactOptional(),
    commit_rate: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    provider_id: z.string().exactOptional(),
    provider: z.string().exactOptional(),
    provider_network_id: z.string().exactOptional(),
    type_id: z.string().exactOptional(),
    type: z.string().exactOptional(),
    status: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    cid__n: z.string().exactOptional(),
    cid__ic: z.string().exactOptional(),
    cid__nic: z.string().exactOptional(),
    cid__iew: z.string().exactOptional(),
    cid__niew: z.string().exactOptional(),
    cid__isw: z.string().exactOptional(),
    cid__nisw: z.string().exactOptional(),
    cid__ie: z.string().exactOptional(),
    cid__nie: z.string().exactOptional(),
    cid__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    install_date__n: z.string().exactOptional(),
    install_date__lte: z.string().exactOptional(),
    install_date__lt: z.string().exactOptional(),
    install_date__gte: z.string().exactOptional(),
    install_date__gt: z.string().exactOptional(),
    termination_date__n: z.string().exactOptional(),
    termination_date__lte: z.string().exactOptional(),
    termination_date__lt: z.string().exactOptional(),
    termination_date__gte: z.string().exactOptional(),
    termination_date__gt: z.string().exactOptional(),
    commit_rate__n: z.string().exactOptional(),
    commit_rate__lte: z.string().exactOptional(),
    commit_rate__lt: z.string().exactOptional(),
    commit_rate__gte: z.string().exactOptional(),
    commit_rate__gt: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    provider_id__n: z.string().exactOptional(),
    provider__n: z.string().exactOptional(),
    provider_network_id__n: z.string().exactOptional(),
    type_id__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(CircuitSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CircuitSchema,
})

export const putCircuitsCircuitsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableCircuitSchema,
  response: CircuitSchema,
})

export const deleteCircuitsCircuitsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchCircuitsCircuitsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableCircuitSchema,
  response: CircuitSchema,
})

export const getCircuitsProviderNetworksIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    service_id: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    provider_id: z.string().exactOptional(),
    provider: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    service_id__n: z.string().exactOptional(),
    service_id__ic: z.string().exactOptional(),
    service_id__nic: z.string().exactOptional(),
    service_id__iew: z.string().exactOptional(),
    service_id__niew: z.string().exactOptional(),
    service_id__isw: z.string().exactOptional(),
    service_id__nisw: z.string().exactOptional(),
    service_id__ie: z.string().exactOptional(),
    service_id__nie: z.string().exactOptional(),
    service_id__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    provider_id__n: z.string().exactOptional(),
    provider__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ProviderNetworkSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ProviderNetworkSchema,
})

export const putCircuitsProviderNetworksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableProviderNetworkSchema,
  response: ProviderNetworkSchema,
})

export const deleteCircuitsProviderNetworksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchCircuitsProviderNetworksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableProviderNetworkSchema,
  response: ProviderNetworkSchema,
})

export const getCircuitsProvidersIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    account: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    asn_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    account__n: z.string().exactOptional(),
    account__ic: z.string().exactOptional(),
    account__nic: z.string().exactOptional(),
    account__iew: z.string().exactOptional(),
    account__niew: z.string().exactOptional(),
    account__isw: z.string().exactOptional(),
    account__nisw: z.string().exactOptional(),
    account__ie: z.string().exactOptional(),
    account__nie: z.string().exactOptional(),
    account__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    asn_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ProviderSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ProviderSchema,
})

export const putCircuitsProvidersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableProviderSchema,
  response: ProviderSchema,
})

export const deleteCircuitsProvidersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchCircuitsProvidersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableProviderSchema,
  response: ProviderSchema,
})

export const getDcimCableTerminationsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    cable: z.string().exactOptional(),
    cable_end: z.string().exactOptional(),
    termination_type: z.string().exactOptional(),
    termination_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    cable__n: z.string().exactOptional(),
    cable_end__n: z.string().exactOptional(),
    termination_type__n: z.string().exactOptional(),
    termination_id__n: z.string().exactOptional(),
    termination_id__lte: z.string().exactOptional(),
    termination_id__lt: z.string().exactOptional(),
    termination_id__gte: z.string().exactOptional(),
    termination_id__gt: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(CableTerminationSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CableTerminationSchema,
})

export const putDcimCableTerminationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CableTerminationSchema,
  response: CableTerminationSchema,
})

export const deleteDcimCableTerminationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimCableTerminationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CableTerminationSchema,
  response: CableTerminationSchema,
})

export const getDcimCablesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    label: z.string().exactOptional(),
    length: z.string().exactOptional(),
    length_unit: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    termination_a_type: z.string().exactOptional(),
    termination_a_id: z.string().exactOptional(),
    termination_b_type: z.string().exactOptional(),
    termination_b_id: z.string().exactOptional(),
    type: z.string().exactOptional(),
    status: z.string().exactOptional(),
    color: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    length__n: z.string().exactOptional(),
    length__lte: z.string().exactOptional(),
    length__lt: z.string().exactOptional(),
    length__gte: z.string().exactOptional(),
    length__gt: z.string().exactOptional(),
    length_unit__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    termination_a_type__n: z.string().exactOptional(),
    termination_a_id__n: z.string().exactOptional(),
    termination_a_id__lte: z.string().exactOptional(),
    termination_a_id__lt: z.string().exactOptional(),
    termination_a_id__gte: z.string().exactOptional(),
    termination_a_id__gt: z.string().exactOptional(),
    termination_b_type__n: z.string().exactOptional(),
    termination_b_id__n: z.string().exactOptional(),
    termination_b_id__lte: z.string().exactOptional(),
    termination_b_id__lt: z.string().exactOptional(),
    termination_b_id__gte: z.string().exactOptional(),
    termination_b_id__gt: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(CableSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CableSchema,
})

export const putDcimCablesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableCableSchema,
  response: CableSchema,
})

export const deleteDcimCablesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimCablesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableCableSchema,
  response: CableSchema,
})

export const getDcimConnectedDeviceIndexHandler = defineHandler({
  query: z.object({ peer_device: z.string(), peer_interface: z.string() }),
  response: DeviceSchema,
})

export const getDcimConsolePortTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    devicetype_id: z.string().exactOptional(),
    moduletype_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
    moduletype_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ConsolePortTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConsolePortTemplateSchema,
})

export const putDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableConsolePortTemplateSchema,
  response: ConsolePortTemplateSchema,
})

export const deleteDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableConsolePortTemplateSchema,
  response: ConsolePortTemplateSchema,
})

export const getDcimConsolePortsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    description: z.string().exactOptional(),
    cable_end: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis: z.string().exactOptional(),
    module_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
    occupied: z.string().exactOptional(),
    connected: z.string().exactOptional(),
    type: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    cable_end__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    rack__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    virtual_chassis__n: z.string().exactOptional(),
    module_id__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ConsolePortSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConsolePortSchema,
})

export const putDcimConsolePortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableConsolePortSchema,
  response: ConsolePortSchema,
})

export const deleteDcimConsolePortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimConsolePortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableConsolePortSchema,
  response: ConsolePortSchema,
})

export const getDcimConsolePortsIdTraceIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConsolePortSchema,
})

export const getDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    devicetype_id: z.string().exactOptional(),
    moduletype_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
    moduletype_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ConsoleServerPortTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConsoleServerPortTemplateSchema,
})

export const putDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableConsoleServerPortTemplateSchema,
  response: ConsoleServerPortTemplateSchema,
})

export const deleteDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableConsoleServerPortTemplateSchema,
  response: ConsoleServerPortTemplateSchema,
})

export const getDcimConsoleServerPortsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    description: z.string().exactOptional(),
    cable_end: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis: z.string().exactOptional(),
    module_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
    occupied: z.string().exactOptional(),
    connected: z.string().exactOptional(),
    type: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    cable_end__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    rack__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    virtual_chassis__n: z.string().exactOptional(),
    module_id__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ConsoleServerPortSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConsoleServerPortSchema,
})

export const putDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableConsoleServerPortSchema,
  response: ConsoleServerPortSchema,
})

export const deleteDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableConsoleServerPortSchema,
  response: ConsoleServerPortSchema,
})

export const getDcimConsoleServerPortsIdTraceIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConsoleServerPortSchema,
})

export const getDcimDeviceBayTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    devicetype_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(DeviceBayTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DeviceBayTemplateSchema,
})

export const putDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableDeviceBayTemplateSchema,
  response: DeviceBayTemplateSchema,
})

export const deleteDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableDeviceBayTemplateSchema,
  response: DeviceBayTemplateSchema,
})

export const getDcimDeviceBaysIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    rack__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    virtual_chassis__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(DeviceBaySchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DeviceBaySchema,
})

export const putDcimDeviceBaysIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableDeviceBaySchema,
  response: DeviceBaySchema,
})

export const deleteDcimDeviceBaysIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimDeviceBaysIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableDeviceBaySchema,
  response: DeviceBaySchema,
})

export const getDcimDeviceRolesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    color: z.string().exactOptional(),
    vm_role: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
    color__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(DeviceRoleSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DeviceRoleSchema,
})

export const putDcimDeviceRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DeviceRoleSchema,
  response: DeviceRoleSchema,
})

export const deleteDcimDeviceRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimDeviceRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DeviceRoleSchema,
  response: DeviceRoleSchema,
})

export const getDcimDeviceTypesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    model: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    part_number: z.string().exactOptional(),
    u_height: z.string().exactOptional(),
    is_full_depth: z.string().exactOptional(),
    subdevice_role: z.string().exactOptional(),
    airflow: z.string().exactOptional(),
    weight: z.string().exactOptional(),
    weight_unit: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    has_front_image: z.string().exactOptional(),
    has_rear_image: z.string().exactOptional(),
    console_ports: z.string().exactOptional(),
    console_server_ports: z.string().exactOptional(),
    power_ports: z.string().exactOptional(),
    power_outlets: z.string().exactOptional(),
    interfaces: z.string().exactOptional(),
    pass_through_ports: z.string().exactOptional(),
    module_bays: z.string().exactOptional(),
    device_bays: z.string().exactOptional(),
    inventory_items: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    model__n: z.string().exactOptional(),
    model__ic: z.string().exactOptional(),
    model__nic: z.string().exactOptional(),
    model__iew: z.string().exactOptional(),
    model__niew: z.string().exactOptional(),
    model__isw: z.string().exactOptional(),
    model__nisw: z.string().exactOptional(),
    model__ie: z.string().exactOptional(),
    model__nie: z.string().exactOptional(),
    model__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    part_number__n: z.string().exactOptional(),
    part_number__ic: z.string().exactOptional(),
    part_number__nic: z.string().exactOptional(),
    part_number__iew: z.string().exactOptional(),
    part_number__niew: z.string().exactOptional(),
    part_number__isw: z.string().exactOptional(),
    part_number__nisw: z.string().exactOptional(),
    part_number__ie: z.string().exactOptional(),
    part_number__nie: z.string().exactOptional(),
    part_number__empty: z.string().exactOptional(),
    u_height__n: z.string().exactOptional(),
    u_height__lte: z.string().exactOptional(),
    u_height__lt: z.string().exactOptional(),
    u_height__gte: z.string().exactOptional(),
    u_height__gt: z.string().exactOptional(),
    subdevice_role__n: z.string().exactOptional(),
    airflow__n: z.string().exactOptional(),
    weight__n: z.string().exactOptional(),
    weight__lte: z.string().exactOptional(),
    weight__lt: z.string().exactOptional(),
    weight__gte: z.string().exactOptional(),
    weight__gt: z.string().exactOptional(),
    weight_unit__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(DeviceTypeSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DeviceTypeSchema,
})

export const putDcimDeviceTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableDeviceTypeSchema,
  response: DeviceTypeSchema,
})

export const deleteDcimDeviceTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimDeviceTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableDeviceTypeSchema,
  response: DeviceTypeSchema,
})

export const getDcimDevicesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    asset_tag: z.string().exactOptional(),
    face: z.string().exactOptional(),
    position: z.string().exactOptional(),
    airflow: z.string().exactOptional(),
    vc_position: z.string().exactOptional(),
    vc_priority: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    local_context_data: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    device_type: z.string().exactOptional(),
    device_type_id: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    parent_device_id: z.string().exactOptional(),
    platform_id: z.string().exactOptional(),
    platform: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    cluster_id: z.string().exactOptional(),
    model: z.string().exactOptional(),
    name: z.string().exactOptional(),
    status: z.string().exactOptional(),
    is_full_depth: z.string().exactOptional(),
    mac_address: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    has_primary_ip: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis_member: z.string().exactOptional(),
    console_ports: z.string().exactOptional(),
    console_server_ports: z.string().exactOptional(),
    power_ports: z.string().exactOptional(),
    power_outlets: z.string().exactOptional(),
    interfaces: z.string().exactOptional(),
    pass_through_ports: z.string().exactOptional(),
    module_bays: z.string().exactOptional(),
    device_bays: z.string().exactOptional(),
    primary_ip4_id: z.string().exactOptional(),
    primary_ip6_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    asset_tag__n: z.string().exactOptional(),
    asset_tag__ic: z.string().exactOptional(),
    asset_tag__nic: z.string().exactOptional(),
    asset_tag__iew: z.string().exactOptional(),
    asset_tag__niew: z.string().exactOptional(),
    asset_tag__isw: z.string().exactOptional(),
    asset_tag__nisw: z.string().exactOptional(),
    asset_tag__ie: z.string().exactOptional(),
    asset_tag__nie: z.string().exactOptional(),
    asset_tag__empty: z.string().exactOptional(),
    face__n: z.string().exactOptional(),
    position__n: z.string().exactOptional(),
    position__lte: z.string().exactOptional(),
    position__lt: z.string().exactOptional(),
    position__gte: z.string().exactOptional(),
    position__gt: z.string().exactOptional(),
    airflow__n: z.string().exactOptional(),
    vc_position__n: z.string().exactOptional(),
    vc_position__lte: z.string().exactOptional(),
    vc_position__lt: z.string().exactOptional(),
    vc_position__gte: z.string().exactOptional(),
    vc_position__gt: z.string().exactOptional(),
    vc_priority__n: z.string().exactOptional(),
    vc_priority__lte: z.string().exactOptional(),
    vc_priority__lt: z.string().exactOptional(),
    vc_priority__gte: z.string().exactOptional(),
    vc_priority__gt: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
    device_type__n: z.string().exactOptional(),
    device_type_id__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    parent_device_id__n: z.string().exactOptional(),
    platform_id__n: z.string().exactOptional(),
    platform__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    cluster_id__n: z.string().exactOptional(),
    model__n: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    mac_address__n: z.string().exactOptional(),
    mac_address__ic: z.string().exactOptional(),
    mac_address__nic: z.string().exactOptional(),
    mac_address__iew: z.string().exactOptional(),
    mac_address__niew: z.string().exactOptional(),
    mac_address__isw: z.string().exactOptional(),
    mac_address__nisw: z.string().exactOptional(),
    mac_address__ie: z.string().exactOptional(),
    mac_address__nie: z.string().exactOptional(),
    serial__n: z.string().exactOptional(),
    serial__ic: z.string().exactOptional(),
    serial__nic: z.string().exactOptional(),
    serial__iew: z.string().exactOptional(),
    serial__niew: z.string().exactOptional(),
    serial__isw: z.string().exactOptional(),
    serial__nisw: z.string().exactOptional(),
    serial__ie: z.string().exactOptional(),
    serial__nie: z.string().exactOptional(),
    serial__empty: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    primary_ip4_id__n: z.string().exactOptional(),
    primary_ip6_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(DeviceWithConfigContextSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DeviceWithConfigContextSchema,
})

export const putDcimDevicesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableDeviceWithConfigContextSchema,
  response: DeviceWithConfigContextSchema,
})

export const deleteDcimDevicesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimDevicesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableDeviceWithConfigContextSchema,
  response: DeviceWithConfigContextSchema,
})

export const getDcimDevicesIdNapalmIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ method: z.string() }),
  response: DeviceNAPALMSchema,
})

export const getDcimFrontPortTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    color: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    devicetype_id: z.string().exactOptional(),
    moduletype_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
    color__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
    moduletype_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(FrontPortTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: FrontPortTemplateSchema,
})

export const putDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableFrontPortTemplateSchema,
  response: FrontPortTemplateSchema,
})

export const deleteDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableFrontPortTemplateSchema,
  response: FrontPortTemplateSchema,
})

export const getDcimFrontPortsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    type: z.string().exactOptional(),
    color: z.string().exactOptional(),
    description: z.string().exactOptional(),
    cable_end: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis: z.string().exactOptional(),
    module_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
    occupied: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
    color__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    cable_end__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    rack__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    virtual_chassis__n: z.string().exactOptional(),
    module_id__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(FrontPortSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: FrontPortSchema,
})

export const putDcimFrontPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableFrontPortSchema,
  response: FrontPortSchema,
})

export const deleteDcimFrontPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimFrontPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableFrontPortSchema,
  response: FrontPortSchema,
})

export const getDcimFrontPortsIdPathsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: FrontPortSchema,
})

export const getDcimInterfaceTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    mgmt_only: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    devicetype_id: z.string().exactOptional(),
    moduletype_id: z.string().exactOptional(),
    poe_mode: z.string().exactOptional(),
    poe_type: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
    moduletype_id__n: z.string().exactOptional(),
    poe_mode__n: z.string().exactOptional(),
    poe_type__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(InterfaceTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: InterfaceTemplateSchema,
})

export const putDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableInterfaceTemplateSchema,
  response: InterfaceTemplateSchema,
})

export const deleteDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableInterfaceTemplateSchema,
  response: InterfaceTemplateSchema,
})

export const getDcimInterfacesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    type: z.string().exactOptional(),
    enabled: z.string().exactOptional(),
    mtu: z.string().exactOptional(),
    mgmt_only: z.string().exactOptional(),
    poe_mode: z.string().exactOptional(),
    poe_type: z.string().exactOptional(),
    mode: z.string().exactOptional(),
    rf_role: z.string().exactOptional(),
    rf_channel: z.string().exactOptional(),
    rf_channel_frequency: z.string().exactOptional(),
    rf_channel_width: z.string().exactOptional(),
    tx_power: z.string().exactOptional(),
    description: z.string().exactOptional(),
    cable_end: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis: z.string().exactOptional(),
    module_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
    occupied: z.string().exactOptional(),
    connected: z.string().exactOptional(),
    kind: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    bridge_id: z.string().exactOptional(),
    lag_id: z.string().exactOptional(),
    speed: z.string().exactOptional(),
    duplex: z.string().exactOptional(),
    mac_address: z.string().exactOptional(),
    wwn: z.string().exactOptional(),
    vlan_id: z.string().exactOptional(),
    vlan: z.string().exactOptional(),
    vrf_id: z.string().exactOptional(),
    vrf: z.string().exactOptional(),
    vdc_id: z.string().exactOptional(),
    vdc_identifier: z.string().exactOptional(),
    vdc: z.string().exactOptional(),
    l2vpn_id: z.string().exactOptional(),
    l2vpn: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    mtu__n: z.string().exactOptional(),
    mtu__lte: z.string().exactOptional(),
    mtu__lt: z.string().exactOptional(),
    mtu__gte: z.string().exactOptional(),
    mtu__gt: z.string().exactOptional(),
    poe_mode__n: z.string().exactOptional(),
    poe_type__n: z.string().exactOptional(),
    mode__n: z.string().exactOptional(),
    rf_role__n: z.string().exactOptional(),
    rf_channel__n: z.string().exactOptional(),
    rf_channel_frequency__n: z.string().exactOptional(),
    rf_channel_frequency__lte: z.string().exactOptional(),
    rf_channel_frequency__lt: z.string().exactOptional(),
    rf_channel_frequency__gte: z.string().exactOptional(),
    rf_channel_frequency__gt: z.string().exactOptional(),
    rf_channel_width__n: z.string().exactOptional(),
    rf_channel_width__lte: z.string().exactOptional(),
    rf_channel_width__lt: z.string().exactOptional(),
    rf_channel_width__gte: z.string().exactOptional(),
    rf_channel_width__gt: z.string().exactOptional(),
    tx_power__n: z.string().exactOptional(),
    tx_power__lte: z.string().exactOptional(),
    tx_power__lt: z.string().exactOptional(),
    tx_power__gte: z.string().exactOptional(),
    tx_power__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    cable_end__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    rack__n: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    virtual_chassis__n: z.string().exactOptional(),
    module_id__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    bridge_id__n: z.string().exactOptional(),
    lag_id__n: z.string().exactOptional(),
    speed__n: z.string().exactOptional(),
    speed__lte: z.string().exactOptional(),
    speed__lt: z.string().exactOptional(),
    speed__gte: z.string().exactOptional(),
    speed__gt: z.string().exactOptional(),
    duplex__n: z.string().exactOptional(),
    mac_address__n: z.string().exactOptional(),
    mac_address__ic: z.string().exactOptional(),
    mac_address__nic: z.string().exactOptional(),
    mac_address__iew: z.string().exactOptional(),
    mac_address__niew: z.string().exactOptional(),
    mac_address__isw: z.string().exactOptional(),
    mac_address__nisw: z.string().exactOptional(),
    mac_address__ie: z.string().exactOptional(),
    mac_address__nie: z.string().exactOptional(),
    wwn__n: z.string().exactOptional(),
    wwn__ic: z.string().exactOptional(),
    wwn__nic: z.string().exactOptional(),
    wwn__iew: z.string().exactOptional(),
    wwn__niew: z.string().exactOptional(),
    wwn__isw: z.string().exactOptional(),
    wwn__nisw: z.string().exactOptional(),
    wwn__ie: z.string().exactOptional(),
    wwn__nie: z.string().exactOptional(),
    vrf_id__n: z.string().exactOptional(),
    vrf__n: z.string().exactOptional(),
    vdc_id__n: z.string().exactOptional(),
    vdc_identifier__n: z.string().exactOptional(),
    vdc__n: z.string().exactOptional(),
    l2vpn_id__n: z.string().exactOptional(),
    l2vpn__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(InterfaceSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: InterfaceSchema,
})

export const putDcimInterfacesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableInterfaceSchema,
  response: InterfaceSchema,
})

export const deleteDcimInterfacesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimInterfacesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableInterfaceSchema,
  response: InterfaceSchema,
})

export const getDcimInterfacesIdTraceIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: InterfaceSchema,
})

export const getDcimInventoryItemRolesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    color: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
    color__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(InventoryItemRoleSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: InventoryItemRoleSchema,
})

export const putDcimInventoryItemRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: InventoryItemRoleSchema,
  response: InventoryItemRoleSchema,
})

export const deleteDcimInventoryItemRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimInventoryItemRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: InventoryItemRoleSchema,
  response: InventoryItemRoleSchema,
})

export const getDcimInventoryItemTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    part_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    devicetype_id: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    component_type: z.string().exactOptional(),
    component_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    part_id__n: z.string().exactOptional(),
    part_id__ic: z.string().exactOptional(),
    part_id__nic: z.string().exactOptional(),
    part_id__iew: z.string().exactOptional(),
    part_id__niew: z.string().exactOptional(),
    part_id__isw: z.string().exactOptional(),
    part_id__nisw: z.string().exactOptional(),
    part_id__ie: z.string().exactOptional(),
    part_id__nie: z.string().exactOptional(),
    part_id__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    component_type__n: z.string().exactOptional(),
    component_id__n: z.string().exactOptional(),
    component_id__lte: z.string().exactOptional(),
    component_id__lt: z.string().exactOptional(),
    component_id__gte: z.string().exactOptional(),
    component_id__gt: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(InventoryItemTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: InventoryItemTemplateSchema,
})

export const putDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableInventoryItemTemplateSchema,
  response: InventoryItemTemplateSchema,
})

export const deleteDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimInventoryItemTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableInventoryItemTemplateSchema,
  response: InventoryItemTemplateSchema,
})

export const getDcimInventoryItemsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    part_id: z.string().exactOptional(),
    asset_tag: z.string().exactOptional(),
    discovered: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    component_type: z.string().exactOptional(),
    component_id: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    part_id__n: z.string().exactOptional(),
    part_id__ic: z.string().exactOptional(),
    part_id__nic: z.string().exactOptional(),
    part_id__iew: z.string().exactOptional(),
    part_id__niew: z.string().exactOptional(),
    part_id__isw: z.string().exactOptional(),
    part_id__nisw: z.string().exactOptional(),
    part_id__ie: z.string().exactOptional(),
    part_id__nie: z.string().exactOptional(),
    part_id__empty: z.string().exactOptional(),
    asset_tag__n: z.string().exactOptional(),
    asset_tag__ic: z.string().exactOptional(),
    asset_tag__nic: z.string().exactOptional(),
    asset_tag__iew: z.string().exactOptional(),
    asset_tag__niew: z.string().exactOptional(),
    asset_tag__isw: z.string().exactOptional(),
    asset_tag__nisw: z.string().exactOptional(),
    asset_tag__ie: z.string().exactOptional(),
    asset_tag__nie: z.string().exactOptional(),
    asset_tag__empty: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    rack__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    virtual_chassis__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    component_type__n: z.string().exactOptional(),
    component_id__n: z.string().exactOptional(),
    component_id__lte: z.string().exactOptional(),
    component_id__lt: z.string().exactOptional(),
    component_id__gte: z.string().exactOptional(),
    component_id__gt: z.string().exactOptional(),
    serial__n: z.string().exactOptional(),
    serial__ic: z.string().exactOptional(),
    serial__nic: z.string().exactOptional(),
    serial__iew: z.string().exactOptional(),
    serial__niew: z.string().exactOptional(),
    serial__isw: z.string().exactOptional(),
    serial__nisw: z.string().exactOptional(),
    serial__ie: z.string().exactOptional(),
    serial__nie: z.string().exactOptional(),
    serial__empty: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(InventoryItemSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: InventoryItemSchema,
})

export const putDcimInventoryItemsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableInventoryItemSchema,
  response: InventoryItemSchema,
})

export const deleteDcimInventoryItemsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimInventoryItemsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableInventoryItemSchema,
  response: InventoryItemSchema,
})

export const getDcimLocationsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    status: z.string().exactOptional(),
    description: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    parent__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(LocationSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: LocationSchema,
})

export const putDcimLocationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableLocationSchema,
  response: LocationSchema,
})

export const deleteDcimLocationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimLocationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableLocationSchema,
  response: LocationSchema,
})

export const getDcimManufacturersIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ManufacturerSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ManufacturerSchema,
})

export const putDcimManufacturersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ManufacturerSchema,
  response: ManufacturerSchema,
})

export const deleteDcimManufacturersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimManufacturersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ManufacturerSchema,
  response: ManufacturerSchema,
})

export const getDcimModuleBayTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    devicetype_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ModuleBayTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ModuleBayTemplateSchema,
})

export const putDcimModuleBayTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableModuleBayTemplateSchema,
  response: ModuleBayTemplateSchema,
})

export const deleteDcimModuleBayTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimModuleBayTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableModuleBayTemplateSchema,
  response: ModuleBayTemplateSchema,
})

export const getDcimModuleBaysIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    rack__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    virtual_chassis__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ModuleBaySchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ModuleBaySchema,
})

export const putDcimModuleBaysIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableModuleBaySchema,
  response: ModuleBaySchema,
})

export const deleteDcimModuleBaysIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimModuleBaysIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableModuleBaySchema,
  response: ModuleBaySchema,
})

export const getDcimModuleTypesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    model: z.string().exactOptional(),
    part_number: z.string().exactOptional(),
    weight: z.string().exactOptional(),
    weight_unit: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    console_ports: z.string().exactOptional(),
    console_server_ports: z.string().exactOptional(),
    power_ports: z.string().exactOptional(),
    power_outlets: z.string().exactOptional(),
    interfaces: z.string().exactOptional(),
    pass_through_ports: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    model__n: z.string().exactOptional(),
    model__ic: z.string().exactOptional(),
    model__nic: z.string().exactOptional(),
    model__iew: z.string().exactOptional(),
    model__niew: z.string().exactOptional(),
    model__isw: z.string().exactOptional(),
    model__nisw: z.string().exactOptional(),
    model__ie: z.string().exactOptional(),
    model__nie: z.string().exactOptional(),
    model__empty: z.string().exactOptional(),
    part_number__n: z.string().exactOptional(),
    part_number__ic: z.string().exactOptional(),
    part_number__nic: z.string().exactOptional(),
    part_number__iew: z.string().exactOptional(),
    part_number__niew: z.string().exactOptional(),
    part_number__isw: z.string().exactOptional(),
    part_number__nisw: z.string().exactOptional(),
    part_number__ie: z.string().exactOptional(),
    part_number__nie: z.string().exactOptional(),
    part_number__empty: z.string().exactOptional(),
    weight__n: z.string().exactOptional(),
    weight__lte: z.string().exactOptional(),
    weight__lt: z.string().exactOptional(),
    weight__gte: z.string().exactOptional(),
    weight__gt: z.string().exactOptional(),
    weight_unit__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ModuleTypeSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ModuleTypeSchema,
})

export const putDcimModuleTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableModuleTypeSchema,
  response: ModuleTypeSchema,
})

export const deleteDcimModuleTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimModuleTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableModuleTypeSchema,
  response: ModuleTypeSchema,
})

export const getDcimModulesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    status: z.string().exactOptional(),
    asset_tag: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    module_type_id: z.string().exactOptional(),
    module_type: z.string().exactOptional(),
    module_bay_id: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    asset_tag__n: z.string().exactOptional(),
    asset_tag__ic: z.string().exactOptional(),
    asset_tag__nic: z.string().exactOptional(),
    asset_tag__iew: z.string().exactOptional(),
    asset_tag__niew: z.string().exactOptional(),
    asset_tag__isw: z.string().exactOptional(),
    asset_tag__nisw: z.string().exactOptional(),
    asset_tag__ie: z.string().exactOptional(),
    asset_tag__nie: z.string().exactOptional(),
    asset_tag__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
    module_type_id__n: z.string().exactOptional(),
    module_type__n: z.string().exactOptional(),
    module_bay_id__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    serial__n: z.string().exactOptional(),
    serial__ic: z.string().exactOptional(),
    serial__nic: z.string().exactOptional(),
    serial__iew: z.string().exactOptional(),
    serial__niew: z.string().exactOptional(),
    serial__isw: z.string().exactOptional(),
    serial__nisw: z.string().exactOptional(),
    serial__ie: z.string().exactOptional(),
    serial__nie: z.string().exactOptional(),
    serial__empty: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ModuleSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ModuleSchema,
})

export const putDcimModulesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableModuleSchema,
  response: ModuleSchema,
})

export const deleteDcimModulesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimModulesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableModuleSchema,
  response: ModuleSchema,
})

export const getDcimPlatformsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    napalm_driver: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    napalm_driver__n: z.string().exactOptional(),
    napalm_driver__ic: z.string().exactOptional(),
    napalm_driver__nic: z.string().exactOptional(),
    napalm_driver__iew: z.string().exactOptional(),
    napalm_driver__niew: z.string().exactOptional(),
    napalm_driver__isw: z.string().exactOptional(),
    napalm_driver__nisw: z.string().exactOptional(),
    napalm_driver__ie: z.string().exactOptional(),
    napalm_driver__nie: z.string().exactOptional(),
    napalm_driver__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PlatformSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PlatformSchema,
})

export const putDcimPlatformsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePlatformSchema,
  response: PlatformSchema,
})

export const deleteDcimPlatformsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimPlatformsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePlatformSchema,
  response: PlatformSchema,
})

export const getDcimPowerFeedsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
    supply: z.string().exactOptional(),
    phase: z.string().exactOptional(),
    voltage: z.string().exactOptional(),
    amperage: z.string().exactOptional(),
    max_utilization: z.string().exactOptional(),
    cable_end: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
    occupied: z.string().exactOptional(),
    connected: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    power_panel_id: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    supply__n: z.string().exactOptional(),
    phase__n: z.string().exactOptional(),
    voltage__n: z.string().exactOptional(),
    voltage__lte: z.string().exactOptional(),
    voltage__lt: z.string().exactOptional(),
    voltage__gte: z.string().exactOptional(),
    voltage__gt: z.string().exactOptional(),
    amperage__n: z.string().exactOptional(),
    amperage__lte: z.string().exactOptional(),
    amperage__lt: z.string().exactOptional(),
    amperage__gte: z.string().exactOptional(),
    amperage__gt: z.string().exactOptional(),
    max_utilization__n: z.string().exactOptional(),
    max_utilization__lte: z.string().exactOptional(),
    max_utilization__lt: z.string().exactOptional(),
    max_utilization__gte: z.string().exactOptional(),
    max_utilization__gt: z.string().exactOptional(),
    cable_end__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    power_panel_id__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PowerFeedSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PowerFeedSchema,
})

export const putDcimPowerFeedsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerFeedSchema,
  response: PowerFeedSchema,
})

export const deleteDcimPowerFeedsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimPowerFeedsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerFeedSchema,
  response: PowerFeedSchema,
})

export const getDcimPowerFeedsIdTraceIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PowerFeedSchema,
})

export const getDcimPowerOutletTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    feed_leg: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    devicetype_id: z.string().exactOptional(),
    moduletype_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    feed_leg__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
    moduletype_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PowerOutletTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PowerOutletTemplateSchema,
})

export const putDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerOutletTemplateSchema,
  response: PowerOutletTemplateSchema,
})

export const deleteDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerOutletTemplateSchema,
  response: PowerOutletTemplateSchema,
})

export const getDcimPowerOutletsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    feed_leg: z.string().exactOptional(),
    description: z.string().exactOptional(),
    cable_end: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis: z.string().exactOptional(),
    module_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
    occupied: z.string().exactOptional(),
    connected: z.string().exactOptional(),
    type: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    feed_leg__n: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    cable_end__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    rack__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    virtual_chassis__n: z.string().exactOptional(),
    module_id__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PowerOutletSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PowerOutletSchema,
})

export const putDcimPowerOutletsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerOutletSchema,
  response: PowerOutletSchema,
})

export const deleteDcimPowerOutletsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimPowerOutletsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerOutletSchema,
  response: PowerOutletSchema,
})

export const getDcimPowerOutletsIdTraceIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PowerOutletSchema,
})

export const getDcimPowerPanelsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PowerPanelSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PowerPanelSchema,
})

export const putDcimPowerPanelsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerPanelSchema,
  response: PowerPanelSchema,
})

export const deleteDcimPowerPanelsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimPowerPanelsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerPanelSchema,
  response: PowerPanelSchema,
})

export const getDcimPowerPortTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    maximum_draw: z.string().exactOptional(),
    allocated_draw: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    devicetype_id: z.string().exactOptional(),
    moduletype_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    maximum_draw__n: z.string().exactOptional(),
    maximum_draw__lte: z.string().exactOptional(),
    maximum_draw__lt: z.string().exactOptional(),
    maximum_draw__gte: z.string().exactOptional(),
    maximum_draw__gt: z.string().exactOptional(),
    allocated_draw__n: z.string().exactOptional(),
    allocated_draw__lte: z.string().exactOptional(),
    allocated_draw__lt: z.string().exactOptional(),
    allocated_draw__gte: z.string().exactOptional(),
    allocated_draw__gt: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
    moduletype_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PowerPortTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PowerPortTemplateSchema,
})

export const putDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerPortTemplateSchema,
  response: PowerPortTemplateSchema,
})

export const deleteDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerPortTemplateSchema,
  response: PowerPortTemplateSchema,
})

export const getDcimPowerPortsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    maximum_draw: z.string().exactOptional(),
    allocated_draw: z.string().exactOptional(),
    description: z.string().exactOptional(),
    cable_end: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis: z.string().exactOptional(),
    module_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
    occupied: z.string().exactOptional(),
    connected: z.string().exactOptional(),
    type: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    maximum_draw__n: z.string().exactOptional(),
    maximum_draw__lte: z.string().exactOptional(),
    maximum_draw__lt: z.string().exactOptional(),
    maximum_draw__gte: z.string().exactOptional(),
    maximum_draw__gt: z.string().exactOptional(),
    allocated_draw__n: z.string().exactOptional(),
    allocated_draw__lte: z.string().exactOptional(),
    allocated_draw__lt: z.string().exactOptional(),
    allocated_draw__gte: z.string().exactOptional(),
    allocated_draw__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    cable_end__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    rack__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    virtual_chassis__n: z.string().exactOptional(),
    module_id__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PowerPortSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PowerPortSchema,
})

export const putDcimPowerPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerPortSchema,
  response: PowerPortSchema,
})

export const deleteDcimPowerPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimPowerPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePowerPortSchema,
  response: PowerPortSchema,
})

export const getDcimPowerPortsIdTraceIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PowerPortSchema,
})

export const getDcimRackReservationsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    description: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    user: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    user_id__n: z.string().exactOptional(),
    user__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(RackReservationSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RackReservationSchema,
})

export const putDcimRackReservationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRackReservationSchema,
  response: RackReservationSchema,
})

export const deleteDcimRackReservationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimRackReservationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRackReservationSchema,
  response: RackReservationSchema,
})

export const getDcimRackRolesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    color: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
    color__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(RackRoleSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RackRoleSchema,
})

export const putDcimRackRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RackRoleSchema,
  response: RackRoleSchema,
})

export const deleteDcimRackRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimRackRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RackRoleSchema,
  response: RackRoleSchema,
})

export const getDcimRacksIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    facility_id: z.string().exactOptional(),
    asset_tag: z.string().exactOptional(),
    u_height: z.string().exactOptional(),
    desc_units: z.string().exactOptional(),
    outer_width: z.string().exactOptional(),
    outer_depth: z.string().exactOptional(),
    outer_unit: z.string().exactOptional(),
    mounting_depth: z.string().exactOptional(),
    weight: z.string().exactOptional(),
    max_weight: z.string().exactOptional(),
    weight_unit: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
    width: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    facility_id__n: z.string().exactOptional(),
    facility_id__ic: z.string().exactOptional(),
    facility_id__nic: z.string().exactOptional(),
    facility_id__iew: z.string().exactOptional(),
    facility_id__niew: z.string().exactOptional(),
    facility_id__isw: z.string().exactOptional(),
    facility_id__nisw: z.string().exactOptional(),
    facility_id__ie: z.string().exactOptional(),
    facility_id__nie: z.string().exactOptional(),
    facility_id__empty: z.string().exactOptional(),
    asset_tag__n: z.string().exactOptional(),
    asset_tag__ic: z.string().exactOptional(),
    asset_tag__nic: z.string().exactOptional(),
    asset_tag__iew: z.string().exactOptional(),
    asset_tag__niew: z.string().exactOptional(),
    asset_tag__isw: z.string().exactOptional(),
    asset_tag__nisw: z.string().exactOptional(),
    asset_tag__ie: z.string().exactOptional(),
    asset_tag__nie: z.string().exactOptional(),
    asset_tag__empty: z.string().exactOptional(),
    u_height__n: z.string().exactOptional(),
    u_height__lte: z.string().exactOptional(),
    u_height__lt: z.string().exactOptional(),
    u_height__gte: z.string().exactOptional(),
    u_height__gt: z.string().exactOptional(),
    outer_width__n: z.string().exactOptional(),
    outer_width__lte: z.string().exactOptional(),
    outer_width__lt: z.string().exactOptional(),
    outer_width__gte: z.string().exactOptional(),
    outer_width__gt: z.string().exactOptional(),
    outer_depth__n: z.string().exactOptional(),
    outer_depth__lte: z.string().exactOptional(),
    outer_depth__lt: z.string().exactOptional(),
    outer_depth__gte: z.string().exactOptional(),
    outer_depth__gt: z.string().exactOptional(),
    outer_unit__n: z.string().exactOptional(),
    mounting_depth__n: z.string().exactOptional(),
    mounting_depth__lte: z.string().exactOptional(),
    mounting_depth__lt: z.string().exactOptional(),
    mounting_depth__gte: z.string().exactOptional(),
    mounting_depth__gt: z.string().exactOptional(),
    weight__n: z.string().exactOptional(),
    weight__lte: z.string().exactOptional(),
    weight__lt: z.string().exactOptional(),
    weight__gte: z.string().exactOptional(),
    weight__gt: z.string().exactOptional(),
    max_weight__n: z.string().exactOptional(),
    max_weight__lte: z.string().exactOptional(),
    max_weight__lt: z.string().exactOptional(),
    max_weight__gte: z.string().exactOptional(),
    max_weight__gt: z.string().exactOptional(),
    weight_unit__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    width__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    serial__n: z.string().exactOptional(),
    serial__ic: z.string().exactOptional(),
    serial__nic: z.string().exactOptional(),
    serial__iew: z.string().exactOptional(),
    serial__niew: z.string().exactOptional(),
    serial__isw: z.string().exactOptional(),
    serial__nisw: z.string().exactOptional(),
    serial__ie: z.string().exactOptional(),
    serial__nie: z.string().exactOptional(),
    serial__empty: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(RackSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RackSchema,
})

export const putDcimRacksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRackSchema,
  response: RackSchema,
})

export const deleteDcimRacksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimRacksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRackSchema,
  response: RackSchema,
})

export const getDcimRacksIdElevationIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    q: z.string().min(1).exactOptional(),
    face: z.enum(['front', 'rear']).default('front').exactOptional(),
    render: z.enum(['json', 'svg']).default('json').exactOptional(),
    unit_width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(220)
      .exactOptional(),
    unit_height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(22)
      .exactOptional(),
    legend_width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(30)
      .exactOptional(),
    margin_width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(15)
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    expand_devices: z.stringbool().default(true).exactOptional(),
    include_images: z.stringbool().default(true).exactOptional(),
  }),
  response: z.array(RackUnitSchema),
})

export const getDcimRearPortTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    color: z.string().exactOptional(),
    positions: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    devicetype_id: z.string().exactOptional(),
    moduletype_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
    color__empty: z.string().exactOptional(),
    positions__n: z.string().exactOptional(),
    positions__lte: z.string().exactOptional(),
    positions__lt: z.string().exactOptional(),
    positions__gte: z.string().exactOptional(),
    positions__gt: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
    moduletype_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(RearPortTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RearPortTemplateSchema,
})

export const putDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRearPortTemplateSchema,
  response: RearPortTemplateSchema,
})

export const deleteDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRearPortTemplateSchema,
  response: RearPortTemplateSchema,
})

export const getDcimRearPortsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    label: z.string().exactOptional(),
    type: z.string().exactOptional(),
    color: z.string().exactOptional(),
    positions: z.string().exactOptional(),
    description: z.string().exactOptional(),
    cable_end: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_chassis_id: z.string().exactOptional(),
    virtual_chassis: z.string().exactOptional(),
    module_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
    occupied: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    label__n: z.string().exactOptional(),
    label__ic: z.string().exactOptional(),
    label__nic: z.string().exactOptional(),
    label__iew: z.string().exactOptional(),
    label__niew: z.string().exactOptional(),
    label__isw: z.string().exactOptional(),
    label__nisw: z.string().exactOptional(),
    label__ie: z.string().exactOptional(),
    label__nie: z.string().exactOptional(),
    label__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
    color__empty: z.string().exactOptional(),
    positions__n: z.string().exactOptional(),
    positions__lte: z.string().exactOptional(),
    positions__lt: z.string().exactOptional(),
    positions__gte: z.string().exactOptional(),
    positions__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    cable_end__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    rack__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_chassis_id__n: z.string().exactOptional(),
    virtual_chassis__n: z.string().exactOptional(),
    module_id__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(RearPortSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RearPortSchema,
})

export const putDcimRearPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRearPortSchema,
  response: RearPortSchema,
})

export const deleteDcimRearPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimRearPortsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRearPortSchema,
  response: RearPortSchema,
})

export const getDcimRearPortsIdPathsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RearPortSchema,
})

export const getDcimRegionsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    parent__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(RegionSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RegionSchema,
})

export const putDcimRegionsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRegionSchema,
  response: RegionSchema,
})

export const deleteDcimRegionsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimRegionsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRegionSchema,
  response: RegionSchema,
})

export const getDcimSiteGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    parent__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(SiteGroupSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SiteGroupSchema,
})

export const putDcimSiteGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableSiteGroupSchema,
  response: SiteGroupSchema,
})

export const deleteDcimSiteGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimSiteGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableSiteGroupSchema,
  response: SiteGroupSchema,
})

export const getDcimSitesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    facility: z.string().exactOptional(),
    latitude: z.string().exactOptional(),
    longitude: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    status: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    asn: z.string().exactOptional(),
    asn_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    facility__n: z.string().exactOptional(),
    facility__ic: z.string().exactOptional(),
    facility__nic: z.string().exactOptional(),
    facility__iew: z.string().exactOptional(),
    facility__niew: z.string().exactOptional(),
    facility__isw: z.string().exactOptional(),
    facility__nisw: z.string().exactOptional(),
    facility__ie: z.string().exactOptional(),
    facility__nie: z.string().exactOptional(),
    facility__empty: z.string().exactOptional(),
    latitude__n: z.string().exactOptional(),
    latitude__lte: z.string().exactOptional(),
    latitude__lt: z.string().exactOptional(),
    latitude__gte: z.string().exactOptional(),
    latitude__gt: z.string().exactOptional(),
    longitude__n: z.string().exactOptional(),
    longitude__lte: z.string().exactOptional(),
    longitude__lt: z.string().exactOptional(),
    longitude__gte: z.string().exactOptional(),
    longitude__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    asn__n: z.string().exactOptional(),
    asn_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(SiteSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SiteSchema,
})

export const putDcimSitesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableSiteSchema,
  response: SiteSchema,
})

export const deleteDcimSitesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimSitesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableSiteSchema,
  response: SiteSchema,
})

export const getDcimVirtualChassisIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    domain: z.string().exactOptional(),
    name: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    master_id: z.string().exactOptional(),
    master: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    domain__n: z.string().exactOptional(),
    domain__ic: z.string().exactOptional(),
    domain__nic: z.string().exactOptional(),
    domain__iew: z.string().exactOptional(),
    domain__niew: z.string().exactOptional(),
    domain__isw: z.string().exactOptional(),
    domain__nisw: z.string().exactOptional(),
    domain__ie: z.string().exactOptional(),
    domain__nie: z.string().exactOptional(),
    domain__empty: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    master_id__n: z.string().exactOptional(),
    master__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(VirtualChassisSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: VirtualChassisSchema,
})

export const putDcimVirtualChassisIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVirtualChassisSchema,
  response: VirtualChassisSchema,
})

export const deleteDcimVirtualChassisIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimVirtualChassisIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVirtualChassisSchema,
  response: VirtualChassisSchema,
})

export const getDcimVirtualDeviceContextsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    name: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    status: z.string().exactOptional(),
    has_primary_ip: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(VirtualDeviceContextSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: VirtualDeviceContextSchema,
})

export const putDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVirtualDeviceContextSchema,
  response: VirtualDeviceContextSchema,
})

export const deleteDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimVirtualDeviceContextsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVirtualDeviceContextSchema,
  response: VirtualDeviceContextSchema,
})

export const getExtrasConfigContextsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    is_active: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    location_id: z.string().exactOptional(),
    location: z.string().exactOptional(),
    device_type_id: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    platform_id: z.string().exactOptional(),
    platform: z.string().exactOptional(),
    cluster_type_id: z.string().exactOptional(),
    cluster_type: z.string().exactOptional(),
    cluster_group_id: z.string().exactOptional(),
    cluster_group: z.string().exactOptional(),
    cluster_id: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    tag_id: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    location_id__n: z.string().exactOptional(),
    location__n: z.string().exactOptional(),
    device_type_id__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    platform_id__n: z.string().exactOptional(),
    platform__n: z.string().exactOptional(),
    cluster_type_id__n: z.string().exactOptional(),
    cluster_type__n: z.string().exactOptional(),
    cluster_group_id__n: z.string().exactOptional(),
    cluster_group__n: z.string().exactOptional(),
    cluster_id__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    tag_id__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ConfigContextSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConfigContextSchema,
})

export const putExtrasConfigContextsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableConfigContextSchema,
  response: ConfigContextSchema,
})

export const deleteExtrasConfigContextsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchExtrasConfigContextsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableConfigContextSchema,
  response: ConfigContextSchema,
})

export const getExtrasContentTypesIndexHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    app_label: z.string().exactOptional(),
    model: z.string().exactOptional(),
    q: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ContentTypeSchema),
  }),
})

export const getExtrasContentTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ContentTypeSchema,
})

export const getExtrasCustomFieldsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    content_types: z.string().exactOptional(),
    name: z.string().exactOptional(),
    group_name: z.string().exactOptional(),
    required: z.string().exactOptional(),
    search_weight: z.string().exactOptional(),
    filter_logic: z.string().exactOptional(),
    ui_visibility: z.string().exactOptional(),
    weight: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    type: z.string().exactOptional(),
    content_type_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    content_types__n: z.string().exactOptional(),
    content_types__ic: z.string().exactOptional(),
    content_types__nic: z.string().exactOptional(),
    content_types__iew: z.string().exactOptional(),
    content_types__niew: z.string().exactOptional(),
    content_types__isw: z.string().exactOptional(),
    content_types__nisw: z.string().exactOptional(),
    content_types__ie: z.string().exactOptional(),
    content_types__nie: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    group_name__n: z.string().exactOptional(),
    group_name__ic: z.string().exactOptional(),
    group_name__nic: z.string().exactOptional(),
    group_name__iew: z.string().exactOptional(),
    group_name__niew: z.string().exactOptional(),
    group_name__isw: z.string().exactOptional(),
    group_name__nisw: z.string().exactOptional(),
    group_name__ie: z.string().exactOptional(),
    group_name__nie: z.string().exactOptional(),
    group_name__empty: z.string().exactOptional(),
    search_weight__n: z.string().exactOptional(),
    search_weight__lte: z.string().exactOptional(),
    search_weight__lt: z.string().exactOptional(),
    search_weight__gte: z.string().exactOptional(),
    search_weight__gt: z.string().exactOptional(),
    filter_logic__n: z.string().exactOptional(),
    ui_visibility__n: z.string().exactOptional(),
    weight__n: z.string().exactOptional(),
    weight__lte: z.string().exactOptional(),
    weight__lt: z.string().exactOptional(),
    weight__gte: z.string().exactOptional(),
    weight__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    content_type_id__n: z.string().exactOptional(),
    content_type_id__lte: z.string().exactOptional(),
    content_type_id__lt: z.string().exactOptional(),
    content_type_id__gte: z.string().exactOptional(),
    content_type_id__gt: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(CustomFieldSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomFieldSchema,
})

export const putExtrasCustomFieldsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableCustomFieldSchema,
  response: CustomFieldSchema,
})

export const deleteExtrasCustomFieldsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchExtrasCustomFieldsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableCustomFieldSchema,
  response: CustomFieldSchema,
})

export const getExtrasCustomLinksIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    content_types: z.string().exactOptional(),
    name: z.string().exactOptional(),
    enabled: z.string().exactOptional(),
    link_text: z.string().exactOptional(),
    link_url: z.string().exactOptional(),
    weight: z.string().exactOptional(),
    group_name: z.string().exactOptional(),
    new_window: z.string().exactOptional(),
    q: z.string().exactOptional(),
    content_type_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    content_types__n: z.string().exactOptional(),
    content_types__ic: z.string().exactOptional(),
    content_types__nic: z.string().exactOptional(),
    content_types__iew: z.string().exactOptional(),
    content_types__niew: z.string().exactOptional(),
    content_types__isw: z.string().exactOptional(),
    content_types__nisw: z.string().exactOptional(),
    content_types__ie: z.string().exactOptional(),
    content_types__nie: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    link_text__n: z.string().exactOptional(),
    link_text__ic: z.string().exactOptional(),
    link_text__nic: z.string().exactOptional(),
    link_text__iew: z.string().exactOptional(),
    link_text__niew: z.string().exactOptional(),
    link_text__isw: z.string().exactOptional(),
    link_text__nisw: z.string().exactOptional(),
    link_text__ie: z.string().exactOptional(),
    link_text__nie: z.string().exactOptional(),
    link_url__n: z.string().exactOptional(),
    link_url__ic: z.string().exactOptional(),
    link_url__nic: z.string().exactOptional(),
    link_url__iew: z.string().exactOptional(),
    link_url__niew: z.string().exactOptional(),
    link_url__isw: z.string().exactOptional(),
    link_url__nisw: z.string().exactOptional(),
    link_url__ie: z.string().exactOptional(),
    link_url__nie: z.string().exactOptional(),
    weight__n: z.string().exactOptional(),
    weight__lte: z.string().exactOptional(),
    weight__lt: z.string().exactOptional(),
    weight__gte: z.string().exactOptional(),
    weight__gt: z.string().exactOptional(),
    group_name__n: z.string().exactOptional(),
    group_name__ic: z.string().exactOptional(),
    group_name__nic: z.string().exactOptional(),
    group_name__iew: z.string().exactOptional(),
    group_name__niew: z.string().exactOptional(),
    group_name__isw: z.string().exactOptional(),
    group_name__nisw: z.string().exactOptional(),
    group_name__ie: z.string().exactOptional(),
    group_name__nie: z.string().exactOptional(),
    group_name__empty: z.string().exactOptional(),
    content_type_id__n: z.string().exactOptional(),
    content_type_id__lte: z.string().exactOptional(),
    content_type_id__lt: z.string().exactOptional(),
    content_type_id__gte: z.string().exactOptional(),
    content_type_id__gt: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(CustomLinkSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomLinkSchema,
})

export const putExtrasCustomLinksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CustomLinkSchema,
  response: CustomLinkSchema,
})

export const deleteExtrasCustomLinksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchExtrasCustomLinksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CustomLinkSchema,
  response: CustomLinkSchema,
})

export const getExtrasExportTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    content_types: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    content_type_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    content_types__n: z.string().exactOptional(),
    content_types__ic: z.string().exactOptional(),
    content_types__nic: z.string().exactOptional(),
    content_types__iew: z.string().exactOptional(),
    content_types__niew: z.string().exactOptional(),
    content_types__isw: z.string().exactOptional(),
    content_types__nisw: z.string().exactOptional(),
    content_types__ie: z.string().exactOptional(),
    content_types__nie: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    content_type_id__n: z.string().exactOptional(),
    content_type_id__lte: z.string().exactOptional(),
    content_type_id__lt: z.string().exactOptional(),
    content_type_id__gte: z.string().exactOptional(),
    content_type_id__gt: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ExportTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ExportTemplateSchema,
})

export const putExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ExportTemplateSchema,
  response: ExportTemplateSchema,
})

export const deleteExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ExportTemplateSchema,
  response: ExportTemplateSchema,
})

export const getExtrasImageAttachmentsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    content_type_id: z.string().exactOptional(),
    object_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    q: z.string().exactOptional(),
    created: z.string().exactOptional(),
    content_type: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    content_type_id__n: z.string().exactOptional(),
    object_id__n: z.string().exactOptional(),
    object_id__lte: z.string().exactOptional(),
    object_id__lt: z.string().exactOptional(),
    object_id__gte: z.string().exactOptional(),
    object_id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    content_type__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ImageAttachmentSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ImageAttachmentSchema,
})

export const putExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ImageAttachmentSchema,
  response: ImageAttachmentSchema,
})

export const deleteExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ImageAttachmentSchema,
  response: ImageAttachmentSchema,
})

export const getExtrasJobResultsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    interval: z.string().exactOptional(),
    status: z.string().exactOptional(),
    user: z.string().exactOptional(),
    obj_type: z.string().exactOptional(),
    name: z.string().exactOptional(),
    q: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__before: z.string().exactOptional(),
    created__after: z.string().exactOptional(),
    scheduled: z.string().exactOptional(),
    scheduled__before: z.string().exactOptional(),
    scheduled__after: z.string().exactOptional(),
    started: z.string().exactOptional(),
    started__before: z.string().exactOptional(),
    started__after: z.string().exactOptional(),
    completed: z.string().exactOptional(),
    completed__before: z.string().exactOptional(),
    completed__after: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    interval__n: z.string().exactOptional(),
    interval__lte: z.string().exactOptional(),
    interval__lt: z.string().exactOptional(),
    interval__gte: z.string().exactOptional(),
    interval__gt: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    user__n: z.string().exactOptional(),
    obj_type__n: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(JobResultSchema),
  }),
})

export const getExtrasJobResultsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: JobResultSchema,
})

export const getExtrasJournalEntriesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    assigned_object_type_id: z.string().exactOptional(),
    assigned_object_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    kind: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    assigned_object_type: z.string().exactOptional(),
    created_by_id: z.string().exactOptional(),
    created_by: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    assigned_object_type_id__n: z.string().exactOptional(),
    assigned_object_id__n: z.string().exactOptional(),
    assigned_object_id__lte: z.string().exactOptional(),
    assigned_object_id__lt: z.string().exactOptional(),
    assigned_object_id__gte: z.string().exactOptional(),
    assigned_object_id__gt: z.string().exactOptional(),
    kind__n: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    assigned_object_type__n: z.string().exactOptional(),
    created_by_id__n: z.string().exactOptional(),
    created_by__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(JournalEntrySchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: JournalEntrySchema,
})

export const putExtrasJournalEntriesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableJournalEntrySchema,
  response: JournalEntrySchema,
})

export const deleteExtrasJournalEntriesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchExtrasJournalEntriesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableJournalEntrySchema,
  response: JournalEntrySchema,
})

export const getExtrasObjectChangesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    user: z.string().exactOptional(),
    user_name: z.string().exactOptional(),
    request_id: z.string().exactOptional(),
    action: z.string().exactOptional(),
    changed_object_type_id: z.string().exactOptional(),
    changed_object_id: z.string().exactOptional(),
    object_repr: z.string().exactOptional(),
    q: z.string().exactOptional(),
    time: z.string().exactOptional(),
    changed_object_type: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    user__n: z.string().exactOptional(),
    user_name__n: z.string().exactOptional(),
    user_name__ic: z.string().exactOptional(),
    user_name__nic: z.string().exactOptional(),
    user_name__iew: z.string().exactOptional(),
    user_name__niew: z.string().exactOptional(),
    user_name__isw: z.string().exactOptional(),
    user_name__nisw: z.string().exactOptional(),
    user_name__ie: z.string().exactOptional(),
    user_name__nie: z.string().exactOptional(),
    user_name__empty: z.string().exactOptional(),
    action__n: z.string().exactOptional(),
    changed_object_type_id__n: z.string().exactOptional(),
    changed_object_id__n: z.string().exactOptional(),
    changed_object_id__lte: z.string().exactOptional(),
    changed_object_id__lt: z.string().exactOptional(),
    changed_object_id__gte: z.string().exactOptional(),
    changed_object_id__gt: z.string().exactOptional(),
    object_repr__n: z.string().exactOptional(),
    object_repr__ic: z.string().exactOptional(),
    object_repr__nic: z.string().exactOptional(),
    object_repr__iew: z.string().exactOptional(),
    object_repr__niew: z.string().exactOptional(),
    object_repr__isw: z.string().exactOptional(),
    object_repr__nisw: z.string().exactOptional(),
    object_repr__ie: z.string().exactOptional(),
    object_repr__nie: z.string().exactOptional(),
    object_repr__empty: z.string().exactOptional(),
    changed_object_type__n: z.string().exactOptional(),
    user_id__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ObjectChangeSchema),
  }),
})

export const getExtrasObjectChangesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ObjectChangeSchema,
})

export const getExtrasReportsIndexHandler = defineHandler({})

export const getExtrasReportsIdIndexHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postExtrasReportsIdRunIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getExtrasSavedFiltersIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    content_types: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    enabled: z.string().exactOptional(),
    shared: z.string().exactOptional(),
    weight: z.string().exactOptional(),
    q: z.string().exactOptional(),
    content_type_id: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    user: z.string().exactOptional(),
    usable: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    content_types__n: z.string().exactOptional(),
    content_types__ic: z.string().exactOptional(),
    content_types__nic: z.string().exactOptional(),
    content_types__iew: z.string().exactOptional(),
    content_types__niew: z.string().exactOptional(),
    content_types__isw: z.string().exactOptional(),
    content_types__nisw: z.string().exactOptional(),
    content_types__ie: z.string().exactOptional(),
    content_types__nie: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    weight__n: z.string().exactOptional(),
    weight__lte: z.string().exactOptional(),
    weight__lt: z.string().exactOptional(),
    weight__gte: z.string().exactOptional(),
    weight__gt: z.string().exactOptional(),
    content_type_id__n: z.string().exactOptional(),
    content_type_id__lte: z.string().exactOptional(),
    content_type_id__lt: z.string().exactOptional(),
    content_type_id__gte: z.string().exactOptional(),
    content_type_id__gt: z.string().exactOptional(),
    user_id__n: z.string().exactOptional(),
    user__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(SavedFilterSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SavedFilterSchema,
})

export const putExtrasSavedFiltersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SavedFilterSchema,
  response: SavedFilterSchema,
})

export const deleteExtrasSavedFiltersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchExtrasSavedFiltersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SavedFilterSchema,
  response: SavedFilterSchema,
})

export const getExtrasScriptsIndexHandler = defineHandler({})

export const getExtrasScriptsIdIndexHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getExtrasTagsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    color: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    content_type: z.string().exactOptional(),
    content_type_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
    color__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(TagSchema),
  }),
})

export const putExtrasTagsIndexHandler = defineHandler({ json: TagSchema, response: TagSchema })

export const postExtrasTagsIndexHandler = defineHandler({ json: TagSchema, response: TagSchema })

export const deleteExtrasTagsIndexHandler = defineHandler({})

export const patchExtrasTagsIndexHandler = defineHandler({ json: TagSchema, response: TagSchema })

export const getExtrasTagsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TagSchema,
})

export const putExtrasTagsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: TagSchema,
  response: TagSchema,
})

export const deleteExtrasTagsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchExtrasTagsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: TagSchema,
  response: TagSchema,
})

export const getExtrasWebhooksIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type_create: z.string().exactOptional(),
    type_update: z.string().exactOptional(),
    type_delete: z.string().exactOptional(),
    payload_url: z.string().exactOptional(),
    enabled: z.string().exactOptional(),
    http_method: z.string().exactOptional(),
    http_content_type: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    ssl_verification: z.string().exactOptional(),
    ca_file_path: z.string().exactOptional(),
    q: z.string().exactOptional(),
    content_type_id: z.string().exactOptional(),
    content_types: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    payload_url__n: z.string().exactOptional(),
    payload_url__ic: z.string().exactOptional(),
    payload_url__nic: z.string().exactOptional(),
    payload_url__iew: z.string().exactOptional(),
    payload_url__niew: z.string().exactOptional(),
    payload_url__isw: z.string().exactOptional(),
    payload_url__nisw: z.string().exactOptional(),
    payload_url__ie: z.string().exactOptional(),
    payload_url__nie: z.string().exactOptional(),
    payload_url__empty: z.string().exactOptional(),
    http_method__n: z.string().exactOptional(),
    http_content_type__n: z.string().exactOptional(),
    http_content_type__ic: z.string().exactOptional(),
    http_content_type__nic: z.string().exactOptional(),
    http_content_type__iew: z.string().exactOptional(),
    http_content_type__niew: z.string().exactOptional(),
    http_content_type__isw: z.string().exactOptional(),
    http_content_type__nisw: z.string().exactOptional(),
    http_content_type__ie: z.string().exactOptional(),
    http_content_type__nie: z.string().exactOptional(),
    http_content_type__empty: z.string().exactOptional(),
    secret__n: z.string().exactOptional(),
    secret__ic: z.string().exactOptional(),
    secret__nic: z.string().exactOptional(),
    secret__iew: z.string().exactOptional(),
    secret__niew: z.string().exactOptional(),
    secret__isw: z.string().exactOptional(),
    secret__nisw: z.string().exactOptional(),
    secret__ie: z.string().exactOptional(),
    secret__nie: z.string().exactOptional(),
    secret__empty: z.string().exactOptional(),
    ca_file_path__n: z.string().exactOptional(),
    ca_file_path__ic: z.string().exactOptional(),
    ca_file_path__nic: z.string().exactOptional(),
    ca_file_path__iew: z.string().exactOptional(),
    ca_file_path__niew: z.string().exactOptional(),
    ca_file_path__isw: z.string().exactOptional(),
    ca_file_path__nisw: z.string().exactOptional(),
    ca_file_path__ie: z.string().exactOptional(),
    ca_file_path__nie: z.string().exactOptional(),
    ca_file_path__empty: z.string().exactOptional(),
    content_type_id__n: z.string().exactOptional(),
    content_type_id__lte: z.string().exactOptional(),
    content_type_id__lt: z.string().exactOptional(),
    content_type_id__gte: z.string().exactOptional(),
    content_type_id__gt: z.string().exactOptional(),
    content_types__n: z.string().exactOptional(),
    content_types__ic: z.string().exactOptional(),
    content_types__nic: z.string().exactOptional(),
    content_types__iew: z.string().exactOptional(),
    content_types__niew: z.string().exactOptional(),
    content_types__isw: z.string().exactOptional(),
    content_types__nisw: z.string().exactOptional(),
    content_types__ie: z.string().exactOptional(),
    content_types__nie: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(WebhookSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WebhookSchema,
})

export const putExtrasWebhooksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WebhookSchema,
  response: WebhookSchema,
})

export const deleteExtrasWebhooksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchExtrasWebhooksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WebhookSchema,
  response: WebhookSchema,
})

export const getIpamAggregatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    date_added: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    family: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    prefix: z.string().exactOptional(),
    rir_id: z.string().exactOptional(),
    rir: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    date_added__n: z.string().exactOptional(),
    date_added__lte: z.string().exactOptional(),
    date_added__lt: z.string().exactOptional(),
    date_added__gte: z.string().exactOptional(),
    date_added__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    rir_id__n: z.string().exactOptional(),
    rir__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(AggregateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AggregateSchema,
})

export const putIpamAggregatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableAggregateSchema,
  response: AggregateSchema,
})

export const deleteIpamAggregatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamAggregatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableAggregateSchema,
  response: AggregateSchema,
})

export const getIpamAsnsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    asn: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    rir_id: z.string().exactOptional(),
    rir: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    asn__n: z.string().exactOptional(),
    asn__lte: z.string().exactOptional(),
    asn__lt: z.string().exactOptional(),
    asn__gte: z.string().exactOptional(),
    asn__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    rir_id__n: z.string().exactOptional(),
    rir__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ASNSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ASNSchema,
})

export const putIpamAsnsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableASNSchema,
  response: ASNSchema,
})

export const deleteIpamAsnsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamAsnsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableASNSchema,
  response: ASNSchema,
})

export const getIpamFhrpGroupAssignmentsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    interface_type: z.string().exactOptional(),
    interface_id: z.string().exactOptional(),
    priority: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    device: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    virtual_machine: z.string().exactOptional(),
    virtual_machine_id: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    interface_type__n: z.string().exactOptional(),
    interface_id__n: z.string().exactOptional(),
    interface_id__lte: z.string().exactOptional(),
    interface_id__lt: z.string().exactOptional(),
    interface_id__gte: z.string().exactOptional(),
    interface_id__gt: z.string().exactOptional(),
    priority__n: z.string().exactOptional(),
    priority__lte: z.string().exactOptional(),
    priority__lt: z.string().exactOptional(),
    priority__gte: z.string().exactOptional(),
    priority__gt: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(FHRPGroupAssignmentSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: FHRPGroupAssignmentSchema,
})

export const putIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableFHRPGroupAssignmentSchema,
  response: FHRPGroupAssignmentSchema,
})

export const deleteIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamFhrpGroupAssignmentsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableFHRPGroupAssignmentSchema,
  response: FHRPGroupAssignmentSchema,
})

export const getIpamFhrpGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    auth_key: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    auth_type: z.string().exactOptional(),
    related_ip: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group_id__lte: z.string().exactOptional(),
    group_id__lt: z.string().exactOptional(),
    group_id__gte: z.string().exactOptional(),
    group_id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    auth_key__n: z.string().exactOptional(),
    auth_key__ic: z.string().exactOptional(),
    auth_key__nic: z.string().exactOptional(),
    auth_key__iew: z.string().exactOptional(),
    auth_key__niew: z.string().exactOptional(),
    auth_key__isw: z.string().exactOptional(),
    auth_key__nisw: z.string().exactOptional(),
    auth_key__ie: z.string().exactOptional(),
    auth_key__nie: z.string().exactOptional(),
    auth_key__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    protocol__n: z.string().exactOptional(),
    auth_type__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(FHRPGroupSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: FHRPGroupSchema,
})

export const putIpamFhrpGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: FHRPGroupSchema,
  response: FHRPGroupSchema,
})

export const deleteIpamFhrpGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamFhrpGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: FHRPGroupSchema,
  response: FHRPGroupSchema,
})

export const getIpamIpAddressesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    dns_name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    family: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    parent: z.string().exactOptional(),
    address: z.string().exactOptional(),
    mask_length: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vrf_id: z.string().exactOptional(),
    vrf: z.string().exactOptional(),
    present_in_vrf_id: z.string().exactOptional(),
    present_in_vrf: z.string().exactOptional(),
    device: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    virtual_machine: z.string().exactOptional(),
    virtual_machine_id: z.string().exactOptional(),
    interface: z.string().exactOptional(),
    interface_id: z.string().exactOptional(),
    vminterface: z.string().exactOptional(),
    vminterface_id: z.string().exactOptional(),
    fhrpgroup_id: z.string().exactOptional(),
    assigned_to_interface: z.string().exactOptional(),
    status: z.string().exactOptional(),
    role: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    dns_name__n: z.string().exactOptional(),
    dns_name__ic: z.string().exactOptional(),
    dns_name__nic: z.string().exactOptional(),
    dns_name__iew: z.string().exactOptional(),
    dns_name__niew: z.string().exactOptional(),
    dns_name__isw: z.string().exactOptional(),
    dns_name__nisw: z.string().exactOptional(),
    dns_name__ie: z.string().exactOptional(),
    dns_name__nie: z.string().exactOptional(),
    dns_name__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    vrf_id__n: z.string().exactOptional(),
    vrf__n: z.string().exactOptional(),
    interface__n: z.string().exactOptional(),
    interface_id__n: z.string().exactOptional(),
    vminterface__n: z.string().exactOptional(),
    vminterface_id__n: z.string().exactOptional(),
    fhrpgroup_id__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(IPAddressSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: IPAddressSchema,
})

export const putIpamIpAddressesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableIPAddressSchema,
  response: IPAddressSchema,
})

export const deleteIpamIpAddressesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamIpAddressesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableIPAddressSchema,
  response: IPAddressSchema,
})

export const getIpamIpRangesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    description: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    family: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    start_address: z.string().exactOptional(),
    end_address: z.string().exactOptional(),
    contains: z.string().exactOptional(),
    vrf_id: z.string().exactOptional(),
    vrf: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    status: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    vrf_id__n: z.string().exactOptional(),
    vrf__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(IPRangeSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: IPRangeSchema,
})

export const putIpamIpRangesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableIPRangeSchema,
  response: IPRangeSchema,
})

export const deleteIpamIpRangesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamIpRangesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableIPRangeSchema,
  response: IPRangeSchema,
})

export const getIpamIpRangesIdAvailableIpsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(AvailableIPSchema),
})

export const postIpamIpRangesIdAvailableIpsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableAvailableIPSchema,
  response: z.array(IPAddressSchema),
})

export const getIpamL2vpnTerminationsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    assigned_object_type_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    l2vpn_id: z.string().exactOptional(),
    l2vpn: z.string().exactOptional(),
    region: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    virtual_machine: z.string().exactOptional(),
    virtual_machine_id: z.string().exactOptional(),
    interface: z.string().exactOptional(),
    interface_id: z.string().exactOptional(),
    vminterface: z.string().exactOptional(),
    vminterface_id: z.string().exactOptional(),
    vlan: z.string().exactOptional(),
    vlan_vid: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vlan_id: z.string().exactOptional(),
    assigned_object_type: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    assigned_object_type_id__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    l2vpn_id__n: z.string().exactOptional(),
    l2vpn__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    virtual_machine__n: z.string().exactOptional(),
    virtual_machine_id__n: z.string().exactOptional(),
    interface__n: z.string().exactOptional(),
    interface_id__n: z.string().exactOptional(),
    vminterface__n: z.string().exactOptional(),
    vminterface_id__n: z.string().exactOptional(),
    vlan__n: z.string().exactOptional(),
    vlan_vid__n: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vlan_vid__lte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vlan_vid__lt: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vlan_vid__gte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vlan_vid__gt: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vlan_id__n: z.string().exactOptional(),
    assigned_object_type__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(L2VPNTerminationSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: L2VPNTerminationSchema,
})

export const putIpamL2vpnTerminationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableL2VPNTerminationSchema,
  response: L2VPNTerminationSchema,
})

export const deleteIpamL2vpnTerminationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamL2vpnTerminationsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableL2VPNTerminationSchema,
  response: L2VPNTerminationSchema,
})

export const getIpamL2vpnsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    identifier: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    type: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    import_target_id: z.string().exactOptional(),
    import_target: z.string().exactOptional(),
    export_target_id: z.string().exactOptional(),
    export_target: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    identifier__n: z.string().exactOptional(),
    identifier__lte: z.string().exactOptional(),
    identifier__lt: z.string().exactOptional(),
    identifier__gte: z.string().exactOptional(),
    identifier__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    import_target_id__n: z.string().exactOptional(),
    import_target__n: z.string().exactOptional(),
    export_target_id__n: z.string().exactOptional(),
    export_target__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(L2VPNSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: L2VPNSchema,
})

export const putIpamL2vpnsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableL2VPNSchema,
  response: L2VPNSchema,
})

export const deleteIpamL2vpnsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamL2vpnsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableL2VPNSchema,
  response: L2VPNSchema,
})

export const getIpamPrefixesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    is_pool: z.string().exactOptional(),
    mark_utilized: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    family: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    prefix: z.string().exactOptional(),
    within: z.string().exactOptional(),
    within_include: z.string().exactOptional(),
    contains: z.string().exactOptional(),
    depth: z.string().exactOptional(),
    children: z.string().exactOptional(),
    mask_length: z.string().exactOptional(),
    mask_length__gte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    mask_length__lte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vrf_id: z.string().exactOptional(),
    vrf: z.string().exactOptional(),
    present_in_vrf_id: z.string().exactOptional(),
    present_in_vrf: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    vlan_id: z.string().exactOptional(),
    vlan_vid: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    status: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    depth__n: z.string().exactOptional(),
    depth__lte: z.string().exactOptional(),
    depth__lt: z.string().exactOptional(),
    depth__gte: z.string().exactOptional(),
    depth__gt: z.string().exactOptional(),
    children__n: z.string().exactOptional(),
    children__lte: z.string().exactOptional(),
    children__lt: z.string().exactOptional(),
    children__gte: z.string().exactOptional(),
    children__gt: z.string().exactOptional(),
    vrf_id__n: z.string().exactOptional(),
    vrf__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    vlan_id__n: z.string().exactOptional(),
    vlan_vid__n: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vlan_vid__lte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vlan_vid__lt: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vlan_vid__gte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    vlan_vid__gt: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(PrefixSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PrefixSchema,
})

export const putIpamPrefixesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePrefixSchema,
  response: PrefixSchema,
})

export const deleteIpamPrefixesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamPrefixesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritablePrefixSchema,
  response: PrefixSchema,
})

export const getIpamPrefixesIdAvailableIpsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(AvailableIPSchema),
})

export const postIpamPrefixesIdAvailableIpsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableAvailableIPSchema,
  response: z.array(IPAddressSchema),
})

export const getIpamPrefixesIdAvailablePrefixesIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(AvailablePrefixSchema),
})

export const postIpamPrefixesIdAvailablePrefixesIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PrefixLengthSchema,
  response: z.array(PrefixSchema),
})

export const getIpamRirsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    is_private: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(RIRSchema),
  }),
})

export const putIpamRirsIndexHandler = defineHandler({ json: RIRSchema, response: RIRSchema })

export const postIpamRirsIndexHandler = defineHandler({ json: RIRSchema, response: RIRSchema })

export const deleteIpamRirsIndexHandler = defineHandler({})

export const patchIpamRirsIndexHandler = defineHandler({ json: RIRSchema, response: RIRSchema })

export const getIpamRirsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RIRSchema,
})

export const putIpamRirsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RIRSchema,
  response: RIRSchema,
})

export const deleteIpamRirsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamRirsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RIRSchema,
  response: RIRSchema,
})

export const getIpamRolesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(RoleSchema),
  }),
})

export const putIpamRolesIndexHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

export const postIpamRolesIndexHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

export const deleteIpamRolesIndexHandler = defineHandler({})

export const patchIpamRolesIndexHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

export const getIpamRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RoleSchema,
})

export const putIpamRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RoleSchema,
  response: RoleSchema,
})

export const deleteIpamRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RoleSchema,
  response: RoleSchema,
})

export const getIpamRouteTargetsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    importing_vrf_id: z.string().exactOptional(),
    importing_vrf: z.string().exactOptional(),
    exporting_vrf_id: z.string().exactOptional(),
    exporting_vrf: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    importing_vrf_id__n: z.string().exactOptional(),
    importing_vrf__n: z.string().exactOptional(),
    exporting_vrf_id__n: z.string().exactOptional(),
    exporting_vrf__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(RouteTargetSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RouteTargetSchema,
})

export const putIpamRouteTargetsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRouteTargetSchema,
  response: RouteTargetSchema,
})

export const deleteIpamRouteTargetsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamRouteTargetsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRouteTargetSchema,
  response: RouteTargetSchema,
})

export const getIpamServiceTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    port: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    protocol__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ServiceTemplateSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ServiceTemplateSchema,
})

export const putIpamServiceTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableServiceTemplateSchema,
  response: ServiceTemplateSchema,
})

export const deleteIpamServiceTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamServiceTemplatesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableServiceTemplateSchema,
  response: ServiceTemplateSchema,
})

export const getIpamServicesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_machine_id: z.string().exactOptional(),
    virtual_machine: z.string().exactOptional(),
    ipaddress_id: z.string().exactOptional(),
    ipaddress: z.string().exactOptional(),
    port: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    protocol__n: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_machine_id__n: z.string().exactOptional(),
    virtual_machine__n: z.string().exactOptional(),
    ipaddress_id__n: z.string().exactOptional(),
    ipaddress__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ServiceSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ServiceSchema,
})

export const putIpamServicesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableServiceSchema,
  response: ServiceSchema,
})

export const deleteIpamServicesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamServicesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableServiceSchema,
  response: ServiceSchema,
})

export const getIpamVlanGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    min_vid: z.string().exactOptional(),
    max_vid: z.string().exactOptional(),
    description: z.string().exactOptional(),
    scope_id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    scope_type: z.string().exactOptional(),
    region: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sitegroup: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    site: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    location: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    rack: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    clustergroup: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cluster: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    min_vid__n: z.string().exactOptional(),
    min_vid__lte: z.string().exactOptional(),
    min_vid__lt: z.string().exactOptional(),
    min_vid__gte: z.string().exactOptional(),
    min_vid__gt: z.string().exactOptional(),
    max_vid__n: z.string().exactOptional(),
    max_vid__lte: z.string().exactOptional(),
    max_vid__lt: z.string().exactOptional(),
    max_vid__gte: z.string().exactOptional(),
    max_vid__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    scope_id__n: z.string().exactOptional(),
    scope_id__lte: z.string().exactOptional(),
    scope_id__lt: z.string().exactOptional(),
    scope_id__gte: z.string().exactOptional(),
    scope_id__gt: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    scope_type__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(VLANGroupSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: VLANGroupSchema,
})

export const putIpamVlanGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: VLANGroupSchema,
  response: VLANGroupSchema,
})

export const deleteIpamVlanGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamVlanGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: VLANGroupSchema,
  response: VLANGroupSchema,
})

export const getIpamVlanGroupsIdAvailableVlansIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(AvailableVLANSchema),
})

export const postIpamVlanGroupsIdAvailableVlansIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableCreateAvailableVLANSchema,
  response: z.array(VLANSchema),
})

export const getIpamVlansIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    vid: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    status: z.string().exactOptional(),
    available_on_device: z.string().exactOptional(),
    available_on_virtualmachine: z.string().exactOptional(),
    l2vpn_id: z.string().exactOptional(),
    l2vpn: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    vid__n: z.string().exactOptional(),
    vid__lte: z.string().exactOptional(),
    vid__lt: z.string().exactOptional(),
    vid__gte: z.string().exactOptional(),
    vid__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    l2vpn_id__n: z.string().exactOptional(),
    l2vpn__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(VLANSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: VLANSchema,
})

export const putIpamVlansIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVLANSchema,
  response: VLANSchema,
})

export const deleteIpamVlansIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamVlansIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVLANSchema,
  response: VLANSchema,
})

export const getIpamVrfsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    rd: z.string().exactOptional(),
    enforce_unique: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    import_target_id: z.string().exactOptional(),
    import_target: z.string().exactOptional(),
    export_target_id: z.string().exactOptional(),
    export_target: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    rd__n: z.string().exactOptional(),
    rd__ic: z.string().exactOptional(),
    rd__nic: z.string().exactOptional(),
    rd__iew: z.string().exactOptional(),
    rd__niew: z.string().exactOptional(),
    rd__isw: z.string().exactOptional(),
    rd__nisw: z.string().exactOptional(),
    rd__ie: z.string().exactOptional(),
    rd__nie: z.string().exactOptional(),
    rd__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    import_target_id__n: z.string().exactOptional(),
    import_target__n: z.string().exactOptional(),
    export_target_id__n: z.string().exactOptional(),
    export_target__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(VRFSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: VRFSchema,
})

export const putIpamVrfsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVRFSchema,
  response: VRFSchema,
})

export const deleteIpamVrfsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchIpamVrfsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVRFSchema,
  response: VRFSchema,
})

export const getStatusIndexHandler = defineHandler({})

export const getTenancyContactAssignmentsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    content_type_id: z.string().exactOptional(),
    object_id: z.string().exactOptional(),
    priority: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    content_type: z.string().exactOptional(),
    contact_id: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    content_type_id__n: z.string().exactOptional(),
    object_id__n: z.string().exactOptional(),
    object_id__lte: z.string().exactOptional(),
    object_id__lt: z.string().exactOptional(),
    object_id__gte: z.string().exactOptional(),
    object_id__gt: z.string().exactOptional(),
    priority__n: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    content_type__n: z.string().exactOptional(),
    contact_id__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ContactAssignmentSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ContactAssignmentSchema,
})

export const putTenancyContactAssignmentsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableContactAssignmentSchema,
  response: ContactAssignmentSchema,
})

export const deleteTenancyContactAssignmentsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchTenancyContactAssignmentsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableContactAssignmentSchema,
  response: ContactAssignmentSchema,
})

export const getTenancyContactGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    parent__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ContactGroupSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ContactGroupSchema,
})

export const putTenancyContactGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableContactGroupSchema,
  response: ContactGroupSchema,
})

export const deleteTenancyContactGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchTenancyContactGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableContactGroupSchema,
  response: ContactGroupSchema,
})

export const getTenancyContactRolesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ContactRoleSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ContactRoleSchema,
})

export const putTenancyContactRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ContactRoleSchema,
  response: ContactRoleSchema,
})

export const deleteTenancyContactRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchTenancyContactRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ContactRoleSchema,
  response: ContactRoleSchema,
})

export const getTenancyContactsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    title: z.string().exactOptional(),
    phone: z.string().exactOptional(),
    email: z.string().exactOptional(),
    address: z.string().exactOptional(),
    link: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    title__n: z.string().exactOptional(),
    title__ic: z.string().exactOptional(),
    title__nic: z.string().exactOptional(),
    title__iew: z.string().exactOptional(),
    title__niew: z.string().exactOptional(),
    title__isw: z.string().exactOptional(),
    title__nisw: z.string().exactOptional(),
    title__ie: z.string().exactOptional(),
    title__nie: z.string().exactOptional(),
    title__empty: z.string().exactOptional(),
    phone__n: z.string().exactOptional(),
    phone__ic: z.string().exactOptional(),
    phone__nic: z.string().exactOptional(),
    phone__iew: z.string().exactOptional(),
    phone__niew: z.string().exactOptional(),
    phone__isw: z.string().exactOptional(),
    phone__nisw: z.string().exactOptional(),
    phone__ie: z.string().exactOptional(),
    phone__nie: z.string().exactOptional(),
    phone__empty: z.string().exactOptional(),
    email__n: z.string().exactOptional(),
    email__ic: z.string().exactOptional(),
    email__nic: z.string().exactOptional(),
    email__iew: z.string().exactOptional(),
    email__niew: z.string().exactOptional(),
    email__isw: z.string().exactOptional(),
    email__nisw: z.string().exactOptional(),
    email__ie: z.string().exactOptional(),
    email__nie: z.string().exactOptional(),
    email__empty: z.string().exactOptional(),
    address__n: z.string().exactOptional(),
    address__ic: z.string().exactOptional(),
    address__nic: z.string().exactOptional(),
    address__iew: z.string().exactOptional(),
    address__niew: z.string().exactOptional(),
    address__isw: z.string().exactOptional(),
    address__nisw: z.string().exactOptional(),
    address__ie: z.string().exactOptional(),
    address__nie: z.string().exactOptional(),
    address__empty: z.string().exactOptional(),
    link__n: z.string().exactOptional(),
    link__ic: z.string().exactOptional(),
    link__nic: z.string().exactOptional(),
    link__iew: z.string().exactOptional(),
    link__niew: z.string().exactOptional(),
    link__isw: z.string().exactOptional(),
    link__nisw: z.string().exactOptional(),
    link__ie: z.string().exactOptional(),
    link__nie: z.string().exactOptional(),
    link__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ContactSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ContactSchema,
})

export const putTenancyContactsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableContactSchema,
  response: ContactSchema,
})

export const deleteTenancyContactsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchTenancyContactsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableContactSchema,
  response: ContactSchema,
})

export const getTenancyTenantGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    parent__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(TenantGroupSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TenantGroupSchema,
})

export const putTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableTenantGroupSchema,
  response: TenantGroupSchema,
})

export const deleteTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableTenantGroupSchema,
  response: TenantGroupSchema,
})

export const getTenancyTenantsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(TenantSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TenantSchema,
})

export const putTenancyTenantsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableTenantSchema,
  response: TenantSchema,
})

export const deleteTenancyTenantsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchTenancyTenantsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableTenantSchema,
  response: TenantSchema,
})

export const getUsersConfigIndexHandler = defineHandler({})

export const getUsersGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    q: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(GroupSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: GroupSchema,
})

export const putUsersGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: GroupSchema,
  response: GroupSchema,
})

export const deleteUsersGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchUsersGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: GroupSchema,
  response: GroupSchema,
})

export const getUsersPermissionsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    enabled: z.string().exactOptional(),
    object_types: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    user: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    object_types__n: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    user_id__n: z.string().exactOptional(),
    user__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ObjectPermissionSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ObjectPermissionSchema,
})

export const putUsersPermissionsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableObjectPermissionSchema,
  response: ObjectPermissionSchema,
})

export const deleteUsersPermissionsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchUsersPermissionsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableObjectPermissionSchema,
  response: ObjectPermissionSchema,
})

export const getUsersTokensIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    key: z.string().exactOptional(),
    write_enabled: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    user: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    expires: z.string().exactOptional(),
    expires__gte: z.string().exactOptional(),
    expires__lte: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    key__n: z.string().exactOptional(),
    key__ic: z.string().exactOptional(),
    key__nic: z.string().exactOptional(),
    key__iew: z.string().exactOptional(),
    key__niew: z.string().exactOptional(),
    key__isw: z.string().exactOptional(),
    key__nisw: z.string().exactOptional(),
    key__ie: z.string().exactOptional(),
    key__nie: z.string().exactOptional(),
    key__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    user_id__n: z.string().exactOptional(),
    user__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(TokenSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TokenSchema,
})

export const putUsersTokensIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableTokenSchema,
  response: TokenSchema,
})

export const deleteUsersTokensIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchUsersTokensIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableTokenSchema,
  response: TokenSchema,
})

export const getUsersUsersIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    username: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    last_name: z.string().exactOptional(),
    email: z.string().exactOptional(),
    is_staff: z.string().exactOptional(),
    is_active: z.string().exactOptional(),
    q: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    username__n: z.string().exactOptional(),
    username__ic: z.string().exactOptional(),
    username__nic: z.string().exactOptional(),
    username__iew: z.string().exactOptional(),
    username__niew: z.string().exactOptional(),
    username__isw: z.string().exactOptional(),
    username__nisw: z.string().exactOptional(),
    username__ie: z.string().exactOptional(),
    username__nie: z.string().exactOptional(),
    username__empty: z.string().exactOptional(),
    first_name__n: z.string().exactOptional(),
    first_name__ic: z.string().exactOptional(),
    first_name__nic: z.string().exactOptional(),
    first_name__iew: z.string().exactOptional(),
    first_name__niew: z.string().exactOptional(),
    first_name__isw: z.string().exactOptional(),
    first_name__nisw: z.string().exactOptional(),
    first_name__ie: z.string().exactOptional(),
    first_name__nie: z.string().exactOptional(),
    first_name__empty: z.string().exactOptional(),
    last_name__n: z.string().exactOptional(),
    last_name__ic: z.string().exactOptional(),
    last_name__nic: z.string().exactOptional(),
    last_name__iew: z.string().exactOptional(),
    last_name__niew: z.string().exactOptional(),
    last_name__isw: z.string().exactOptional(),
    last_name__nisw: z.string().exactOptional(),
    last_name__ie: z.string().exactOptional(),
    last_name__nie: z.string().exactOptional(),
    last_name__empty: z.string().exactOptional(),
    email__n: z.string().exactOptional(),
    email__ic: z.string().exactOptional(),
    email__nic: z.string().exactOptional(),
    email__iew: z.string().exactOptional(),
    email__niew: z.string().exactOptional(),
    email__isw: z.string().exactOptional(),
    email__nisw: z.string().exactOptional(),
    email__ie: z.string().exactOptional(),
    email__nie: z.string().exactOptional(),
    email__empty: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(UserSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: UserSchema,
})

export const putUsersUsersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableUserSchema,
  response: UserSchema,
})

export const deleteUsersUsersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchUsersUsersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableUserSchema,
  response: UserSchema,
})

export const getVirtualizationClusterGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ClusterGroupSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ClusterGroupSchema,
})

export const putVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ClusterGroupSchema,
  response: ClusterGroupSchema,
})

export const deleteVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ClusterGroupSchema,
  response: ClusterGroupSchema,
})

export const getVirtualizationClusterTypesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ClusterTypeSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ClusterTypeSchema,
})

export const putVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ClusterTypeSchema,
  response: ClusterTypeSchema,
})

export const deleteVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ClusterTypeSchema,
  response: ClusterTypeSchema,
})

export const getVirtualizationClustersIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    type_id: z.string().exactOptional(),
    type: z.string().exactOptional(),
    status: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    type_id__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(ClusterSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ClusterSchema,
})

export const putVirtualizationClustersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableClusterSchema,
  response: ClusterSchema,
})

export const deleteVirtualizationClustersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchVirtualizationClustersIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableClusterSchema,
  response: ClusterSchema,
})

export const getVirtualizationInterfacesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    enabled: z.string().exactOptional(),
    mtu: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cluster_id: z.string().exactOptional(),
    cluster: z.string().exactOptional(),
    virtual_machine_id: z.string().exactOptional(),
    virtual_machine: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    bridge_id: z.string().exactOptional(),
    mac_address: z.string().exactOptional(),
    vrf_id: z.string().exactOptional(),
    vrf: z.string().exactOptional(),
    l2vpn_id: z.string().exactOptional(),
    l2vpn: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    mtu__n: z.string().exactOptional(),
    mtu__lte: z.string().exactOptional(),
    mtu__lt: z.string().exactOptional(),
    mtu__gte: z.string().exactOptional(),
    mtu__gt: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    cluster_id__n: z.string().exactOptional(),
    cluster__n: z.string().exactOptional(),
    virtual_machine_id__n: z.string().exactOptional(),
    virtual_machine__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    bridge_id__n: z.string().exactOptional(),
    mac_address__n: z.string().exactOptional(),
    mac_address__ic: z.string().exactOptional(),
    mac_address__nic: z.string().exactOptional(),
    mac_address__iew: z.string().exactOptional(),
    mac_address__niew: z.string().exactOptional(),
    mac_address__isw: z.string().exactOptional(),
    mac_address__nisw: z.string().exactOptional(),
    mac_address__ie: z.string().exactOptional(),
    mac_address__nie: z.string().exactOptional(),
    vrf_id__n: z.string().exactOptional(),
    vrf__n: z.string().exactOptional(),
    l2vpn_id__n: z.string().exactOptional(),
    l2vpn__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(VMInterfaceSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: VMInterfaceSchema,
})

export const putVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVMInterfaceSchema,
  response: VMInterfaceSchema,
})

export const deleteVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVMInterfaceSchema,
  response: VMInterfaceSchema,
})

export const getVirtualizationVirtualMachinesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    cluster: z.string().exactOptional(),
    vcpus: z.string().exactOptional(),
    memory: z.string().exactOptional(),
    disk: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    contact_role: z.string().exactOptional(),
    contact_group: z.string().exactOptional(),
    local_context_data: z.string().exactOptional(),
    status: z.string().exactOptional(),
    cluster_group_id: z.string().exactOptional(),
    cluster_group: z.string().exactOptional(),
    cluster_type_id: z.string().exactOptional(),
    cluster_type: z.string().exactOptional(),
    cluster_id: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_group_id: z.string().exactOptional(),
    site_group: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    name: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    platform_id: z.string().exactOptional(),
    platform: z.string().exactOptional(),
    mac_address: z.string().exactOptional(),
    has_primary_ip: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    cluster__n: z.string().exactOptional(),
    vcpus__n: z.string().exactOptional(),
    vcpus__lte: z.string().exactOptional(),
    vcpus__lt: z.string().exactOptional(),
    vcpus__gte: z.string().exactOptional(),
    vcpus__gt: z.string().exactOptional(),
    memory__n: z.string().exactOptional(),
    memory__lte: z.string().exactOptional(),
    memory__lt: z.string().exactOptional(),
    memory__gte: z.string().exactOptional(),
    memory__gt: z.string().exactOptional(),
    disk__n: z.string().exactOptional(),
    disk__lte: z.string().exactOptional(),
    disk__lt: z.string().exactOptional(),
    disk__gte: z.string().exactOptional(),
    disk__gt: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    contact__n: z.string().exactOptional(),
    contact_role__n: z.string().exactOptional(),
    contact_group__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    cluster_group_id__n: z.string().exactOptional(),
    cluster_group__n: z.string().exactOptional(),
    cluster_type_id__n: z.string().exactOptional(),
    cluster_type__n: z.string().exactOptional(),
    cluster_id__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_group_id__n: z.string().exactOptional(),
    site_group__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    platform_id__n: z.string().exactOptional(),
    platform__n: z.string().exactOptional(),
    mac_address__n: z.string().exactOptional(),
    mac_address__ic: z.string().exactOptional(),
    mac_address__nic: z.string().exactOptional(),
    mac_address__iew: z.string().exactOptional(),
    mac_address__niew: z.string().exactOptional(),
    mac_address__isw: z.string().exactOptional(),
    mac_address__nisw: z.string().exactOptional(),
    mac_address__ie: z.string().exactOptional(),
    mac_address__nie: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(VirtualMachineWithConfigContextSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: VirtualMachineWithConfigContextSchema,
})

export const putVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVirtualMachineWithConfigContextSchema,
  response: VirtualMachineWithConfigContextSchema,
})

export const deleteVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVirtualMachineWithConfigContextSchema,
  response: VirtualMachineWithConfigContextSchema,
})

export const getWirelessWirelessLanGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    name__empty: z.string().exactOptional(),
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    slug__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    parent__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(WirelessLANGroupSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WirelessLANGroupSchema,
})

export const putWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableWirelessLANGroupSchema,
  response: WirelessLANGroupSchema,
})

export const deleteWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchWirelessWirelessLanGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableWirelessLANGroupSchema,
  response: WirelessLANGroupSchema,
})

export const getWirelessWirelessLansIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    ssid: z.string().exactOptional(),
    auth_psk: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    status: z.string().exactOptional(),
    vlan_id: z.string().exactOptional(),
    auth_type: z.string().exactOptional(),
    auth_cipher: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    ssid__n: z.string().exactOptional(),
    ssid__ic: z.string().exactOptional(),
    ssid__nic: z.string().exactOptional(),
    ssid__iew: z.string().exactOptional(),
    ssid__niew: z.string().exactOptional(),
    ssid__isw: z.string().exactOptional(),
    ssid__nisw: z.string().exactOptional(),
    ssid__ie: z.string().exactOptional(),
    ssid__nie: z.string().exactOptional(),
    ssid__empty: z.string().exactOptional(),
    auth_psk__n: z.string().exactOptional(),
    auth_psk__ic: z.string().exactOptional(),
    auth_psk__nic: z.string().exactOptional(),
    auth_psk__iew: z.string().exactOptional(),
    auth_psk__niew: z.string().exactOptional(),
    auth_psk__isw: z.string().exactOptional(),
    auth_psk__nisw: z.string().exactOptional(),
    auth_psk__ie: z.string().exactOptional(),
    auth_psk__nie: z.string().exactOptional(),
    auth_psk__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    vlan_id__n: z.string().exactOptional(),
    auth_type__n: z.string().exactOptional(),
    auth_cipher__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(WirelessLANSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WirelessLANSchema,
})

export const putWirelessWirelessLansIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableWirelessLANSchema,
  response: WirelessLANSchema,
})

export const deleteWirelessWirelessLansIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchWirelessWirelessLansIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableWirelessLANSchema,
  response: WirelessLANSchema,
})

export const getWirelessWirelessLinksIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    ssid: z.string().exactOptional(),
    auth_psk: z.string().exactOptional(),
    description: z.string().exactOptional(),
    created: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    q: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    interface_a_id: z.string().exactOptional(),
    interface_b_id: z.string().exactOptional(),
    status: z.string().exactOptional(),
    auth_type: z.string().exactOptional(),
    auth_cipher: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    ssid__n: z.string().exactOptional(),
    ssid__ic: z.string().exactOptional(),
    ssid__nic: z.string().exactOptional(),
    ssid__iew: z.string().exactOptional(),
    ssid__niew: z.string().exactOptional(),
    ssid__isw: z.string().exactOptional(),
    ssid__nisw: z.string().exactOptional(),
    ssid__ie: z.string().exactOptional(),
    ssid__nie: z.string().exactOptional(),
    ssid__empty: z.string().exactOptional(),
    auth_psk__n: z.string().exactOptional(),
    auth_psk__ic: z.string().exactOptional(),
    auth_psk__nic: z.string().exactOptional(),
    auth_psk__iew: z.string().exactOptional(),
    auth_psk__niew: z.string().exactOptional(),
    auth_psk__isw: z.string().exactOptional(),
    auth_psk__nisw: z.string().exactOptional(),
    auth_psk__ie: z.string().exactOptional(),
    auth_psk__nie: z.string().exactOptional(),
    auth_psk__empty: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    description__empty: z.string().exactOptional(),
    created__n: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    created__lt: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__gt: z.string().exactOptional(),
    last_updated__n: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    last_updated__lt: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__gt: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    interface_a_id__n: z.string().exactOptional(),
    interface_a_id__lte: z.string().exactOptional(),
    interface_a_id__lt: z.string().exactOptional(),
    interface_a_id__gte: z.string().exactOptional(),
    interface_a_id__gt: z.string().exactOptional(),
    interface_b_id__n: z.string().exactOptional(),
    interface_b_id__lte: z.string().exactOptional(),
    interface_b_id__lt: z.string().exactOptional(),
    interface_b_id__gte: z.string().exactOptional(),
    interface_b_id__gt: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    auth_type__n: z.string().exactOptional(),
    auth_cipher__n: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().nullable().exactOptional(),
    previous: z.url().nullable().exactOptional(),
    results: z.array(WirelessLinkSchema),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WirelessLinkSchema,
})

export const putWirelessWirelessLinksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableWirelessLinkSchema,
  response: WirelessLinkSchema,
})

export const deleteWirelessWirelessLinksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchWirelessWirelessLinksIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableWirelessLinkSchema,
  response: WirelessLinkSchema,
})
