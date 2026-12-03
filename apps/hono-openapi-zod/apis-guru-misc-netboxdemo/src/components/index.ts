import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const NestedRIRSchema = z
  .object({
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
  .meta({ ref: 'NestedRIR' })

export type NestedRIR = z.infer<typeof NestedRIRSchema>

export const AggregateSchema = z
  .object({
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
  .meta({ ref: 'Aggregate' })

export type Aggregate = z.infer<typeof AggregateSchema>

export const NestedVRFSchema = z
  .object({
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
  .meta({ ref: 'NestedVRF' })

export type NestedVRF = z.infer<typeof NestedVRFSchema>

export const AvailableIPSchema = z
  .object({
    address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    family: z.int().meta({ readOnly: true }).exactOptional(),
    vrf: NestedVRFSchema.exactOptional(),
  })
  .meta({ ref: 'AvailableIP' })

export type AvailableIP = z.infer<typeof AvailableIPSchema>

export const AvailablePrefixSchema = z
  .object({
    family: z.int().meta({ readOnly: true }).exactOptional(),
    prefix: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    vrf: NestedVRFSchema.exactOptional(),
  })
  .meta({ ref: 'AvailablePrefix' })

export type AvailablePrefix = z.infer<typeof AvailablePrefixSchema>

export const CableSchema = z
  .object({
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
  .meta({ ref: 'Cable' })

export type Cable = z.infer<typeof CableSchema>

export const NestedProviderSchema = z
  .object({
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
  .meta({ ref: 'NestedProvider' })

export type NestedProvider = z.infer<typeof NestedProviderSchema>

export const NestedTenantSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(30),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(50),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedTenant' })

export type NestedTenant = z.infer<typeof NestedTenantSchema>

export const NestedDeviceSchema = z
  .object({
    display_name: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().max(64).nullable().exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedDevice' })

export type NestedDevice = z.infer<typeof NestedDeviceSchema>

export const NestedInterfaceSchema = z
  .object({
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
  .meta({ ref: 'NestedInterface' })

export type NestedInterface = z.infer<typeof NestedInterfaceSchema>

export const NestedSiteSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(50),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(50),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedSite' })

export type NestedSite = z.infer<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = z
  .object({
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
  .meta({ ref: 'CircuitCircuitTermination' })

export type CircuitCircuitTermination = z.infer<typeof CircuitCircuitTerminationSchema>

export const NestedCircuitTypeSchema = z
  .object({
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
  .meta({ ref: 'NestedCircuitType' })

export type NestedCircuitType = z.infer<typeof NestedCircuitTypeSchema>

export const CircuitSchema = z
  .object({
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
  .meta({ ref: 'Circuit' })

export type Circuit = z.infer<typeof CircuitSchema>

export const NestedCableSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    label: z.string().max(100).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedCable' })

export type NestedCable = z.infer<typeof NestedCableSchema>

export const NestedCircuitSchema = z
  .object({
    cid: z.string().min(1).max(50),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedCircuit' })

export type NestedCircuit = z.infer<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = z
  .object({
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
  .meta({ ref: 'CircuitTermination' })

export type CircuitTermination = z.infer<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = z
  .object({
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
  .meta({ ref: 'CircuitType' })

export type CircuitType = z.infer<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = z
  .object({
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
  .meta({ ref: 'NestedClusterGroup' })

export type NestedClusterGroup = z.infer<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = z
  .object({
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
  .meta({ ref: 'NestedClusterType' })

export type NestedClusterType = z.infer<typeof NestedClusterTypeSchema>

export const ClusterSchema = z
  .object({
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
  .meta({ ref: 'Cluster' })

export type Cluster = z.infer<typeof ClusterSchema>

export const ClusterGroupSchema = z
  .object({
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
  .meta({ ref: 'ClusterGroup' })

export type ClusterGroup = z.infer<typeof ClusterGroupSchema>

export const ClusterTypeSchema = z
  .object({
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
  .meta({ ref: 'ClusterType' })

export type ClusterType = z.infer<typeof ClusterTypeSchema>

export const NestedClusterSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedCluster' })

export type NestedCluster = z.infer<typeof NestedClusterSchema>

export const NestedPlatformSchema = z
  .object({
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
  .meta({ ref: 'NestedPlatform' })

export type NestedPlatform = z.infer<typeof NestedPlatformSchema>

export const NestedRegionSchema = z
  .object({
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
  .meta({ ref: 'NestedRegion' })

export type NestedRegion = z.infer<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = z
  .object({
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
  .meta({ ref: 'NestedDeviceRole' })

export type NestedDeviceRole = z.infer<typeof NestedDeviceRoleSchema>

export const NestedTenantGroupSchema = z
  .object({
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
  .meta({ ref: 'NestedTenantGroup' })

export type NestedTenantGroup = z.infer<typeof NestedTenantGroupSchema>

export const ConfigContextSchema = z
  .object({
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
  .meta({ ref: 'ConfigContext' })

export type ConfigContext = z.infer<typeof ConfigContextSchema>

export const ConsolePortSchema = z
  .object({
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
  .meta({ ref: 'ConsolePort' })

export type ConsolePort = z.infer<typeof ConsolePortSchema>

export const NestedManufacturerSchema = z
  .object({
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
  .meta({ ref: 'NestedManufacturer' })

export type NestedManufacturer = z.infer<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = z
  .object({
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
  .meta({ ref: 'NestedDeviceType' })

export type NestedDeviceType = z.infer<typeof NestedDeviceTypeSchema>

export const ConsolePortTemplateSchema = z
  .object({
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
  .meta({ ref: 'ConsolePortTemplate' })

export type ConsolePortTemplate = z.infer<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = z
  .object({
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
  .meta({ ref: 'ConsoleServerPort' })

export type ConsoleServerPort = z.infer<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'ConsoleServerPortTemplate' })

export type ConsoleServerPortTemplate = z.infer<typeof ConsoleServerPortTemplateSchema>

export const NestedIPAddressSchema = z
  .object({
    address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
    family: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedIPAddress' })

export type NestedIPAddress = z.infer<typeof NestedIPAddressSchema>

export const NestedRackSchema = z
  .object({
    device_count: z.int().meta({ readOnly: true }).exactOptional(),
    display_name: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(50),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedRack' })

export type NestedRack = z.infer<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    master: NestedDeviceSchema,
    member_count: z.int().meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedVirtualChassis' })

export type NestedVirtualChassis = z.infer<typeof NestedVirtualChassisSchema>

export const DeviceSchema = z
  .object({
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
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const DeviceBaySchema = z
  .object({
    description: z.string().max(200).exactOptional(),
    device: NestedDeviceSchema,
    id: z.int().meta({ readOnly: true }).exactOptional(),
    installed_device: NestedDeviceSchema.exactOptional(),
    name: z.string().min(1).max(50),
    tags: z.array(z.string().min(1)).exactOptional(),
  })
  .meta({ ref: 'DeviceBay' })

export type DeviceBay = z.infer<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = z
  .object({
    device_type: NestedDeviceTypeSchema,
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(50),
  })
  .meta({ ref: 'DeviceBayTemplate' })

export type DeviceBayTemplate = z.infer<typeof DeviceBayTemplateSchema>

export const NestedVLANSchema = z
  .object({
    display_name: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    vid: z.int().min(1).max(4094),
  })
  .meta({ ref: 'NestedVLAN' })

export type NestedVLAN = z.infer<typeof NestedVLANSchema>

export const DeviceInterfaceSchema = z
  .object({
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
  .meta({ ref: 'DeviceInterface' })

export type DeviceInterface = z.infer<typeof DeviceInterfaceSchema>

export const DeviceNAPALMSchema = z
  .object({ method: z.record(z.string(), z.string()) })
  .meta({ ref: 'DeviceNAPALM' })

export type DeviceNAPALM = z.infer<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = z
  .object({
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
  .meta({ ref: 'DeviceRole' })

export type DeviceRole = z.infer<typeof DeviceRoleSchema>

export const DeviceTypeSchema = z
  .object({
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
  .meta({ ref: 'DeviceType' })

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = z
  .object({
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
  .meta({ ref: 'DeviceWithConfigContext' })

export type DeviceWithConfigContext = z.infer<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = z
  .object({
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
  .meta({ ref: 'ExportTemplate' })

export type ExportTemplate = z.infer<typeof ExportTemplateSchema>

export const FrontPortRearPortSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'FrontPortRearPort' })

export type FrontPortRearPort = z.infer<typeof FrontPortRearPortSchema>

export const FrontPortSchema = z
  .object({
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
  .meta({ ref: 'FrontPort' })

export type FrontPort = z.infer<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedRearPortTemplate' })

export type NestedRearPortTemplate = z.infer<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'FrontPortTemplate' })

export type FrontPortTemplate = z.infer<typeof FrontPortTemplateSchema>

export const GraphSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    link: z.url().max(200).exactOptional(),
    name: z.string().min(1).max(100),
    source: z.string().min(1).max(500),
    template_language: z.enum(['django', 'jinja2']).exactOptional(),
    type: z.string(),
    weight: z.int().min(0).max(32767).exactOptional(),
  })
  .meta({ ref: 'Graph' })

export type Graph = z.infer<typeof GraphSchema>

export const NestedVirtualMachineSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedVirtualMachine' })

export type NestedVirtualMachine = z.infer<typeof NestedVirtualMachineSchema>

export const IPAddressInterfaceSchema = z
  .object({
    device: NestedDeviceSchema.exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.string().meta({ readOnly: true }).exactOptional(),
    virtual_machine: NestedVirtualMachineSchema.exactOptional(),
  })
  .meta({ ref: 'IPAddressInterface' })

export type IPAddressInterface = z.infer<typeof IPAddressInterfaceSchema>

export const IPAddressSchema = z
  .object({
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
  .meta({ ref: 'IPAddress' })

export type IPAddress = z.infer<typeof IPAddressSchema>

export const ImageAttachmentSchema = z
  .object({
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
  .meta({ ref: 'ImageAttachment' })

export type ImageAttachment = z.infer<typeof ImageAttachmentSchema>

export const InterfaceConnectionSchema = z
  .object({
    connection_status: z
      .object({
        label: z.enum(['Not Connected', 'Connected']),
        value: z.union([z.literal(false), z.literal(true)]).nullable(),
      })
      .exactOptional(),
    interface_a: NestedInterfaceSchema.exactOptional(),
    interface_b: NestedInterfaceSchema,
  })
  .meta({ ref: 'InterfaceConnection' })

export type InterfaceConnection = z.infer<typeof InterfaceConnectionSchema>

export const InterfaceTemplateSchema = z
  .object({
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
  .meta({ ref: 'InterfaceTemplate' })

export type InterfaceTemplate = z.infer<typeof InterfaceTemplateSchema>

export const InventoryItemSchema = z
  .object({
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
  .meta({ ref: 'InventoryItem' })

export type InventoryItem = z.infer<typeof InventoryItemSchema>

export const ManufacturerSchema = z
  .object({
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
  .meta({ ref: 'Manufacturer' })

export type Manufacturer = z.infer<typeof ManufacturerSchema>

export const NestedPowerPanelSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(50),
    powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedPowerPanel' })

export type NestedPowerPanel = z.infer<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = z
  .object({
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
  .meta({ ref: 'NestedPowerPort' })

export type NestedPowerPort = z.infer<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(50),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedPowerPortTemplate' })

export type NestedPowerPortTemplate = z.infer<typeof NestedPowerPortTemplateSchema>

export const NestedRackGroupSchema = z
  .object({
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
  .meta({ ref: 'NestedRackGroup' })

export type NestedRackGroup = z.infer<typeof NestedRackGroupSchema>

export const NestedRackRoleSchema = z
  .object({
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
  .meta({ ref: 'NestedRackRole' })

export type NestedRackRole = z.infer<typeof NestedRackRoleSchema>

export const NestedRoleSchema = z
  .object({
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
  .meta({ ref: 'NestedRole' })

export type NestedRole = z.infer<typeof NestedRoleSchema>

export const NestedSecretRoleSchema = z
  .object({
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
  .meta({ ref: 'NestedSecretRole' })

export type NestedSecretRole = z.infer<typeof NestedSecretRoleSchema>

export const NestedUserSchema = z
  .object({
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
  .meta({ ref: 'NestedUser' })

export type NestedUser = z.infer<typeof NestedUserSchema>

export const NestedVLANGroupSchema = z
  .object({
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
  .meta({ ref: 'NestedVLANGroup' })

export type NestedVLANGroup = z.infer<typeof NestedVLANGroupSchema>

export const ObjectChangeSchema = z
  .object({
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
  .meta({ ref: 'ObjectChange' })

export type ObjectChange = z.infer<typeof ObjectChangeSchema>

export const PlatformSchema = z
  .object({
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
  .meta({ ref: 'Platform' })

export type Platform = z.infer<typeof PlatformSchema>

export const PowerFeedSchema = z
  .object({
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
  .meta({ ref: 'PowerFeed' })

export type PowerFeed = z.infer<typeof PowerFeedSchema>

export const PowerOutletSchema = z
  .object({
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
  .meta({ ref: 'PowerOutlet' })

export type PowerOutlet = z.infer<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = z
  .object({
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
  .meta({ ref: 'PowerOutletTemplate' })

export type PowerOutletTemplate = z.infer<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(50),
    powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
    rack_group: NestedRackGroupSchema.exactOptional(),
    site: NestedSiteSchema,
  })
  .meta({ ref: 'PowerPanel' })

export type PowerPanel = z.infer<typeof PowerPanelSchema>

export const PowerPortSchema = z
  .object({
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
  .meta({ ref: 'PowerPort' })

export type PowerPort = z.infer<typeof PowerPortSchema>

export const PowerPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'PowerPortTemplate' })

export type PowerPortTemplate = z.infer<typeof PowerPortTemplateSchema>

export const PrefixSchema = z
  .object({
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
  .meta({ ref: 'Prefix' })

export type Prefix = z.infer<typeof PrefixSchema>

export const ProviderSchema = z
  .object({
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
  .meta({ ref: 'Provider' })

export type Provider = z.infer<typeof ProviderSchema>

export const RIRSchema = z
  .object({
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
  .meta({ ref: 'RIR' })

export type RIR = z.infer<typeof RIRSchema>

export const RackSchema = z
  .object({
    asset_tag: z
      .string()
      .max(50)
      .nullable()
      .meta({ description: 'A unique tag used to identify this rack' })
      .exactOptional(),
    comments: z.string().exactOptional(),
    created: z.iso.date().meta({ readOnly: true }).exactOptional(),
    custom_fields: z.object({}).default({}).exactOptional(),
    desc_units: z
      .boolean()
      .meta({ description: 'Units are numbered top-to-bottom' })
      .exactOptional(),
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
  .meta({ ref: 'Rack' })

export type Rack = z.infer<typeof RackSchema>

export const RackGroupSchema = z
  .object({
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
  .meta({ ref: 'RackGroup' })

export type RackGroup = z.infer<typeof RackGroupSchema>

export const RackReservationSchema = z
  .object({
    created: z.iso.date().meta({ readOnly: true }).exactOptional(),
    description: z.string().min(1).max(200),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    rack: NestedRackSchema,
    tenant: NestedTenantSchema.exactOptional(),
    units: z.array(z.int().min(0).max(32767)),
    user: NestedUserSchema,
  })
  .meta({ ref: 'RackReservation' })

export type RackReservation = z.infer<typeof RackReservationSchema>

export const RackRoleSchema = z
  .object({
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
  .meta({ ref: 'RackRole' })

export type RackRole = z.infer<typeof RackRoleSchema>

export const RackUnitSchema = z
  .object({
    device: NestedDeviceSchema.exactOptional(),
    face: z
      .object({ label: z.enum(['Front', 'Rear']), value: z.enum(['front', 'rear']) })
      .meta({ readOnly: true })
      .exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'RackUnit' })

export type RackUnit = z.infer<typeof RackUnitSchema>

export const RearPortSchema = z
  .object({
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
  .meta({ ref: 'RearPort' })

export type RearPort = z.infer<typeof RearPortSchema>

export const RearPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'RearPortTemplate' })

export type RearPortTemplate = z.infer<typeof RearPortTemplateSchema>

export const RegionSchema = z
  .object({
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
  .meta({ ref: 'Region' })

export type Region = z.infer<typeof RegionSchema>

export const RoleSchema = z
  .object({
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
  .meta({ ref: 'Role' })

export type Role = z.infer<typeof RoleSchema>

export const SecretSchema = z
  .object({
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
  .meta({ ref: 'Secret' })

export type Secret = z.infer<typeof SecretSchema>

export const SecretRoleSchema = z
  .object({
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
  .meta({ ref: 'SecretRole' })

export type SecretRole = z.infer<typeof SecretRoleSchema>

export const ServiceSchema = z
  .object({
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
  .meta({ ref: 'Service' })

export type Service = z.infer<typeof ServiceSchema>

export const SiteSchema = z
  .object({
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
  .meta({ ref: 'Site' })

export type Site = z.infer<typeof SiteSchema>

export const TagSchema = z
  .object({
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
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TenantSchema = z
  .object({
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
  .meta({ ref: 'Tenant' })

export type Tenant = z.infer<typeof TenantSchema>

export const TenantGroupSchema = z
  .object({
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
  .meta({ ref: 'TenantGroup' })

export type TenantGroup = z.infer<typeof TenantGroupSchema>

export const VLANSchema = z
  .object({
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
  .meta({ ref: 'VLAN' })

export type VLAN = z.infer<typeof VLANSchema>

export const VLANGroupSchema = z
  .object({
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
  .meta({ ref: 'VLANGroup' })

export type VLANGroup = z.infer<typeof VLANGroupSchema>

export const VRFSchema = z
  .object({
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
  .meta({ ref: 'VRF' })

export type VRF = z.infer<typeof VRFSchema>

export const VirtualChassisSchema = z
  .object({
    domain: z.string().max(30).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    master: NestedDeviceSchema,
    member_count: z.int().meta({ readOnly: true }).exactOptional(),
    tags: z.array(z.string().min(1)).exactOptional(),
  })
  .meta({ ref: 'VirtualChassis' })

export type VirtualChassis = z.infer<typeof VirtualChassisSchema>

export const VirtualMachineInterfaceSchema = z
  .object({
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
  .meta({ ref: 'VirtualMachineInterface' })

export type VirtualMachineInterface = z.infer<typeof VirtualMachineInterfaceSchema>

export const VirtualMachineWithConfigContextSchema = z
  .object({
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
  .meta({ ref: 'VirtualMachineWithConfigContext' })

export type VirtualMachineWithConfigContext = z.infer<typeof VirtualMachineWithConfigContextSchema>

export const WritableAggregateSchema = z
  .object({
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
  .meta({ ref: 'WritableAggregate' })

export type WritableAggregate = z.infer<typeof WritableAggregateSchema>

export const WritableAvailableIPSchema = z
  .object({
    address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    family: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'WritableAvailableIP' })

export type WritableAvailableIP = z.infer<typeof WritableAvailableIPSchema>

export const WritableCableSchema = z
  .object({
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
  .meta({ ref: 'WritableCable' })

export type WritableCable = z.infer<typeof WritableCableSchema>

export const WritableCircuitSchema = z
  .object({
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
  .meta({ ref: 'WritableCircuit' })

export type WritableCircuit = z.infer<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = z
  .object({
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
  .meta({ ref: 'WritableCircuitTermination' })

export type WritableCircuitTermination = z.infer<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = z
  .object({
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
  .meta({ ref: 'WritableCluster' })

export type WritableCluster = z.infer<typeof WritableClusterSchema>

export const WritableConfigContextSchema = z
  .object({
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
  .meta({ ref: 'WritableConfigContext' })

export type WritableConfigContext = z.infer<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = z
  .object({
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
  .meta({ ref: 'WritableConsolePort' })

export type WritableConsolePort = z.infer<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableConsolePortTemplate' })

export type WritableConsolePortTemplate = z.infer<typeof WritableConsolePortTemplateSchema>

export const WritableConsoleServerPortSchema = z
  .object({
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
  .meta({ ref: 'WritableConsoleServerPort' })

export type WritableConsoleServerPort = z.infer<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableConsoleServerPortTemplate' })

export type WritableConsoleServerPortTemplate = z.infer<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableDeviceBaySchema = z
  .object({
    description: z.string().max(200).exactOptional(),
    device: z.int(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    installed_device: z.int().nullable().exactOptional(),
    name: z.string().min(1).max(50),
    tags: z.array(z.string().min(1)).exactOptional(),
  })
  .meta({ ref: 'WritableDeviceBay' })

export type WritableDeviceBay = z.infer<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = z
  .object({
    device_type: z.int(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(50),
  })
  .meta({ ref: 'WritableDeviceBayTemplate' })

export type WritableDeviceBayTemplate = z.infer<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceInterfaceSchema = z
  .object({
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
  .meta({ ref: 'WritableDeviceInterface' })

export type WritableDeviceInterface = z.infer<typeof WritableDeviceInterfaceSchema>

export const WritableDeviceTypeSchema = z
  .object({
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
  .meta({ ref: 'WritableDeviceType' })

export type WritableDeviceType = z.infer<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = z
  .object({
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
  .meta({ ref: 'WritableDeviceWithConfigContext' })

export type WritableDeviceWithConfigContext = z.infer<typeof WritableDeviceWithConfigContextSchema>

export const WritableExportTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableExportTemplate' })

export type WritableExportTemplate = z.infer<typeof WritableExportTemplateSchema>

export const WritableFrontPortSchema = z
  .object({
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
  .meta({ ref: 'WritableFrontPort' })

export type WritableFrontPort = z.infer<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableFrontPortTemplate' })

export type WritableFrontPortTemplate = z.infer<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = z
  .object({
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
  .meta({ ref: 'WritableIPAddress' })

export type WritableIPAddress = z.infer<typeof WritableIPAddressSchema>

export const WritableInterfaceTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableInterfaceTemplate' })

export type WritableInterfaceTemplate = z.infer<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = z
  .object({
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
  .meta({ ref: 'WritableInventoryItem' })

export type WritableInventoryItem = z.infer<typeof WritableInventoryItemSchema>

export const WritablePlatformSchema = z
  .object({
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
  .meta({ ref: 'WritablePlatform' })

export type WritablePlatform = z.infer<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = z
  .object({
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
  .meta({ ref: 'WritablePowerFeed' })

export type WritablePowerFeed = z.infer<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = z
  .object({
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
  .meta({ ref: 'WritablePowerOutlet' })

export type WritablePowerOutlet = z.infer<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritablePowerOutletTemplate' })

export type WritablePowerOutletTemplate = z.infer<typeof WritablePowerOutletTemplateSchema>

export const WritablePowerPanelSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(50),
    powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
    rack_group: z.int().nullable().exactOptional(),
    site: z.int(),
  })
  .meta({ ref: 'WritablePowerPanel' })

export type WritablePowerPanel = z.infer<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = z
  .object({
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
  .meta({ ref: 'WritablePowerPort' })

export type WritablePowerPort = z.infer<typeof WritablePowerPortSchema>

export const WritablePowerPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritablePowerPortTemplate' })

export type WritablePowerPortTemplate = z.infer<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = z
  .object({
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
  .meta({ ref: 'WritablePrefix' })

export type WritablePrefix = z.infer<typeof WritablePrefixSchema>

export const WritableRackSchema = z
  .object({
    asset_tag: z
      .string()
      .max(50)
      .nullable()
      .meta({ description: 'A unique tag used to identify this rack' })
      .exactOptional(),
    comments: z.string().exactOptional(),
    created: z.iso.date().meta({ readOnly: true }).exactOptional(),
    custom_fields: z.object({}).default({}).exactOptional(),
    desc_units: z
      .boolean()
      .meta({ description: 'Units are numbered top-to-bottom' })
      .exactOptional(),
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
  .meta({ ref: 'WritableRack' })

export type WritableRack = z.infer<typeof WritableRackSchema>

export const WritableRackGroupSchema = z
  .object({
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
  .meta({ ref: 'WritableRackGroup' })

export type WritableRackGroup = z.infer<typeof WritableRackGroupSchema>

export const WritableRackReservationSchema = z
  .object({
    created: z.iso.date().meta({ readOnly: true }).exactOptional(),
    description: z.string().min(1).max(200),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    rack: z.int(),
    tenant: z.int().nullable().exactOptional(),
    units: z.array(z.int().min(0).max(32767)),
    user: z.int(),
  })
  .meta({ ref: 'WritableRackReservation' })

export type WritableRackReservation = z.infer<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = z
  .object({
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
  .meta({ ref: 'WritableRearPort' })

export type WritableRearPort = z.infer<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableRearPortTemplate' })

export type WritableRearPortTemplate = z.infer<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = z
  .object({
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
  .meta({ ref: 'WritableRegion' })

export type WritableRegion = z.infer<typeof WritableRegionSchema>

export const WritableSecretSchema = z
  .object({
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
  .meta({ ref: 'WritableSecret' })

export type WritableSecret = z.infer<typeof WritableSecretSchema>

export const WritableServiceSchema = z
  .object({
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
  .meta({ ref: 'WritableService' })

export type WritableService = z.infer<typeof WritableServiceSchema>

export const WritableSiteSchema = z
  .object({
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
  .meta({ ref: 'WritableSite' })

export type WritableSite = z.infer<typeof WritableSiteSchema>

export const WritableTenantSchema = z
  .object({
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
  .meta({ ref: 'WritableTenant' })

export type WritableTenant = z.infer<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = z
  .object({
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
  .meta({ ref: 'WritableTenantGroup' })

export type WritableTenantGroup = z.infer<typeof WritableTenantGroupSchema>

export const WritableVLANSchema = z
  .object({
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
  .meta({ ref: 'WritableVLAN' })

export type WritableVLAN = z.infer<typeof WritableVLANSchema>

export const WritableVLANGroupSchema = z
  .object({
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
  .meta({ ref: 'WritableVLANGroup' })

export type WritableVLANGroup = z.infer<typeof WritableVLANGroupSchema>

export const WritableVRFSchema = z
  .object({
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
  .meta({ ref: 'WritableVRF' })

export type WritableVRF = z.infer<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = z
  .object({
    domain: z.string().max(30).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    master: z.int(),
    member_count: z.int().meta({ readOnly: true }).exactOptional(),
    tags: z.array(z.string().min(1)).exactOptional(),
  })
  .meta({ ref: 'WritableVirtualChassis' })

export type WritableVirtualChassis = z.infer<typeof WritableVirtualChassisSchema>

export const WritableVirtualMachineInterfaceSchema = z
  .object({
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
  .meta({ ref: 'WritableVirtualMachineInterface' })

export type WritableVirtualMachineInterface = z.infer<typeof WritableVirtualMachineInterfaceSchema>

export const WritableVirtualMachineWithConfigContextSchema = z
  .object({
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
  .meta({ ref: 'WritableVirtualMachineWithConfigContext' })

export type WritableVirtualMachineWithConfigContext = z.infer<
  typeof WritableVirtualMachineWithConfigContextSchema
>

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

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
export const DeviceRoleRequestBody = {
  content: { 'application/json': { schema: resolver(DeviceRoleSchema) } },
  required: true,
}
export const GraphRequestBody = {
  content: { 'application/json': { schema: resolver(GraphSchema) } },
  required: true,
}
export const ImageAttachmentRequestBody = {
  content: { 'application/json': { schema: resolver(ImageAttachmentSchema) } },
  required: true,
}
export const ManufacturerRequestBody = {
  content: { 'application/json': { schema: resolver(ManufacturerSchema) } },
  required: true,
}
export const ProviderRequestBody = {
  content: { 'application/json': { schema: resolver(ProviderSchema) } },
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
export const SecretRoleRequestBody = {
  content: { 'application/json': { schema: resolver(SecretRoleSchema) } },
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: resolver(TagSchema) } },
  required: true,
}
export const WritableAggregateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableAggregateSchema) } },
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
export const WritableDeviceBayRequestBody = {
  content: { 'application/json': { schema: resolver(WritableDeviceBaySchema) } },
  required: true,
}
export const WritableDeviceBayTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableDeviceBayTemplateSchema) } },
  required: true,
}
export const WritableDeviceInterfaceRequestBody = {
  content: { 'application/json': { schema: resolver(WritableDeviceInterfaceSchema) } },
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
export const WritableExportTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableExportTemplateSchema) } },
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
export const WritableInterfaceTemplateRequestBody = {
  content: { 'application/json': { schema: resolver(WritableInterfaceTemplateSchema) } },
  required: true,
}
export const WritableInventoryItemRequestBody = {
  content: { 'application/json': { schema: resolver(WritableInventoryItemSchema) } },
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
export const WritableRackRequestBody = {
  content: { 'application/json': { schema: resolver(WritableRackSchema) } },
  required: true,
}
export const WritableRackGroupRequestBody = {
  content: { 'application/json': { schema: resolver(WritableRackGroupSchema) } },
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
export const WritableSecretRequestBody = {
  content: { 'application/json': { schema: resolver(WritableSecretSchema) } },
  required: true,
}
export const WritableServiceRequestBody = {
  content: { 'application/json': { schema: resolver(WritableServiceSchema) } },
  required: true,
}
export const WritableSiteRequestBody = {
  content: { 'application/json': { schema: resolver(WritableSiteSchema) } },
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
export const WritableVLANRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVLANSchema) } },
  required: true,
}
export const WritableVLANGroupRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVLANGroupSchema) } },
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
export const WritableVirtualMachineInterfaceRequestBody = {
  content: { 'application/json': { schema: resolver(WritableVirtualMachineInterfaceSchema) } },
  required: true,
}
export const WritableVirtualMachineWithConfigContextRequestBody = {
  content: {
    'application/json': { schema: resolver(WritableVirtualMachineWithConfigContextSchema) },
  },
  required: true,
}
