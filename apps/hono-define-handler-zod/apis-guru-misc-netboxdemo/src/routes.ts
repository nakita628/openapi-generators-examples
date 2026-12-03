import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NestedRIRSchema = z.object({
  aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedRIR = z.infer<typeof NestedRIRSchema>

export const AggregateSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  date_added: z.iso.date().nullable().exactOptional(),
  description: z.string().max(200).exactOptional(),
  family: z
    .object({ label: z.enum(['IPv4', 'IPv6']), value: z.union([z.literal(4), z.literal(6)]) })
    .meta({ readOnly: true })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  prefix: z.string(),
  rir: NestedRIRSchema,
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type Aggregate = z.infer<typeof AggregateSchema>

export const NestedVRFSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rd: z
    .string()
    .max(21)
    .nullable()
    .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
    .exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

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

export const CableSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(100).exactOptional(),
  length: z.int().min(0).max(32767).nullable().exactOptional(),
  length_unit: z
    .object({
      label: z.enum(['Meters', 'Centimeters', 'Feet', 'Inches']),
      value: z.enum(['m', 'cm', 'ft', 'in']),
    })
    .exactOptional(),
  status: z
    .object({
      label: z.enum(['Connected', 'Planned', 'Decommissioning']),
      value: z.enum(['connected', 'planned', 'decommissioning']),
    })
    .exactOptional(),
  termination_a: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
  termination_a_id: z.int().min(0).max(2147483647),
  termination_a_type: z.string(),
  termination_b: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
  termination_b_id: z.int().min(0).max(2147483647),
  termination_b_type: z.string(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type Cable = z.infer<typeof CableSchema>

export const NestedProviderSchema = z.object({
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedProvider = z.infer<typeof NestedProviderSchema>

export const NestedTenantSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(30),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedTenant = z.infer<typeof NestedTenantSchema>

export const NestedDeviceSchema = z.object({
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().max(64).nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedDevice = z.infer<typeof NestedDeviceSchema>

export const NestedInterfaceSchema = z.object({
  cable: z.int().nullable().exactOptional(),
  connection_status: z
    .object({
      label: z.enum(['Not Connected', 'Connected']),
      value: z.union([z.literal(false), z.literal(true)]).nullable(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  device: NestedDeviceSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedInterface = z.infer<typeof NestedInterfaceSchema>

export const NestedSiteSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedSite = z.infer<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = z.object({
  connected_endpoint: NestedInterfaceSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  port_speed: z.int().min(0).max(2147483647),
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
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedCircuitType = z.infer<typeof NestedCircuitTypeSchema>

export const CircuitSchema = z.object({
  cid: z.string().min(1).max(50),
  comments: z.string().exactOptional(),
  commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  install_date: z.iso.date().nullable().exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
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
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  termination_a: CircuitCircuitTerminationSchema.exactOptional(),
  termination_z: CircuitCircuitTerminationSchema.exactOptional(),
  type: NestedCircuitTypeSchema,
})

export type Circuit = z.infer<typeof CircuitSchema>

export const NestedCableSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(100).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedCable = z.infer<typeof NestedCableSchema>

export const NestedCircuitSchema = z.object({
  cid: z.string().min(1).max(50),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedCircuit = z.infer<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  circuit: NestedCircuitSchema,
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z
    .object({
      label: z.enum(['Not Connected', 'Connected']),
      value: z.union([z.literal(false), z.literal(true)]).nullable(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  port_speed: z.int().min(0).max(2147483647),
  pp_info: z.string().max(100).exactOptional(),
  site: NestedSiteSchema,
  term_side: z.enum(['A', 'Z']),
  upstream_speed: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Upstream speed, if different from port speed' })
    .exactOptional(),
  xconnect_id: z.string().max(50).exactOptional(),
})

export type CircuitTermination = z.infer<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = z.object({
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
})

export type CircuitType = z.infer<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = z.object({
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedClusterGroup = z.infer<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = z.object({
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedClusterType = z.infer<typeof NestedClusterTypeSchema>

export const ClusterSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  group: NestedClusterGroupSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  site: NestedSiteSchema.exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  type: NestedClusterTypeSchema,
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Cluster = z.infer<typeof ClusterSchema>

export const ClusterGroupSchema = z.object({
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
})

export type ClusterGroup = z.infer<typeof ClusterGroupSchema>

export const ClusterTypeSchema = z.object({
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
})

export type ClusterType = z.infer<typeof ClusterTypeSchema>

export const NestedClusterSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type NestedCluster = z.infer<typeof NestedClusterSchema>

export const NestedPlatformSchema = z.object({
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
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

export type NestedPlatform = z.infer<typeof NestedPlatformSchema>

export const NestedRegionSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedRegion = z.infer<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = z.object({
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type NestedDeviceRole = z.infer<typeof NestedDeviceRoleSchema>

export const NestedTenantGroupSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedTenantGroup = z.infer<typeof NestedTenantGroupSchema>

export const ConfigContextSchema = z.object({
  cluster_groups: z
    .array(NestedClusterGroupSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  clusters: z
    .array(NestedClusterSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  data: z.string(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_active: z.boolean().exactOptional(),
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
  sites: z
    .array(NestedSiteSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z
    .array(z.string().regex(/^[-a-zA-Z0-9_]+$/))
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
  weight: z.int().min(0).max(32767).exactOptional(),
})

export type ConfigContext = z.infer<typeof ConfigContextSchema>

export const ConsolePortSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z
    .object({
      label: z.enum(['Not Connected', 'Connected']),
      value: z.union([z.literal(false), z.literal(true)]).nullable(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
})

export type ConsolePort = z.infer<typeof ConsolePortSchema>

export const NestedManufacturerSchema = z.object({
  devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedManufacturer = z.infer<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = z.object({
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  manufacturer: NestedManufacturerSchema.exactOptional(),
  model: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedDeviceType = z.infer<typeof NestedDeviceTypeSchema>

export const ConsolePortTemplateSchema = z.object({
  device_type: NestedDeviceTypeSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
})

export type ConsolePortTemplate = z.infer<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z
    .object({
      label: z.enum(['Not Connected', 'Connected']),
      value: z.union([z.literal(false), z.literal(true)]).nullable(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
})

export type ConsoleServerPort = z.infer<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = z.object({
  device_type: NestedDeviceTypeSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
})

export type ConsoleServerPortTemplate = z.infer<typeof ConsoleServerPortTemplateSchema>

export const NestedIPAddressSchema = z.object({
  address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
  family: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedIPAddress = z.infer<typeof NestedIPAddressSchema>

export const NestedRackSchema = z.object({
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedRack = z.infer<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  master: NestedDeviceSchema,
  member_count: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedVirtualChassis = z.infer<typeof NestedVirtualChassisSchema>

export const DeviceSchema = z.object({
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this device' })
    .exactOptional(),
  cluster: NestedClusterSchema.exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  face: z
    .object({ label: z.enum(['Front', 'Rear']), value: z.enum(['front', 'rear']) })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  local_context_data: z.string().nullable().exactOptional(),
  name: z.string().max(64).nullable().exactOptional(),
  parent_device: NestedDeviceSchema.exactOptional(),
  platform: NestedPlatformSchema.exactOptional(),
  position: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'The lowest-numbered unit occupied by the device' })
    .exactOptional(),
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
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  vc_position: z.int().min(0).max(255).nullable().exactOptional(),
  vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
  virtual_chassis: NestedVirtualChassisSchema.exactOptional(),
})

export type Device = z.infer<typeof DeviceSchema>

export const DeviceBaySchema = z.object({
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  installed_device: NestedDeviceSchema.exactOptional(),
  name: z.string().min(1).max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type DeviceBay = z.infer<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = z.object({
  device_type: NestedDeviceTypeSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
})

export type DeviceBayTemplate = z.infer<typeof DeviceBayTemplateSchema>

export const NestedVLANSchema = z.object({
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vid: z.int().min(1).max(4094),
})

export type NestedVLAN = z.infer<typeof NestedVLANSchema>

export const DeviceInterfaceSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z
    .object({
      label: z.enum(['Not Connected', 'Connected']),
      value: z.union([z.literal(false), z.literal(true)]).nullable(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  enabled: z.boolean().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  lag: NestedInterfaceSchema.exactOptional(),
  mac_address: z.string().nullable().exactOptional(),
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
  mtu: z.int().min(1).max(65536).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  tagged_vlans: z
    .array(NestedVLANSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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
  untagged_vlan: NestedVLANSchema.exactOptional(),
})

export type DeviceInterface = z.infer<typeof DeviceInterfaceSchema>

export const DeviceNAPALMSchema = z.object({ method: z.record(z.string(), z.string()) })

export type DeviceNAPALM = z.infer<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .min(1)
    .max(6)
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  vm_role: z
    .boolean()
    .meta({ description: 'Virtual machines may be assigned to this role' })
    .exactOptional(),
})

export type DeviceRole = z.infer<typeof DeviceRoleSchema>

export const DeviceTypeSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  front_image: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_full_depth: z
    .boolean()
    .meta({ description: 'Device consumes both front and rear rack faces' })
    .exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  manufacturer: NestedManufacturerSchema,
  model: z.string().min(1).max(50),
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
    .max(50),
  subdevice_role: z
    .object({ label: z.enum(['Parent', 'Child']), value: z.enum(['parent', 'child']) })
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  u_height: z.int().min(0).max(32767).exactOptional(),
})

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = z.object({
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this device' })
    .exactOptional(),
  cluster: NestedClusterSchema.exactOptional(),
  comments: z.string().exactOptional(),
  config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  face: z
    .object({ label: z.enum(['Front', 'Rear']), value: z.enum(['front', 'rear']) })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  local_context_data: z.string().nullable().exactOptional(),
  name: z.string().max(64).nullable().exactOptional(),
  parent_device: NestedDeviceSchema.exactOptional(),
  platform: NestedPlatformSchema.exactOptional(),
  position: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'The lowest-numbered unit occupied by the device' })
    .exactOptional(),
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
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  vc_position: z.int().min(0).max(255).nullable().exactOptional(),
  vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
  virtual_chassis: NestedVirtualChassisSchema.exactOptional(),
})

export type DeviceWithConfigContext = z.infer<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = z.object({
  content_type: z.string(),
  description: z.string().max(200).exactOptional(),
  file_extension: z
    .string()
    .max(15)
    .meta({ description: 'Extension to append to the rendered filename' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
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
        'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    }),
  template_language: z
    .object({ label: z.enum(['Django', 'Jinja2']), value: z.enum(['django', 'jinja2']) })
    .default({ label: 'Jinja2', value: 'jinja2' })
    .exactOptional(),
})

export type ExportTemplate = z.infer<typeof ExportTemplateSchema>

export const FrontPortRearPortSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type FrontPortRearPort = z.infer<typeof FrontPortRearPortSchema>

export const FrontPortSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  rear_port: FrontPortRearPortSchema,
  rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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

export type FrontPort = z.infer<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedRearPortTemplate = z.infer<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = z.object({
  device_type: NestedDeviceTypeSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  rear_port: NestedRearPortTemplateSchema,
  rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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

export type FrontPortTemplate = z.infer<typeof FrontPortTemplateSchema>

export const GraphSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  link: z.url().max(200).exactOptional(),
  name: z.string().min(1).max(100),
  source: z.string().min(1).max(500),
  template_language: z.enum(['django', 'jinja2']).exactOptional(),
  type: z.string(),
  weight: z.int().min(0).max(32767).exactOptional(),
})

export type Graph = z.infer<typeof GraphSchema>

export const NestedVirtualMachineSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedVirtualMachine = z.infer<typeof NestedVirtualMachineSchema>

export const IPAddressInterfaceSchema = z.object({
  device: NestedDeviceSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  url: z.string().meta({ readOnly: true }).exactOptional(),
  virtual_machine: NestedVirtualMachineSchema.exactOptional(),
})

export type IPAddressInterface = z.infer<typeof IPAddressInterfaceSchema>

export const IPAddressSchema = z.object({
  address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  dns_name: z
    .string()
    .regex(/^[0-9A-Za-z._-]+$/)
    .max(255)
    .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
    .exactOptional(),
  family: z
    .object({ label: z.enum(['IPv4', 'IPv6']), value: z.union([z.literal(4), z.literal(6)]) })
    .meta({ readOnly: true })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  interface: IPAddressInterfaceSchema.exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  nat_inside: NestedIPAddressSchema.exactOptional(),
  nat_outside: NestedIPAddressSchema.exactOptional(),
  role: z
    .object({
      label: z.enum(['Loopback', 'Secondary', 'Anycast', 'VIP', 'VRRP', 'HSRP', 'GLBP', 'CARP']),
      value: z.enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
    })
    .exactOptional(),
  status: z
    .object({
      label: z.enum(['Active', 'Reserved', 'Deprecated', 'DHCP']),
      value: z.enum(['active', 'reserved', 'deprecated', 'dhcp']),
    })
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  vrf: NestedVRFSchema.exactOptional(),
})

export type IPAddress = z.infer<typeof IPAddressSchema>

export const ImageAttachmentSchema = z.object({
  content_type: z.string(),
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().meta({ readOnly: true }).exactOptional(),
  image_height: z.int().min(0).max(32767),
  image_width: z.int().min(0).max(32767),
  name: z.string().max(50).exactOptional(),
  object_id: z.int().min(0).max(2147483647),
  parent: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
})

export type ImageAttachment = z.infer<typeof ImageAttachmentSchema>

export const InterfaceConnectionSchema = z.object({
  connection_status: z
    .object({
      label: z.enum(['Not Connected', 'Connected']),
      value: z.union([z.literal(false), z.literal(true)]).nullable(),
    })
    .exactOptional(),
  interface_a: NestedInterfaceSchema.exactOptional(),
  interface_b: NestedInterfaceSchema,
})

export type InterfaceConnection = z.infer<typeof InterfaceConnectionSchema>

export const InterfaceTemplateSchema = z.object({
  device_type: NestedDeviceTypeSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  mgmt_only: z.boolean().exactOptional(),
  name: z.string().min(1).max(64),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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

export type InterfaceTemplate = z.infer<typeof InterfaceTemplateSchema>

export const InventoryItemSchema = z.object({
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this item' })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  discovered: z
    .boolean()
    .meta({ description: 'This item was automatically discovered' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  manufacturer: NestedManufacturerSchema.exactOptional(),
  name: z.string().min(1).max(50),
  parent: z.int().nullable().exactOptional(),
  part_id: z
    .string()
    .max(50)
    .meta({ description: 'Manufacturer-assigned part identifier' })
    .exactOptional(),
  serial: z.string().max(50).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type InventoryItem = z.infer<typeof InventoryItemSchema>

export const ManufacturerSchema = z.object({
  description: z.string().max(200).exactOptional(),
  devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  platform_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
})

export type Manufacturer = z.infer<typeof ManufacturerSchema>

export const NestedPowerPanelSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedPowerPanel = z.infer<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = z.object({
  cable: z.int().nullable().exactOptional(),
  connection_status: z
    .object({
      label: z.enum(['Not Connected', 'Connected']),
      value: z.union([z.literal(false), z.literal(true)]).nullable(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  device: NestedDeviceSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedPowerPort = z.infer<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedPowerPortTemplate = z.infer<typeof NestedPowerPortTemplateSchema>

export const NestedRackGroupSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedRackGroup = z.infer<typeof NestedRackGroupSchema>

export const NestedRackRoleSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedRackRole = z.infer<typeof NestedRackRoleSchema>

export const NestedRoleSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type NestedRole = z.infer<typeof NestedRoleSchema>

export const NestedSecretRoleSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  secret_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type NestedSecretRole = z.infer<typeof NestedSecretRoleSchema>

export const NestedUserSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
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

export const NestedVLANGroupSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type NestedVLANGroup = z.infer<typeof NestedVLANGroupSchema>

export const ObjectChangeSchema = z.object({
  action: z
    .object({
      label: z.enum(['Created', 'Updated', 'Deleted']),
      value: z.enum(['create', 'update', 'delete']),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  changed_object: z
    .record(z.string(), z.string())
    .meta({
      description: '\nSerialize a nested representation of the changed object.\n',
      readOnly: true,
    })
    .exactOptional(),
  changed_object_id: z.int().min(0).max(2147483647),
  changed_object_type: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  object_data: z.string().meta({ readOnly: true }).exactOptional(),
  request_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  time: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  user: NestedUserSchema.exactOptional(),
  user_name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
})

export type ObjectChange = z.infer<typeof ObjectChangeSchema>

export const PlatformSchema = z.object({
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  manufacturer: NestedManufacturerSchema.exactOptional(),
  name: z.string().min(1).max(100),
  napalm_args: z
    .string()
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
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Platform = z.infer<typeof PlatformSchema>

export const PowerFeedSchema = z.object({
  amperage: z.int().min(1).max(32767).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  max_utilization: z
    .int()
    .min(1)
    .max(100)
    .meta({ description: 'Maximum permissible draw (percentage)' })
    .exactOptional(),
  name: z.string().min(1).max(50),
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
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z
    .object({ label: z.enum(['Primary', 'Redundant']), value: z.enum(['primary', 'redundant']) })
    .default({ label: 'Primary', value: 'primary' })
    .exactOptional(),
  voltage: z.int().min(-32768).max(32767).exactOptional(),
})

export type PowerFeed = z.infer<typeof PowerFeedSchema>

export const PowerOutletSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z
    .object({
      label: z.enum(['Not Connected', 'Connected']),
      value: z.union([z.literal(false), z.literal(true)]).nullable(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  feed_leg: z
    .object({ label: z.enum(['A', 'B', 'C']), value: z.enum(['A', 'B', 'C']) })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  power_port: NestedPowerPortSchema.exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
})

export type PowerOutlet = z.infer<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = z.object({
  device_type: NestedDeviceTypeSchema,
  feed_leg: z
    .object({ label: z.enum(['A', 'B', 'C']), value: z.enum(['A', 'B', 'C']) })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  power_port: NestedPowerPortTemplateSchema.exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
})

export type PowerOutletTemplate = z.infer<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
  rack_group: NestedRackGroupSchema.exactOptional(),
  site: NestedSiteSchema,
})

export type PowerPanel = z.infer<typeof PowerPanelSchema>

export const PowerPortSchema = z.object({
  allocated_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Allocated power draw (watts)' })
    .exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z
    .object({
      label: z.enum(['Not Connected', 'Connected']),
      value: z.union([z.literal(false), z.literal(true)]).nullable(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  maximum_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Maximum power draw (watts)' })
    .exactOptional(),
  name: z.string().min(1).max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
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
  device_type: NestedDeviceTypeSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  maximum_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Maximum power draw (watts)' })
    .exactOptional(),
  name: z.string().min(1).max(50),
  type: z
    .object({
      label: z.enum([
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
      value: z.enum([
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
    })
    .exactOptional(),
})

export type PowerPortTemplate = z.infer<typeof PowerPortTemplateSchema>

export const PrefixSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  family: z
    .object({ label: z.enum(['IPv4', 'IPv6']), value: z.union([z.literal(4), z.literal(6)]) })
    .meta({ readOnly: true })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_pool: z
    .boolean()
    .meta({ description: 'All IP addresses within this prefix are considered usable' })
    .exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
  role: NestedRoleSchema.exactOptional(),
  site: NestedSiteSchema.exactOptional(),
  status: z
    .object({
      label: z.enum(['Container', 'Active', 'Reserved', 'Deprecated']),
      value: z.enum(['container', 'active', 'reserved', 'deprecated']),
    })
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  vlan: NestedVLANSchema.exactOptional(),
  vrf: NestedVRFSchema.exactOptional(),
})

export type Prefix = z.infer<typeof PrefixSchema>

export const ProviderSchema = z.object({
  account: z.string().max(30).exactOptional(),
  admin_contact: z.string().exactOptional(),
  asn: z
    .int()
    .min(1)
    .max(4294967295)
    .nullable()
    .meta({ description: '32-bit autonomous system number' })
    .exactOptional(),
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  noc_contact: z.string().exactOptional(),
  portal_url: z.url().max(200).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type Provider = z.infer<typeof ProviderSchema>

export const RIRSchema = z.object({
  aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_private: z
    .boolean()
    .meta({ description: 'IP space managed by this RIR is considered private' })
    .exactOptional(),
  name: z.string().min(1).max(50),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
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
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  desc_units: z.boolean().meta({ description: 'Units are numbered top-to-bottom' }).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  facility_id: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'Locally-assigned identifier' })
    .exactOptional(),
  group: NestedRackGroupSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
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
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  type: z
    .object({
      label: z.enum([
        '2-post frame',
        '4-post frame',
        '4-post cabinet',
        'Wall-mounted frame',
        'Wall-mounted cabinet',
      ]),
      value: z.enum([
        '2-post-frame',
        '4-post-frame',
        '4-post-cabinet',
        'wall-frame',
        'wall-cabinet',
      ]),
    })
    .exactOptional(),
  u_height: z.int().min(1).max(100).meta({ description: 'Height in rack units' }).exactOptional(),
  width: z
    .object({
      label: z.enum(['10 inches', '19 inches', '21 inches', '23 inches']),
      value: z.union([z.literal(10), z.literal(19), z.literal(21), z.literal(23)]),
    })
    .exactOptional(),
})

export type Rack = z.infer<typeof RackSchema>

export const RackGroupSchema = z.object({
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  parent: NestedRackGroupSchema.exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  site: NestedSiteSchema,
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
})

export type RackGroup = z.infer<typeof RackGroupSchema>

export const RackReservationSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  description: z.string().min(1).max(200),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  rack: NestedRackSchema,
  tenant: NestedTenantSchema.exactOptional(),
  units: z.array(z.int().min(0).max(32767)),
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
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
})

export type RackRole = z.infer<typeof RackRoleSchema>

export const RackUnitSchema = z.object({
  device: NestedDeviceSchema.exactOptional(),
  face: z
    .object({ label: z.enum(['Front', 'Rear']), value: z.enum(['front', 'rear']) })
    .meta({ readOnly: true })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
})

export type RackUnit = z.infer<typeof RackUnitSchema>

export const RearPortSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  positions: z.int().min(1).max(64).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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

export type RearPort = z.infer<typeof RearPortSchema>

export const RearPortTemplateSchema = z.object({
  device_type: NestedDeviceTypeSchema,
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  positions: z.int().min(1).max(64).exactOptional(),
  type: z.object({
    label: z.enum([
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
    value: z.enum([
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

export type RearPortTemplate = z.infer<typeof RearPortTemplateSchema>

export const RegionSchema = z.object({
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  parent: NestedRegionSchema.exactOptional(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
})

export type Region = z.infer<typeof RegionSchema>

export const RoleSchema = z.object({
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
  weight: z.int().min(0).max(32767).exactOptional(),
})

export type Role = z.infer<typeof RoleSchema>

export const SecretSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  device: NestedDeviceSchema,
  hash: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().max(100).exactOptional(),
  plaintext: z.string().min(1),
  role: NestedSecretRoleSchema,
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type Secret = z.infer<typeof SecretSchema>

export const SecretRoleSchema = z.object({
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  secret_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
})

export type SecretRole = z.infer<typeof SecretRoleSchema>

export const ServiceSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: NestedDeviceSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ipaddresses: z
    .array(NestedIPAddressSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(30),
  port: z.int().min(1).max(65535),
  protocol: z
    .object({ label: z.enum(['TCP', 'UDP']), value: z.enum(['tcp', 'udp']) })
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  virtual_machine: NestedVirtualMachineSchema.exactOptional(),
})

export type Service = z.infer<typeof ServiceSchema>

export const SiteSchema = z.object({
  asn: z
    .int()
    .min(1)
    .max(4294967295)
    .nullable()
    .meta({ description: '32-bit autonomous system number' })
    .exactOptional(),
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  contact_email: z.email().max(254).exactOptional(),
  contact_name: z.string().max(50).exactOptional(),
  contact_phone: z.string().max(20).exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  facility: z
    .string()
    .max(50)
    .meta({ description: 'Local facility ID or description' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  latitude: z
    .string()
    .nullable()
    .meta({ description: 'GPS coordinate (latitude)' })
    .exactOptional(),
  longitude: z
    .string()
    .nullable()
    .meta({ description: 'GPS coordinate (longitude)' })
    .exactOptional(),
  name: z.string().min(1).max(50),
  physical_address: z.string().max(200).exactOptional(),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  region: NestedRegionSchema.exactOptional(),
  shipping_address: z.string().max(200).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  status: z
    .object({
      label: z.enum(['Active', 'Planned', 'Retired']),
      value: z.enum(['active', 'planned', 'retired']),
    })
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  time_zone: z.string().exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Site = z.infer<typeof SiteSchema>

export const TagSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .min(1)
    .max(6)
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(100),
  tagged_items: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const TenantSchema = z.object({
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  group: NestedTenantGroupSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(30),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
  vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type Tenant = z.infer<typeof TenantSchema>

export const TenantGroupSchema = z.object({
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  parent: NestedTenantGroupSchema.exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type TenantGroup = z.infer<typeof TenantGroupSchema>

export const VLANSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  group: NestedVLANGroupSchema.exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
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
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  vid: z.int().min(1).max(4094),
})

export type VLAN = z.infer<typeof VLANSchema>

export const VLANGroupSchema = z.object({
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  site: NestedSiteSchema.exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type VLANGroup = z.infer<typeof VLANGroupSchema>

export const VRFSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  enforce_unique: z
    .boolean()
    .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rd: z
    .string()
    .max(21)
    .nullable()
    .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
})

export type VRF = z.infer<typeof VRFSchema>

export const VirtualChassisSchema = z.object({
  domain: z.string().max(30).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  master: NestedDeviceSchema,
  member_count: z.int().meta({ readOnly: true }).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type VirtualChassis = z.infer<typeof VirtualChassisSchema>

export const VirtualMachineInterfaceSchema = z.object({
  description: z.string().max(200).exactOptional(),
  enabled: z.boolean().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  mac_address: z.string().nullable().exactOptional(),
  mode: z
    .object({
      label: z.enum(['Access', 'Tagged', 'Tagged (All)']),
      value: z.enum(['access', 'tagged', 'tagged-all']),
    })
    .exactOptional(),
  mtu: z.int().min(1).max(65536).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  tagged_vlans: z
    .array(NestedVLANSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z
    .object({ label: z.literal('Virtual'), value: z.literal('virtual') })
    .default({ label: 'Virtual', value: 'virtual' })
    .exactOptional(),
  untagged_vlan: NestedVLANSchema.exactOptional(),
  virtual_machine: NestedVirtualMachineSchema,
})

export type VirtualMachineInterface = z.infer<typeof VirtualMachineInterfaceSchema>

export const VirtualMachineWithConfigContextSchema = z.object({
  cluster: NestedClusterSchema,
  comments: z.string().exactOptional(),
  config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  local_context_data: z.string().nullable().exactOptional(),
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
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: NestedTenantSchema.exactOptional(),
  vcpus: z.int().min(0).max(32767).nullable().exactOptional(),
})

export type VirtualMachineWithConfigContext = z.infer<typeof VirtualMachineWithConfigContextSchema>

export const WritableAggregateSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  date_added: z.iso.date().nullable().exactOptional(),
  description: z.string().max(200).exactOptional(),
  family: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  prefix: z.string(),
  rir: z.int(),
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type WritableAggregate = z.infer<typeof WritableAggregateSchema>

export const WritableAvailableIPSchema = z.object({
  address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  family: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableAvailableIP = z.infer<typeof WritableAvailableIPSchema>

export const WritableCableSchema = z.object({
  color: z
    .string()
    .regex(/^[0-9a-f]{6}$/)
    .max(6)
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  label: z.string().max(100).exactOptional(),
  length: z.int().min(0).max(32767).nullable().exactOptional(),
  length_unit: z.enum(['m', 'cm', 'ft', 'in']).exactOptional(),
  status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
  termination_a: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
  termination_a_id: z.int().min(0).max(2147483647),
  termination_a_type: z.string(),
  termination_b: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
  termination_b_id: z.int().min(0).max(2147483647),
  termination_b_type: z.string(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type WritableCable = z.infer<typeof WritableCableSchema>

export const WritableCircuitSchema = z.object({
  cid: z.string().min(1).max(50),
  comments: z.string().exactOptional(),
  commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  install_date: z.iso.date().nullable().exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  provider: z.int(),
  status: z
    .enum(['planned', 'provisioning', 'active', 'offline', 'deprovisioning', 'decommissioned'])
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  termination_a: z.string().meta({ readOnly: true }).exactOptional(),
  termination_z: z.string().meta({ readOnly: true }).exactOptional(),
  type: z.int(),
})

export type WritableCircuit = z.infer<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  circuit: z.int(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  port_speed: z.int().min(0).max(2147483647),
  pp_info: z.string().max(100).exactOptional(),
  site: z.int(),
  term_side: z.enum(['A', 'Z']),
  upstream_speed: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Upstream speed, if different from port speed' })
    .exactOptional(),
  xconnect_id: z.string().max(50).exactOptional(),
})

export type WritableCircuitTermination = z.infer<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  group: z.int().nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  site: z.int().nullable().exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  type: z.int(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableCluster = z.infer<typeof WritableClusterSchema>

export const WritableConfigContextSchema = z.object({
  cluster_groups: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  clusters: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  data: z.string(),
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_active: z.boolean().exactOptional(),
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
  sites: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z
    .array(z.string().regex(/^[-a-zA-Z0-9_]+$/))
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
  weight: z.int().min(0).max(32767).exactOptional(),
})

export type WritableConfigContext = z.infer<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'Physical port type' })
    .exactOptional(),
})

export type WritableConsolePort = z.infer<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = z.object({
  device_type: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type WritableConsolePortTemplate = z.infer<typeof WritableConsolePortTemplateSchema>

export const WritableConsoleServerPortSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'Physical port type' })
    .exactOptional(),
})

export type WritableConsoleServerPort = z.infer<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = z.object({
  device_type: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type WritableConsoleServerPortTemplate = z.infer<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableDeviceBaySchema = z.object({
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  installed_device: z.int().nullable().exactOptional(),
  name: z.string().min(1).max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type WritableDeviceBay = z.infer<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = z.object({
  device_type: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
})

export type WritableDeviceBayTemplate = z.infer<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceInterfaceSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  enabled: z.boolean().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  lag: z.int().nullable().exactOptional(),
  mac_address: z.string().nullable().exactOptional(),
  mgmt_only: z
    .boolean()
    .meta({ description: 'This interface is used only for out-of-band management' })
    .exactOptional(),
  mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
  mtu: z.int().min(1).max(65536).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  tagged_vlans: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z.enum([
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
  untagged_vlan: z.int().nullable().exactOptional(),
})

export type WritableDeviceInterface = z.infer<typeof WritableDeviceInterfaceSchema>

export const WritableDeviceTypeSchema = z.object({
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  front_image: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_full_depth: z
    .boolean()
    .meta({ description: 'Device consumes both front and rear rack faces' })
    .exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  manufacturer: z.int(),
  model: z.string().min(1).max(50),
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
    .max(50),
  subdevice_role: z
    .enum(['parent', 'child'])
    .meta({
      description:
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
    })
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  u_height: z.int().min(0).max(32767).exactOptional(),
})

export type WritableDeviceType = z.infer<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = z.object({
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this device' })
    .exactOptional(),
  cluster: z.int().nullable().exactOptional(),
  comments: z.string().exactOptional(),
  config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  device_role: z.int(),
  device_type: z.int(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  face: z.enum(['front', 'rear']).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  local_context_data: z.string().nullable().exactOptional(),
  name: z.string().max(64).nullable().exactOptional(),
  parent_device: NestedDeviceSchema.exactOptional(),
  platform: z.int().nullable().exactOptional(),
  position: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'The lowest-numbered unit occupied by the device' })
    .exactOptional(),
  primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
  primary_ip4: z.int().nullable().exactOptional(),
  primary_ip6: z.int().nullable().exactOptional(),
  rack: z.int().nullable().exactOptional(),
  serial: z.string().max(50).exactOptional(),
  site: z.int(),
  status: z
    .enum(['offline', 'active', 'planned', 'staged', 'failed', 'inventory', 'decommissioning'])
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  vc_position: z.int().min(0).max(255).nullable().exactOptional(),
  vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
  virtual_chassis: z.int().nullable().exactOptional(),
})

export type WritableDeviceWithConfigContext = z.infer<typeof WritableDeviceWithConfigContextSchema>

export const WritableExportTemplateSchema = z.object({
  content_type: z.string(),
  description: z.string().max(200).exactOptional(),
  file_extension: z
    .string()
    .max(15)
    .meta({ description: 'Extension to append to the rendered filename' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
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
        'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    }),
  template_language: z.enum(['django', 'jinja2']).exactOptional(),
})

export type WritableExportTemplate = z.infer<typeof WritableExportTemplateSchema>

export const WritableFrontPortSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  rear_port: z.int(),
  rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z.enum([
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

export type WritableFrontPort = z.infer<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = z.object({
  device_type: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  rear_port: z.int(),
  rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
  type: z.enum([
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

export type WritableFrontPortTemplate = z.infer<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = z.object({
  address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  dns_name: z
    .string()
    .regex(/^[0-9A-Za-z._-]+$/)
    .max(255)
    .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
    .exactOptional(),
  family: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  interface: z.int().nullable().exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  nat_inside: z
    .int()
    .nullable()
    .meta({ description: 'The IP for which this address is the "outside" IP' })
    .exactOptional(),
  nat_outside: z.int(),
  role: z
    .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
    .meta({ description: 'The functional role of this IP' })
    .exactOptional(),
  status: z
    .enum(['active', 'reserved', 'deprecated', 'dhcp'])
    .meta({ description: 'The operational status of this IP' })
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  vrf: z.int().nullable().exactOptional(),
})

export type WritableIPAddress = z.infer<typeof WritableIPAddressSchema>

export const WritableInterfaceTemplateSchema = z.object({
  device_type: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  mgmt_only: z.boolean().exactOptional(),
  name: z.string().min(1).max(64),
  type: z.enum([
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

export type WritableInterfaceTemplate = z.infer<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = z.object({
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this item' })
    .exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  discovered: z
    .boolean()
    .meta({ description: 'This item was automatically discovered' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  manufacturer: z.int().nullable().exactOptional(),
  name: z.string().min(1).max(50),
  parent: z.int().nullable().exactOptional(),
  part_id: z
    .string()
    .max(50)
    .meta({ description: 'Manufacturer-assigned part identifier' })
    .exactOptional(),
  serial: z.string().max(50).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type WritableInventoryItem = z.infer<typeof WritableInventoryItemSchema>

export const WritablePlatformSchema = z.object({
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  manufacturer: z
    .int()
    .nullable()
    .meta({ description: 'Optionally limit this platform to devices of a certain manufacturer' })
    .exactOptional(),
  name: z.string().min(1).max(100),
  napalm_args: z
    .string()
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
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritablePlatform = z.infer<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = z.object({
  amperage: z.int().min(1).max(32767).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  max_utilization: z
    .int()
    .min(1)
    .max(100)
    .meta({ description: 'Maximum permissible draw (percentage)' })
    .exactOptional(),
  name: z.string().min(1).max(50),
  phase: z.enum(['single-phase', 'three-phase']).exactOptional(),
  power_panel: z.int(),
  rack: z.int().nullable().exactOptional(),
  status: z.enum(['offline', 'active', 'planned', 'failed']).exactOptional(),
  supply: z.enum(['ac', 'dc']).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z.enum(['primary', 'redundant']).exactOptional(),
  voltage: z.int().min(-32768).max(32767).exactOptional(),
})

export type WritablePowerFeed = z.infer<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  feed_leg: z
    .enum(['A', 'B', 'C'])
    .meta({ description: 'Phase (for three-phase feeds)' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  power_port: z.int().nullable().exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'Physical port type' })
    .exactOptional(),
})

export type WritablePowerOutlet = z.infer<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = z.object({
  device_type: z.int(),
  feed_leg: z
    .enum(['A', 'B', 'C'])
    .meta({ description: 'Phase (for three-phase feeds)' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  power_port: z.int().nullable().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type WritablePowerOutletTemplate = z.infer<typeof WritablePowerOutletTemplateSchema>

export const WritablePowerPanelSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
  rack_group: z.int().nullable().exactOptional(),
  site: z.int(),
})

export type WritablePowerPanel = z.infer<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = z.object({
  allocated_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Allocated power draw (watts)' })
    .exactOptional(),
  cable: NestedCableSchema.exactOptional(),
  connected_endpoint: z
    .record(z.string(), z.string())
    .meta({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    })
    .exactOptional(),
  connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
  connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  maximum_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Maximum power draw (watts)' })
    .exactOptional(),
  name: z.string().min(1).max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'Physical port type' })
    .exactOptional(),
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
  device_type: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  maximum_draw: z
    .int()
    .min(1)
    .max(32767)
    .nullable()
    .meta({ description: 'Maximum power draw (watts)' })
    .exactOptional(),
  name: z.string().min(1).max(50),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type WritablePowerPortTemplate = z.infer<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  family: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  is_pool: z
    .boolean()
    .meta({ description: 'All IP addresses within this prefix are considered usable' })
    .exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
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
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  vlan: z.int().nullable().exactOptional(),
  vrf: z.int().nullable().exactOptional(),
})

export type WritablePrefix = z.infer<typeof WritablePrefixSchema>

export const WritableRackSchema = z.object({
  asset_tag: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'A unique tag used to identify this rack' })
    .exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  desc_units: z.boolean().meta({ description: 'Units are numbered top-to-bottom' }).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  facility_id: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'Locally-assigned identifier' })
    .exactOptional(),
  group: z.int().nullable().meta({ description: 'Assigned group' }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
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
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  type: z
    .enum(['2-post-frame', '4-post-frame', '4-post-cabinet', 'wall-frame', 'wall-cabinet'])
    .exactOptional(),
  u_height: z.int().min(1).max(100).meta({ description: 'Height in rack units' }).exactOptional(),
  width: z
    .union([z.literal(10), z.literal(19), z.literal(21), z.literal(23)])
    .meta({ description: 'Rail-to-rail width' })
    .exactOptional(),
})

export type WritableRack = z.infer<typeof WritableRackSchema>

export const WritableRackGroupSchema = z.object({
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  parent: z.int().nullable().exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  site: z.int(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
})

export type WritableRackGroup = z.infer<typeof WritableRackGroupSchema>

export const WritableRackReservationSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  description: z.string().min(1).max(200),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  rack: z.int(),
  tenant: z.int().nullable().exactOptional(),
  units: z.array(z.int().min(0).max(32767)),
  user: z.int(),
})

export type WritableRackReservation = z.infer<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = z.object({
  cable: NestedCableSchema.exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  positions: z.int().min(1).max(64).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z.enum([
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

export type WritableRearPort = z.infer<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = z.object({
  device_type: z.int(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  positions: z.int().min(1).max(64).exactOptional(),
  type: z.enum([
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

export type WritableRearPortTemplate = z.infer<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = z.object({
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  parent: z.int().nullable().exactOptional(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
})

export type WritableRegion = z.infer<typeof WritableRegionSchema>

export const WritableSecretSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  device: z.int(),
  hash: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().max(100).exactOptional(),
  plaintext: z.string().min(1),
  role: z.int(),
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type WritableSecret = z.infer<typeof WritableSecretSchema>

export const WritableServiceSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device: z.int().nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ipaddresses: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(30),
  port: z.int().min(1).max(65535),
  protocol: z.enum(['tcp', 'udp']),
  tags: z.array(z.string().min(1)).exactOptional(),
  virtual_machine: z.int().nullable().exactOptional(),
})

export type WritableService = z.infer<typeof WritableServiceSchema>

export const WritableSiteSchema = z.object({
  asn: z
    .int()
    .min(1)
    .max(4294967295)
    .nullable()
    .meta({ description: '32-bit autonomous system number' })
    .exactOptional(),
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  contact_email: z.email().max(254).exactOptional(),
  contact_name: z.string().max(50).exactOptional(),
  contact_phone: z.string().max(20).exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  facility: z
    .string()
    .max(50)
    .meta({ description: 'Local facility ID or description' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  latitude: z
    .string()
    .nullable()
    .meta({ description: 'GPS coordinate (latitude)' })
    .exactOptional(),
  longitude: z
    .string()
    .nullable()
    .meta({ description: 'GPS coordinate (longitude)' })
    .exactOptional(),
  name: z.string().min(1).max(50),
  physical_address: z.string().max(200).exactOptional(),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  region: z.int().nullable().exactOptional(),
  shipping_address: z.string().max(200).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  status: z.enum(['active', 'planned', 'retired']).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  time_zone: z.string().exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableSite = z.infer<typeof WritableSiteSchema>

export const WritableTenantSchema = z.object({
  circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
  cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
  comments: z.string().exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  device_count: z.int().meta({ readOnly: true }).exactOptional(),
  group: z.int().nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(30),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rack_count: z.int().meta({ readOnly: true }).exactOptional(),
  site_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  tags: z.array(z.string().min(1)).exactOptional(),
  virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
  vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableTenant = z.infer<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = z.object({
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  parent: z.int().nullable().exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableTenantGroup = z.infer<typeof WritableTenantGroupSchema>

export const WritableVLANSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  group: z.int().nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(64),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  role: z.int().nullable().exactOptional(),
  site: z.int().nullable().exactOptional(),
  status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  vid: z.int().min(1).max(4094),
})

export type WritableVLAN = z.infer<typeof WritableVLANSchema>

export const WritableVLANGroupSchema = z.object({
  description: z.string().max(200).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  site: z.int().nullable().exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(50),
  vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WritableVLANGroup = z.infer<typeof WritableVLANGroupSchema>

export const WritableVRFSchema = z.object({
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  description: z.string().max(200).exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  enforce_unique: z
    .boolean()
    .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(50),
  prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
  rd: z
    .string()
    .max(21)
    .nullable()
    .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
})

export type WritableVRF = z.infer<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = z.object({
  domain: z.string().max(30).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  master: z.int(),
  member_count: z.int().meta({ readOnly: true }).exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
})

export type WritableVirtualChassis = z.infer<typeof WritableVirtualChassisSchema>

export const WritableVirtualMachineInterfaceSchema = z.object({
  description: z.string().max(200).exactOptional(),
  enabled: z.boolean().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  mac_address: z.string().nullable().exactOptional(),
  mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
  mtu: z.int().min(1).max(65536).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  tagged_vlans: z
    .array(z.int())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  type: z.enum([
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
  untagged_vlan: z.int().nullable().exactOptional(),
  virtual_machine: z.int().nullable().exactOptional(),
})

export type WritableVirtualMachineInterface = z.infer<typeof WritableVirtualMachineInterfaceSchema>

export const WritableVirtualMachineWithConfigContextSchema = z.object({
  cluster: z.int(),
  comments: z.string().exactOptional(),
  config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
  created: z.iso.date().meta({ readOnly: true }).exactOptional(),
  custom_fields: z.object({}).default({}).exactOptional(),
  disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  local_context_data: z.string().nullable().exactOptional(),
  memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
  name: z.string().min(1).max(64),
  platform: z.int().nullable().exactOptional(),
  primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
  primary_ip4: z.int().nullable().exactOptional(),
  primary_ip6: z.int().nullable().exactOptional(),
  role: z.int().nullable().exactOptional(),
  site: z.string().meta({ readOnly: true }).exactOptional(),
  status: z
    .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
    .exactOptional(),
  tags: z.array(z.string().min(1)).exactOptional(),
  tenant: z.int().nullable().exactOptional(),
  vcpus: z.int().min(0).max(32767).nullable().exactOptional(),
})

export type WritableVirtualMachineWithConfigContext = z.infer<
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
  query: z.object({
    term_side: z.string().exactOptional(),
    port_speed: z.string().exactOptional(),
    upstream_speed: z.string().exactOptional(),
    xconnect_id: z.string().exactOptional(),
    q: z.string().exactOptional(),
    circuit_id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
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
    circuit_id__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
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

export const postCircuitsCircuitTerminationsIndexHandler = defineHandler({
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

export const getCircuitsCircuitTypesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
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

export const postCircuitsCircuitTypesIndexHandler = defineHandler({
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
    install_date: z.string().exactOptional(),
    commit_rate: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    provider_id: z.string().exactOptional(),
    provider: z.string().exactOptional(),
    type_id: z.string().exactOptional(),
    type: z.string().exactOptional(),
    status: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    tag: z.string().exactOptional(),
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
    install_date__n: z.string().exactOptional(),
    install_date__lte: z.string().exactOptional(),
    install_date__lt: z.string().exactOptional(),
    install_date__gte: z.string().exactOptional(),
    install_date__gt: z.string().exactOptional(),
    commit_rate__n: z.string().exactOptional(),
    commit_rate__lte: z.string().exactOptional(),
    commit_rate__lt: z.string().exactOptional(),
    commit_rate__gte: z.string().exactOptional(),
    commit_rate__gt: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    provider_id__n: z.string().exactOptional(),
    provider__n: z.string().exactOptional(),
    type_id__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postCircuitsCircuitsIndexHandler = defineHandler({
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

export const getCircuitsProvidersIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    asn: z.string().exactOptional(),
    account: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    asn__n: z.string().exactOptional(),
    asn__lte: z.string().exactOptional(),
    asn__lt: z.string().exactOptional(),
    asn__gte: z.string().exactOptional(),
    asn__gt: z.string().exactOptional(),
    account__n: z.string().exactOptional(),
    account__ic: z.string().exactOptional(),
    account__nic: z.string().exactOptional(),
    account__iew: z.string().exactOptional(),
    account__niew: z.string().exactOptional(),
    account__isw: z.string().exactOptional(),
    account__nisw: z.string().exactOptional(),
    account__ie: z.string().exactOptional(),
    account__nie: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postCircuitsProvidersIndexHandler = defineHandler({
  json: ProviderSchema,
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
  json: ProviderSchema,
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
  json: ProviderSchema,
  response: ProviderSchema,
})

export const getCircuitsProvidersIdGraphsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ProviderSchema,
})

export const getDcimCablesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    label: z.string().exactOptional(),
    length: z.string().exactOptional(),
    length_unit: z.string().exactOptional(),
    q: z.string().exactOptional(),
    type: z.string().exactOptional(),
    status: z.string().exactOptional(),
    color: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    rack: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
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
    length__n: z.string().exactOptional(),
    length__lte: z.string().exactOptional(),
    length__lt: z.string().exactOptional(),
    length__gte: z.string().exactOptional(),
    length__gt: z.string().exactOptional(),
    length_unit__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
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

export const postDcimCablesIndexHandler = defineHandler({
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

export const getDcimConsoleConnectionsIndexHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    connection_status: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    connection_status__n: z.string().exactOptional(),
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

export const getDcimConsolePortTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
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
    type__n: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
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

export const postDcimConsolePortTemplatesIndexHandler = defineHandler({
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
    description: z.string().exactOptional(),
    connection_status: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    type: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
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
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    connection_status__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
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

export const postDcimConsolePortsIndexHandler = defineHandler({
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
    type__n: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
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

export const postDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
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
    description: z.string().exactOptional(),
    connection_status: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    type: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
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
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    connection_status__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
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

export const postDcimConsoleServerPortsIndexHandler = defineHandler({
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
    devicetype_id__n: z.string().exactOptional(),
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

export const postDcimDeviceBayTemplatesIndexHandler = defineHandler({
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
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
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
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postDcimDeviceBaysIndexHandler = defineHandler({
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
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

export const postDcimDeviceRolesIndexHandler = defineHandler({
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
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    console_ports: z.string().exactOptional(),
    console_server_ports: z.string().exactOptional(),
    power_ports: z.string().exactOptional(),
    power_outlets: z.string().exactOptional(),
    interfaces: z.string().exactOptional(),
    pass_through_ports: z.string().exactOptional(),
    device_bays: z.string().exactOptional(),
    tag: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    part_number__n: z.string().exactOptional(),
    part_number__ic: z.string().exactOptional(),
    part_number__nic: z.string().exactOptional(),
    part_number__iew: z.string().exactOptional(),
    part_number__niew: z.string().exactOptional(),
    part_number__isw: z.string().exactOptional(),
    part_number__nisw: z.string().exactOptional(),
    part_number__ie: z.string().exactOptional(),
    part_number__nie: z.string().exactOptional(),
    u_height__n: z.string().exactOptional(),
    u_height__lte: z.string().exactOptional(),
    u_height__lt: z.string().exactOptional(),
    u_height__gte: z.string().exactOptional(),
    u_height__gt: z.string().exactOptional(),
    subdevice_role__n: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postDcimDeviceTypesIndexHandler = defineHandler({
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
    name: z.string().exactOptional(),
    asset_tag: z.string().exactOptional(),
    face: z.string().exactOptional(),
    position: z.string().exactOptional(),
    vc_position: z.string().exactOptional(),
    vc_priority: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    local_context_data: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    device_type_id: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    platform_id: z.string().exactOptional(),
    platform: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    rack_group_id: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    cluster_id: z.string().exactOptional(),
    model: z.string().exactOptional(),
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
    device_bays: z.string().exactOptional(),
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
    asset_tag__n: z.string().exactOptional(),
    asset_tag__ic: z.string().exactOptional(),
    asset_tag__nic: z.string().exactOptional(),
    asset_tag__iew: z.string().exactOptional(),
    asset_tag__niew: z.string().exactOptional(),
    asset_tag__isw: z.string().exactOptional(),
    asset_tag__nisw: z.string().exactOptional(),
    asset_tag__ie: z.string().exactOptional(),
    asset_tag__nie: z.string().exactOptional(),
    face__n: z.string().exactOptional(),
    position__n: z.string().exactOptional(),
    position__lte: z.string().exactOptional(),
    position__lt: z.string().exactOptional(),
    position__gte: z.string().exactOptional(),
    position__gt: z.string().exactOptional(),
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
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
    device_type_id__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    platform_id__n: z.string().exactOptional(),
    platform__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    rack_group_id__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    cluster_id__n: z.string().exactOptional(),
    model__n: z.string().exactOptional(),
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
    virtual_chassis_id__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postDcimDevicesIndexHandler = defineHandler({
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

export const getDcimDevicesIdGraphsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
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
    type__n: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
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

export const postDcimFrontPortTemplatesIndexHandler = defineHandler({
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
    type: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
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
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postDcimFrontPortsIndexHandler = defineHandler({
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

export const getDcimFrontPortsIdTraceIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: FrontPortSchema,
})

export const getDcimInterfaceConnectionsIndexHandler = defineHandler({
  query: z.object({
    connection_status: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    connection_status__n: z.string().exactOptional(),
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
    results: z.array(InterfaceConnectionSchema),
  }),
})

export const getDcimInterfaceTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    mgmt_only: z.string().exactOptional(),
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
    type__n: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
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

export const postDcimInterfaceTemplatesIndexHandler = defineHandler({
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
    connection_status: z.string().exactOptional(),
    type: z.string().exactOptional(),
    enabled: z.string().exactOptional(),
    mtu: z.string().exactOptional(),
    mgmt_only: z.string().exactOptional(),
    mode: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
    kind: z.string().exactOptional(),
    lag_id: z.string().exactOptional(),
    mac_address: z.string().exactOptional(),
    vlan_id: z.string().exactOptional(),
    vlan: z.string().exactOptional(),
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
    connection_status__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    mtu__n: z.string().exactOptional(),
    mtu__lte: z.string().exactOptional(),
    mtu__lt: z.string().exactOptional(),
    mtu__gte: z.string().exactOptional(),
    mtu__gt: z.string().exactOptional(),
    mode__n: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    lag_id__n: z.string().exactOptional(),
    mac_address__n: z.string().exactOptional(),
    mac_address__ic: z.string().exactOptional(),
    mac_address__nic: z.string().exactOptional(),
    mac_address__iew: z.string().exactOptional(),
    mac_address__niew: z.string().exactOptional(),
    mac_address__isw: z.string().exactOptional(),
    mac_address__nisw: z.string().exactOptional(),
    mac_address__ie: z.string().exactOptional(),
    mac_address__nie: z.string().exactOptional(),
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
    results: z.array(DeviceInterfaceSchema),
  }),
})

export const postDcimInterfacesIndexHandler = defineHandler({
  json: WritableDeviceInterfaceSchema,
  response: DeviceInterfaceSchema,
})

export const getDcimInterfacesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DeviceInterfaceSchema,
})

export const putDcimInterfacesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableDeviceInterfaceSchema,
  response: DeviceInterfaceSchema,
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
  json: WritableDeviceInterfaceSchema,
  response: DeviceInterfaceSchema,
})

export const getDcimInterfacesIdGraphsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DeviceInterfaceSchema,
})

export const getDcimInterfacesIdTraceIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DeviceInterfaceSchema,
})

export const getDcimInventoryItemsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    part_id: z.string().exactOptional(),
    asset_tag: z.string().exactOptional(),
    discovered: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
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
    part_id__n: z.string().exactOptional(),
    part_id__ic: z.string().exactOptional(),
    part_id__nic: z.string().exactOptional(),
    part_id__iew: z.string().exactOptional(),
    part_id__niew: z.string().exactOptional(),
    part_id__isw: z.string().exactOptional(),
    part_id__nisw: z.string().exactOptional(),
    part_id__ie: z.string().exactOptional(),
    part_id__nie: z.string().exactOptional(),
    asset_tag__n: z.string().exactOptional(),
    asset_tag__ic: z.string().exactOptional(),
    asset_tag__nic: z.string().exactOptional(),
    asset_tag__iew: z.string().exactOptional(),
    asset_tag__niew: z.string().exactOptional(),
    asset_tag__isw: z.string().exactOptional(),
    asset_tag__nisw: z.string().exactOptional(),
    asset_tag__ie: z.string().exactOptional(),
    asset_tag__nie: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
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

export const postDcimInventoryItemsIndexHandler = defineHandler({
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

export const getDcimManufacturersIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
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

export const postDcimManufacturersIndexHandler = defineHandler({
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

export const getDcimPlatformsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    napalm_driver: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    napalm_driver__n: z.string().exactOptional(),
    napalm_driver__ic: z.string().exactOptional(),
    napalm_driver__nic: z.string().exactOptional(),
    napalm_driver__iew: z.string().exactOptional(),
    napalm_driver__niew: z.string().exactOptional(),
    napalm_driver__isw: z.string().exactOptional(),
    napalm_driver__nisw: z.string().exactOptional(),
    napalm_driver__ie: z.string().exactOptional(),
    napalm_driver__nie: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    manufacturer_id__n: z.string().exactOptional(),
    manufacturer__n: z.string().exactOptional(),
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

export const postDcimPlatformsIndexHandler = defineHandler({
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

export const getDcimPowerConnectionsIndexHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    connection_status: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    connection_status__n: z.string().exactOptional(),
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
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    power_panel_id: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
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
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    power_panel_id__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postDcimPowerFeedsIndexHandler = defineHandler({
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

export const getDcimPowerOutletTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    feed_leg: z.string().exactOptional(),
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
    type__n: z.string().exactOptional(),
    feed_leg__n: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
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

export const postDcimPowerOutletTemplatesIndexHandler = defineHandler({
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
    feed_leg: z.string().exactOptional(),
    description: z.string().exactOptional(),
    connection_status: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    type: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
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
    connection_status__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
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

export const postDcimPowerOutletsIndexHandler = defineHandler({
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
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    rack_group_id: z.string().exactOptional(),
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
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    rack_group_id__n: z.string().exactOptional(),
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

export const postDcimPowerPanelsIndexHandler = defineHandler({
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
    devicetype_id__n: z.string().exactOptional(),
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

export const postDcimPowerPortTemplatesIndexHandler = defineHandler({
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
    maximum_draw: z.string().exactOptional(),
    allocated_draw: z.string().exactOptional(),
    description: z.string().exactOptional(),
    connection_status: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    type: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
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
    connection_status__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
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

export const postDcimPowerPortsIndexHandler = defineHandler({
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

export const getDcimRackGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    parent__n: z.string().exactOptional(),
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
    results: z.array(RackGroupSchema),
  }),
})

export const postDcimRackGroupsIndexHandler = defineHandler({
  json: WritableRackGroupSchema,
  response: RackGroupSchema,
})

export const getDcimRackGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RackGroupSchema,
})

export const putDcimRackGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRackGroupSchema,
  response: RackGroupSchema,
})

export const deleteDcimRackGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDcimRackGroupsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableRackGroupSchema,
  response: RackGroupSchema,
})

export const getDcimRackReservationsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    created: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    q: z.string().exactOptional(),
    rack_id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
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
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    rack_id__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    user_id__n: z.string().exactOptional(),
    user__n: z.string().exactOptional(),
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

export const postDcimRackReservationsIndexHandler = defineHandler({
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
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

export const postDcimRackRolesIndexHandler = defineHandler({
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
    type: z.string().exactOptional(),
    width: z.string().exactOptional(),
    u_height: z.string().exactOptional(),
    desc_units: z.string().exactOptional(),
    outer_width: z.string().exactOptional(),
    outer_depth: z.string().exactOptional(),
    outer_unit: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    status: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    serial: z.string().exactOptional(),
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
    facility_id__n: z.string().exactOptional(),
    facility_id__ic: z.string().exactOptional(),
    facility_id__nic: z.string().exactOptional(),
    facility_id__iew: z.string().exactOptional(),
    facility_id__niew: z.string().exactOptional(),
    facility_id__isw: z.string().exactOptional(),
    facility_id__nisw: z.string().exactOptional(),
    facility_id__ie: z.string().exactOptional(),
    facility_id__nie: z.string().exactOptional(),
    asset_tag__n: z.string().exactOptional(),
    asset_tag__ic: z.string().exactOptional(),
    asset_tag__nic: z.string().exactOptional(),
    asset_tag__iew: z.string().exactOptional(),
    asset_tag__niew: z.string().exactOptional(),
    asset_tag__isw: z.string().exactOptional(),
    asset_tag__nisw: z.string().exactOptional(),
    asset_tag__ie: z.string().exactOptional(),
    asset_tag__nie: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    width__n: z.string().exactOptional(),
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
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postDcimRacksIndexHandler = defineHandler({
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
    positions: z.string().exactOptional(),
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
    type__n: z.string().exactOptional(),
    positions__n: z.string().exactOptional(),
    positions__lte: z.string().exactOptional(),
    positions__lt: z.string().exactOptional(),
    positions__gte: z.string().exactOptional(),
    positions__gt: z.string().exactOptional(),
    devicetype_id__n: z.string().exactOptional(),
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

export const postDcimRearPortTemplatesIndexHandler = defineHandler({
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
    type: z.string().exactOptional(),
    positions: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    cabled: z.string().exactOptional(),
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
    type__n: z.string().exactOptional(),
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
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postDcimRearPortsIndexHandler = defineHandler({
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

export const getDcimRearPortsIdTraceIndexHandler = defineHandler({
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
    q: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    parent__n: z.string().exactOptional(),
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

export const postDcimRegionsIndexHandler = defineHandler({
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

export const getDcimSitesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    facility: z.string().exactOptional(),
    asn: z.string().exactOptional(),
    latitude: z.string().exactOptional(),
    longitude: z.string().exactOptional(),
    contact_name: z.string().exactOptional(),
    contact_phone: z.string().exactOptional(),
    contact_email: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    status: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    facility__n: z.string().exactOptional(),
    facility__ic: z.string().exactOptional(),
    facility__nic: z.string().exactOptional(),
    facility__iew: z.string().exactOptional(),
    facility__niew: z.string().exactOptional(),
    facility__isw: z.string().exactOptional(),
    facility__nisw: z.string().exactOptional(),
    facility__ie: z.string().exactOptional(),
    facility__nie: z.string().exactOptional(),
    asn__n: z.string().exactOptional(),
    asn__lte: z.string().exactOptional(),
    asn__lt: z.string().exactOptional(),
    asn__gte: z.string().exactOptional(),
    asn__gt: z.string().exactOptional(),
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
    contact_name__n: z.string().exactOptional(),
    contact_name__ic: z.string().exactOptional(),
    contact_name__nic: z.string().exactOptional(),
    contact_name__iew: z.string().exactOptional(),
    contact_name__niew: z.string().exactOptional(),
    contact_name__isw: z.string().exactOptional(),
    contact_name__nisw: z.string().exactOptional(),
    contact_name__ie: z.string().exactOptional(),
    contact_name__nie: z.string().exactOptional(),
    contact_phone__n: z.string().exactOptional(),
    contact_phone__ic: z.string().exactOptional(),
    contact_phone__nic: z.string().exactOptional(),
    contact_phone__iew: z.string().exactOptional(),
    contact_phone__niew: z.string().exactOptional(),
    contact_phone__isw: z.string().exactOptional(),
    contact_phone__nisw: z.string().exactOptional(),
    contact_phone__ie: z.string().exactOptional(),
    contact_phone__nie: z.string().exactOptional(),
    contact_email__n: z.string().exactOptional(),
    contact_email__ic: z.string().exactOptional(),
    contact_email__nic: z.string().exactOptional(),
    contact_email__iew: z.string().exactOptional(),
    contact_email__niew: z.string().exactOptional(),
    contact_email__isw: z.string().exactOptional(),
    contact_email__nisw: z.string().exactOptional(),
    contact_email__ie: z.string().exactOptional(),
    contact_email__nie: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postDcimSitesIndexHandler = defineHandler({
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

export const getDcimSitesIdGraphsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SiteSchema,
})

export const getDcimVirtualChassisIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    domain: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    tag: z.string().exactOptional(),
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
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postDcimVirtualChassisIndexHandler = defineHandler({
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

export const getExtrasCustomFieldChoicesIndexHandler = defineHandler({})

export const getExtrasCustomFieldChoicesIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getExtrasConfigContextsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    is_active: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    platform_id: z.string().exactOptional(),
    platform: z.string().exactOptional(),
    cluster_group_id: z.string().exactOptional(),
    cluster_group: z.string().exactOptional(),
    cluster_id: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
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
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    platform_id__n: z.string().exactOptional(),
    platform__n: z.string().exactOptional(),
    cluster_group_id__n: z.string().exactOptional(),
    cluster_group__n: z.string().exactOptional(),
    cluster_id__n: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postExtrasConfigContextsIndexHandler = defineHandler({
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

export const getExtrasExportTemplatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    content_type: z.string().exactOptional(),
    name: z.string().exactOptional(),
    template_language: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    content_type__n: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    template_language__n: z.string().exactOptional(),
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

export const postExtrasExportTemplatesIndexHandler = defineHandler({
  json: WritableExportTemplateSchema,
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
  json: WritableExportTemplateSchema,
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
  json: WritableExportTemplateSchema,
  response: ExportTemplateSchema,
})

export const getExtrasGraphsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    type: z.string().exactOptional(),
    name: z.string().exactOptional(),
    template_language: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    name__n: z.string().exactOptional(),
    name__ic: z.string().exactOptional(),
    name__nic: z.string().exactOptional(),
    name__iew: z.string().exactOptional(),
    name__niew: z.string().exactOptional(),
    name__isw: z.string().exactOptional(),
    name__nisw: z.string().exactOptional(),
    name__ie: z.string().exactOptional(),
    name__nie: z.string().exactOptional(),
    template_language__n: z.string().exactOptional(),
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
    results: z.array(GraphSchema),
  }),
})

export const postExtrasGraphsIndexHandler = defineHandler({
  json: GraphSchema,
  response: GraphSchema,
})

export const getExtrasGraphsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: GraphSchema,
})

export const putExtrasGraphsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: GraphSchema,
  response: GraphSchema,
})

export const deleteExtrasGraphsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchExtrasGraphsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: GraphSchema,
  response: GraphSchema,
})

export const getExtrasImageAttachmentsIndexHandler = defineHandler({
  query: z.object({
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

export const postExtrasImageAttachmentsIndexHandler = defineHandler({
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

export const getExtrasObjectChangesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    user: z.string().exactOptional(),
    user_name: z.string().exactOptional(),
    request_id: z.string().exactOptional(),
    action: z.string().exactOptional(),
    changed_object_type: z.string().exactOptional(),
    changed_object_id: z.string().exactOptional(),
    object_repr: z.string().exactOptional(),
    q: z.string().exactOptional(),
    time: z.string().exactOptional(),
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
    action__n: z.string().exactOptional(),
    changed_object_type__n: z.string().exactOptional(),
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

export const getExtrasScriptsIndexHandler = defineHandler({})

export const getExtrasScriptsIdIndexHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getExtrasTagsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    color: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    color__n: z.string().exactOptional(),
    color__ic: z.string().exactOptional(),
    color__nic: z.string().exactOptional(),
    color__iew: z.string().exactOptional(),
    color__niew: z.string().exactOptional(),
    color__isw: z.string().exactOptional(),
    color__nisw: z.string().exactOptional(),
    color__ie: z.string().exactOptional(),
    color__nie: z.string().exactOptional(),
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

export const postExtrasTagsIndexHandler = defineHandler({ json: TagSchema, response: TagSchema })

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

export const getIpamAggregatesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    date_added: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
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
    tag: z.string().exactOptional(),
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
    rir_id__n: z.string().exactOptional(),
    rir__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postIpamAggregatesIndexHandler = defineHandler({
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

export const getIpamIpAddressesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    dns_name: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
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
    device: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    virtual_machine_id: z.string().exactOptional(),
    virtual_machine: z.string().exactOptional(),
    interface: z.string().exactOptional(),
    interface_id: z.string().exactOptional(),
    assigned_to_interface: z.string().exactOptional(),
    status: z.string().exactOptional(),
    role: z.string().exactOptional(),
    tag: z.string().exactOptional(),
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
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    vrf_id__n: z.string().exactOptional(),
    vrf__n: z.string().exactOptional(),
    virtual_machine_id__n: z.string().exactOptional(),
    virtual_machine__n: z.string().exactOptional(),
    interface__n: z.string().exactOptional(),
    interface_id__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postIpamIpAddressesIndexHandler = defineHandler({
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

export const getIpamPrefixesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    is_pool: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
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
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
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
    tag: z.string().exactOptional(),
    id__n: z.string().exactOptional(),
    id__lte: z.string().exactOptional(),
    id__lt: z.string().exactOptional(),
    id__gte: z.string().exactOptional(),
    id__gt: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    vrf_id__n: z.string().exactOptional(),
    vrf__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    vlan_id__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postIpamPrefixesIndexHandler = defineHandler({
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
  response: z.array(AvailableIPSchema),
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
  json: WritablePrefixSchema,
  response: z.array(AvailablePrefixSchema),
})

export const getIpamRirsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    is_private: z.string().exactOptional(),
    description: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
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

export const postIpamRirsIndexHandler = defineHandler({ json: RIRSchema, response: RIRSchema })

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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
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

export const postIpamRolesIndexHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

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

export const getIpamServicesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    port: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
    virtual_machine_id: z.string().exactOptional(),
    virtual_machine: z.string().exactOptional(),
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
    protocol__n: z.string().exactOptional(),
    port__n: z.string().exactOptional(),
    port__lte: z.string().exactOptional(),
    port__lt: z.string().exactOptional(),
    port__gte: z.string().exactOptional(),
    port__gt: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    virtual_machine_id__n: z.string().exactOptional(),
    virtual_machine__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postIpamServicesIndexHandler = defineHandler({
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
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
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

export const postIpamVlanGroupsIndexHandler = defineHandler({
  json: WritableVLANGroupSchema,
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
  json: WritableVLANGroupSchema,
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
  json: WritableVLANGroupSchema,
  response: VLANGroupSchema,
})

export const getIpamVlansIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    vid: z.string().exactOptional(),
    name: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    status: z.string().exactOptional(),
    tag: z.string().exactOptional(),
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
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postIpamVlansIndexHandler = defineHandler({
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
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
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
    rd__n: z.string().exactOptional(),
    rd__ic: z.string().exactOptional(),
    rd__nic: z.string().exactOptional(),
    rd__iew: z.string().exactOptional(),
    rd__niew: z.string().exactOptional(),
    rd__isw: z.string().exactOptional(),
    rd__nisw: z.string().exactOptional(),
    rd__ie: z.string().exactOptional(),
    rd__nie: z.string().exactOptional(),
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postIpamVrfsIndexHandler = defineHandler({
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

export const getSecretsGenerateRsaKeyPairIndexHandler = defineHandler({})

export const postSecretsGetSessionKeyIndexHandler = defineHandler({})

export const getSecretsSecretRolesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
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
    results: z.array(SecretRoleSchema),
  }),
})

export const postSecretsSecretRolesIndexHandler = defineHandler({
  json: SecretRoleSchema,
  response: SecretRoleSchema,
})

export const getSecretsSecretRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SecretRoleSchema,
})

export const putSecretsSecretRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SecretRoleSchema,
  response: SecretRoleSchema,
})

export const deleteSecretsSecretRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchSecretsSecretRolesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SecretRoleSchema,
  response: SecretRoleSchema,
})

export const getSecretsSecretsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    device_id: z.string().exactOptional(),
    device: z.string().exactOptional(),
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
    role_id__n: z.string().exactOptional(),
    role__n: z.string().exactOptional(),
    device_id__n: z.string().exactOptional(),
    device__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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
    results: z.array(SecretSchema),
  }),
})

export const postSecretsSecretsIndexHandler = defineHandler({
  json: WritableSecretSchema,
  response: SecretSchema,
})

export const getSecretsSecretsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SecretSchema,
})

export const putSecretsSecretsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableSecretSchema,
  response: SecretSchema,
})

export const deleteSecretsSecretsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchSecretsSecretsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableSecretSchema,
  response: SecretSchema,
})

export const getTenancyTenantGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
    q: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
    parent_id__n: z.string().exactOptional(),
    parent__n: z.string().exactOptional(),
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

export const postTenancyTenantGroupsIndexHandler = defineHandler({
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
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postTenancyTenantsIndexHandler = defineHandler({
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

export const getVirtualizationClusterGroupsIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    description: z.string().exactOptional(),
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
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

export const postVirtualizationClusterGroupsIndexHandler = defineHandler({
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
    slug__n: z.string().exactOptional(),
    slug__ic: z.string().exactOptional(),
    slug__nic: z.string().exactOptional(),
    slug__iew: z.string().exactOptional(),
    slug__niew: z.string().exactOptional(),
    slug__isw: z.string().exactOptional(),
    slug__nisw: z.string().exactOptional(),
    slug__ie: z.string().exactOptional(),
    slug__nie: z.string().exactOptional(),
    description__n: z.string().exactOptional(),
    description__ic: z.string().exactOptional(),
    description__nic: z.string().exactOptional(),
    description__iew: z.string().exactOptional(),
    description__niew: z.string().exactOptional(),
    description__isw: z.string().exactOptional(),
    description__nisw: z.string().exactOptional(),
    description__ie: z.string().exactOptional(),
    description__nie: z.string().exactOptional(),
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

export const postVirtualizationClusterTypesIndexHandler = defineHandler({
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
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    group: z.string().exactOptional(),
    type_id: z.string().exactOptional(),
    type: z.string().exactOptional(),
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
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
    group_id__n: z.string().exactOptional(),
    group__n: z.string().exactOptional(),
    type_id__n: z.string().exactOptional(),
    type__n: z.string().exactOptional(),
    tag__n: z.string().exactOptional(),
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

export const postVirtualizationClustersIndexHandler = defineHandler({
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
    q: z.string().exactOptional(),
    virtual_machine_id: z.string().exactOptional(),
    virtual_machine: z.string().exactOptional(),
    mac_address: z.string().exactOptional(),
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
    mtu__n: z.string().exactOptional(),
    mtu__lte: z.string().exactOptional(),
    mtu__lt: z.string().exactOptional(),
    mtu__gte: z.string().exactOptional(),
    mtu__gt: z.string().exactOptional(),
    virtual_machine_id__n: z.string().exactOptional(),
    virtual_machine__n: z.string().exactOptional(),
    mac_address__n: z.string().exactOptional(),
    mac_address__ic: z.string().exactOptional(),
    mac_address__nic: z.string().exactOptional(),
    mac_address__iew: z.string().exactOptional(),
    mac_address__niew: z.string().exactOptional(),
    mac_address__isw: z.string().exactOptional(),
    mac_address__nisw: z.string().exactOptional(),
    mac_address__ie: z.string().exactOptional(),
    mac_address__nie: z.string().exactOptional(),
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
    results: z.array(VirtualMachineInterfaceSchema),
  }),
})

export const postVirtualizationInterfacesIndexHandler = defineHandler({
  json: WritableVirtualMachineInterfaceSchema,
  response: VirtualMachineInterfaceSchema,
})

export const getVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: VirtualMachineInterfaceSchema,
})

export const putVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WritableVirtualMachineInterfaceSchema,
  response: VirtualMachineInterfaceSchema,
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
  json: WritableVirtualMachineInterfaceSchema,
  response: VirtualMachineInterfaceSchema,
})

export const getVirtualizationVirtualMachinesIndexHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    cluster: z.string().exactOptional(),
    vcpus: z.string().exactOptional(),
    memory: z.string().exactOptional(),
    disk: z.string().exactOptional(),
    local_context_data: z.string().exactOptional(),
    tenant_group_id: z.string().exactOptional(),
    tenant_group: z.string().exactOptional(),
    tenant_id: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    created: z.string().exactOptional(),
    created__gte: z.string().exactOptional(),
    created__lte: z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    last_updated__gte: z.string().exactOptional(),
    last_updated__lte: z.string().exactOptional(),
    q: z.string().exactOptional(),
    status: z.string().exactOptional(),
    cluster_group_id: z.string().exactOptional(),
    cluster_group: z.string().exactOptional(),
    cluster_type_id: z.string().exactOptional(),
    cluster_type: z.string().exactOptional(),
    cluster_id: z.string().exactOptional(),
    region_id: z.string().exactOptional(),
    region: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    site: z.string().exactOptional(),
    role_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    platform_id: z.string().exactOptional(),
    platform: z.string().exactOptional(),
    mac_address: z.string().exactOptional(),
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
    tenant_group_id__n: z.string().exactOptional(),
    tenant_group__n: z.string().exactOptional(),
    tenant_id__n: z.string().exactOptional(),
    tenant__n: z.string().exactOptional(),
    status__n: z.string().exactOptional(),
    cluster_group_id__n: z.string().exactOptional(),
    cluster_group__n: z.string().exactOptional(),
    cluster_type_id__n: z.string().exactOptional(),
    cluster_type__n: z.string().exactOptional(),
    cluster_id__n: z.string().exactOptional(),
    region_id__n: z.string().exactOptional(),
    region__n: z.string().exactOptional(),
    site_id__n: z.string().exactOptional(),
    site__n: z.string().exactOptional(),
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
    tag__n: z.string().exactOptional(),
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

export const postVirtualizationVirtualMachinesIndexHandler = defineHandler({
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
