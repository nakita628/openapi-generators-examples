import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const NestedTagSchema = z
  .object({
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
  .meta({ ref: 'NestedTag' })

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
  .meta({ ref: 'NestedTenant' })

export type NestedTenant = z.infer<typeof NestedTenantSchema>

export const ASNSchema = z
  .object({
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
  .meta({ ref: 'ASN' })

export type ASN = z.infer<typeof ASNSchema>

export const NestedRIRSchema = z
  .object({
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
  .meta({ ref: 'NestedRIR' })

export type NestedRIR = z.infer<typeof NestedRIRSchema>

export const AggregateSchema = z
  .object({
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
  .meta({ ref: 'Aggregate' })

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

export const NestedVLANGroupSchema = z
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
    vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedVLANGroup' })

export type NestedVLANGroup = z.infer<typeof NestedVLANGroupSchema>

export const AvailableVLANSchema = z
  .object({
    group: NestedVLANGroupSchema.exactOptional(),
    vid: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AvailableVLAN' })

export type AvailableVLAN = z.infer<typeof AvailableVLANSchema>

export const GenericObjectSchema = z
  .object({
    object: z.object({}).meta({ readOnly: true }).exactOptional(),
    object_id: z.int(),
    object_type: z.string(),
  })
  .meta({ ref: 'GenericObject' })

export type GenericObject = z.infer<typeof GenericObjectSchema>

export const CableSchema = z
  .object({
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
  .meta({ ref: 'Cable' })

export type Cable = z.infer<typeof CableSchema>

export const CableTerminationSchema = z
  .object({
    cable: z.int(),
    cable_end: z.enum(['A', 'B']),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    termination: z.object({}).meta({ readOnly: true }).exactOptional(),
    termination_id: z.int().min(0).max(9223372036854776000),
    termination_type: z.string(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'CableTermination' })

export type CableTermination = z.infer<typeof CableTerminationSchema>

export const NestedProviderSchema = z
  .object({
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
  .meta({ ref: 'NestedProvider' })

export type NestedProvider = z.infer<typeof NestedProviderSchema>

export const NestedProviderNetworkSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()
  .meta({ ref: 'NestedProviderNetwork' })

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
  .meta({ ref: 'NestedSite' })

export type NestedSite = z.infer<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = z
  .object({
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
  .meta({ ref: 'CircuitCircuitTermination' })

export type CircuitCircuitTermination = z.infer<typeof CircuitCircuitTerminationSchema>

export const NestedCircuitTypeSchema = z
  .object({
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
  .meta({ ref: 'NestedCircuitType' })

export type NestedCircuitType = z.infer<typeof NestedCircuitTypeSchema>

export const CircuitSchema = z
  .object({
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
  .meta({ ref: 'Circuit' })

export type Circuit = z.infer<typeof CircuitSchema>

export const NestedCableSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    label: z.string().max(100).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedCable' })

export type NestedCable = z.infer<typeof NestedCableSchema>

export const NestedCircuitSchema = z
  .object({
    cid: z.string().min(1).max(100),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedCircuit' })

export type NestedCircuit = z.infer<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = z
  .object({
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
  .meta({ ref: 'CircuitTermination' })

export type CircuitTermination = z.infer<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = z
  .object({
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
  .meta({ ref: 'CircuitType' })

export type CircuitType = z.infer<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = z
  .object({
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
  .meta({ ref: 'NestedClusterGroup' })

export type NestedClusterGroup = z.infer<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = z
  .object({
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
  .meta({ ref: 'NestedClusterType' })

export type NestedClusterType = z.infer<typeof NestedClusterTypeSchema>

export const ClusterSchema = z
  .object({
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
  .meta({ ref: 'Cluster' })

export type Cluster = z.infer<typeof ClusterSchema>

export const ClusterGroupSchema = z
  .object({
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
  .meta({ ref: 'ClusterGroup' })

export type ClusterGroup = z.infer<typeof ClusterGroupSchema>

export const ClusterTypeSchema = z
  .object({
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
  .meta({ ref: 'ClusterType' })

export type ClusterType = z.infer<typeof ClusterTypeSchema>

export const ModuleNestedModuleBaySchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ModuleNestedModuleBay' })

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
  .meta({ ref: 'ComponentNestedModule' })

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
  .meta({ ref: 'NestedCluster' })

export type NestedCluster = z.infer<typeof NestedClusterSchema>

export const NestedManufacturerSchema = z
  .object({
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
  .meta({ ref: 'NestedManufacturer' })

export type NestedManufacturer = z.infer<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = z
  .object({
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
  .meta({ ref: 'NestedDeviceType' })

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
  .meta({ ref: 'NestedLocation' })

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
  .meta({ ref: 'NestedPlatform' })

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
  .meta({ ref: 'NestedRegion' })

export type NestedRegion = z.infer<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = z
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
  .meta({ ref: 'NestedDeviceRole' })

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
  .meta({ ref: 'NestedSiteGroup' })

export type NestedSiteGroup = z.infer<typeof NestedSiteGroupSchema>

export const NestedTenantGroupSchema = z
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
  .meta({ ref: 'ConfigContext' })

export type ConfigContext = z.infer<typeof ConfigContextSchema>

export const NestedDeviceSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().max(64).nullable().exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedDevice' })

export type NestedDevice = z.infer<typeof NestedDeviceSchema>

export const ConsolePortSchema = z
  .object({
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
  .meta({ ref: 'ConsolePort' })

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
  .meta({ ref: 'NestedModuleType' })

export type NestedModuleType = z.infer<typeof NestedModuleTypeSchema>

export const ConsolePortTemplateSchema = z
  .object({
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
  .meta({ ref: 'ConsolePortTemplate' })

export type ConsolePortTemplate = z.infer<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = z
  .object({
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
  .meta({ ref: 'ConsoleServerPort' })

export type ConsoleServerPort = z.infer<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'ConsoleServerPortTemplate' })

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
  .meta({ ref: 'NestedContactGroup' })

export type NestedContactGroup = z.infer<typeof NestedContactGroupSchema>

export const ContactSchema = z
  .object({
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
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const NestedContactSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedContact' })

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
  .meta({ ref: 'NestedContactRole' })

export type NestedContactRole = z.infer<typeof NestedContactRoleSchema>

export const ContactAssignmentSchema = z
  .object({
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
  .meta({ ref: 'ContactAssignment' })

export type ContactAssignment = z.infer<typeof ContactAssignmentSchema>

export const ContactGroupSchema = z
  .object({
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
  .meta({ ref: 'ContactGroup' })

export type ContactGroup = z.infer<typeof ContactGroupSchema>

export const ContactRoleSchema = z
  .object({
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
  .meta({ ref: 'ContactRole' })

export type ContactRole = z.infer<typeof ContactRoleSchema>

export const ContentTypeSchema = z
  .object({
    app_label: z.string().min(1).max(100),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    model: z.string().min(1).max(100),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ContentType' })

export type ContentType = z.infer<typeof ContentTypeSchema>

export const CustomFieldSchema = z
  .object({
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
  .meta({ ref: 'CustomField' })

export type CustomField = z.infer<typeof CustomFieldSchema>

export const CustomLinkSchema = z
  .object({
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
  .meta({ ref: 'CustomLink' })

export type CustomLink = z.infer<typeof CustomLinkSchema>

export const NestedIPAddressSchema = z
  .object({
    address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    family: z.int().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedIPAddress' })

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
  .meta({ ref: 'NestedRack' })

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
  .meta({ ref: 'NestedVirtualChassis' })

export type NestedVirtualChassis = z.infer<typeof NestedVirtualChassisSchema>

export const DeviceSchema = z
  .object({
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
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const DeviceBaySchema = z
  .object({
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
  .meta({ ref: 'DeviceBay' })

export type DeviceBay = z.infer<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = z
  .object({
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
  .meta({ ref: 'DeviceBayTemplate' })

export type DeviceBayTemplate = z.infer<typeof DeviceBayTemplateSchema>

export const DeviceNAPALMSchema = z.object({ method: z.object({}) }).meta({ ref: 'DeviceNAPALM' })

export type DeviceNAPALM = z.infer<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = z
  .object({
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
  .meta({ ref: 'DeviceRole' })

export type DeviceRole = z.infer<typeof DeviceRoleSchema>

export const DeviceTypeSchema = z
  .object({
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
  .meta({ ref: 'DeviceType' })

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = z
  .object({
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
  .meta({ ref: 'DeviceWithConfigContext' })

export type DeviceWithConfigContext = z.infer<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = z
  .object({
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
  .meta({ ref: 'ExportTemplate' })

export type ExportTemplate = z.infer<typeof ExportTemplateSchema>

export const FHRPGroupSchema = z
  .object({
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
  .meta({ ref: 'FHRPGroup' })

export type FHRPGroup = z.infer<typeof FHRPGroupSchema>

export const NestedFHRPGroupSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    group_id: z.int().min(0).max(32767),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    protocol: z.enum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedFHRPGroup' })

export type NestedFHRPGroup = z.infer<typeof NestedFHRPGroupSchema>

export const FHRPGroupAssignmentSchema = z
  .object({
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
  .meta({ ref: 'FHRPGroupAssignment' })

export type FHRPGroupAssignment = z.infer<typeof FHRPGroupAssignmentSchema>

export const FrontPortRearPortSchema = z
  .object({
    description: z.string().max(200).exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'FrontPortRearPort' })

export type FrontPortRearPort = z.infer<typeof FrontPortRearPortSchema>

export const FrontPortSchema = z
  .object({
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
  .meta({ ref: 'FrontPort' })

export type FrontPort = z.infer<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = z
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
  .meta({ ref: 'NestedRearPortTemplate' })

export type NestedRearPortTemplate = z.infer<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'FrontPortTemplate' })

export type FrontPortTemplate = z.infer<typeof FrontPortTemplateSchema>

export const GroupSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(150),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    user_count: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const IPAddressSchema = z
  .object({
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
  .meta({ ref: 'IPAddress' })

export type IPAddress = z.infer<typeof IPAddressSchema>

export const IPNetworkSchema = z.object({}).meta({ ref: 'IPNetwork' })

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
  .meta({ ref: 'NestedRole' })

export type NestedRole = z.infer<typeof NestedRoleSchema>

export const IPRangeSchema = z
  .object({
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
  .meta({ ref: 'IPRange' })

export type IPRange = z.infer<typeof IPRangeSchema>

export const ImageAttachmentSchema = z
  .object({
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
  .meta({ ref: 'ImageAttachment' })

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
  .meta({ ref: 'NestedInterface' })

export type NestedInterface = z.infer<typeof NestedInterfaceSchema>

export const NestedL2VPNSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    identifier: z
      .int()
      .min(-9223372036854776000)
      .max(9223372036854776000)
      .nullable()
      .exactOptional(),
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
  .meta({ ref: 'NestedL2VPN' })

export type NestedL2VPN = z.infer<typeof NestedL2VPNSchema>

export const NestedL2VPNTerminationSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    l2vpn: NestedL2VPNSchema,
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedL2VPNTermination' })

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
  .meta({ ref: 'NestedVLAN' })

export type NestedVLAN = z.infer<typeof NestedVLANSchema>

export const NestedVirtualDeviceContextSchema = z
  .object({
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
  .meta({ ref: 'NestedVirtualDeviceContext' })

export type NestedVirtualDeviceContext = z.infer<typeof NestedVirtualDeviceContextSchema>

export const NestedWirelessLANSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    ssid: z.string().min(1).max(32),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedWirelessLAN' })

export type NestedWirelessLAN = z.infer<typeof NestedWirelessLANSchema>

export const NestedWirelessLinkSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    ssid: z.string().max(32).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedWirelessLink' })

export type NestedWirelessLink = z.infer<typeof NestedWirelessLinkSchema>

export const InterfaceSchema = z
  .object({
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
  .meta({ ref: 'Interface' })

export type Interface = z.infer<typeof InterfaceSchema>

export const InterfaceTemplateSchema = z
  .object({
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
  .meta({ ref: 'InterfaceTemplate' })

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
  .meta({ ref: 'NestedInventoryItemRole' })

export type NestedInventoryItemRole = z.infer<typeof NestedInventoryItemRoleSchema>

export const InventoryItemSchema = z
  .object({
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
  .meta({ ref: 'InventoryItem' })

export type InventoryItem = z.infer<typeof InventoryItemSchema>

export const InventoryItemRoleSchema = z
  .object({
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
  .meta({ ref: 'InventoryItemRole' })

export type InventoryItemRole = z.infer<typeof InventoryItemRoleSchema>

export const InventoryItemTemplateSchema = z
  .object({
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
  .meta({ ref: 'InventoryItemTemplate' })

export type InventoryItemTemplate = z.infer<typeof InventoryItemTemplateSchema>

export const NestedUserSchema = z
  .object({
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
  .meta({ ref: 'NestedUser' })

export type NestedUser = z.infer<typeof NestedUserSchema>

export const JobResultSchema = z
  .object({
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
  .meta({ ref: 'JobResult' })

export type JobResult = z.infer<typeof JobResultSchema>

export const JournalEntrySchema = z
  .object({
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
  .meta({ ref: 'JournalEntry' })

export type JournalEntry = z.infer<typeof JournalEntrySchema>

export const NestedRouteTargetSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z
      .string()
      .min(1)
      .max(21)
      .meta({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedRouteTarget' })

export type NestedRouteTarget = z.infer<typeof NestedRouteTargetSchema>

export const L2VPNSchema = z
  .object({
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
    identifier: z
      .int()
      .min(-9223372036854776000)
      .max(9223372036854776000)
      .nullable()
      .exactOptional(),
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
  .meta({ ref: 'L2VPN' })

export type L2VPN = z.infer<typeof L2VPNSchema>

export const L2VPNTerminationSchema = z
  .object({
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
  .meta({ ref: 'L2VPNTermination' })

export type L2VPNTermination = z.infer<typeof L2VPNTerminationSchema>

export const LocationSchema = z
  .object({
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
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const ManufacturerSchema = z
  .object({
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
  .meta({ ref: 'Manufacturer' })

export type Manufacturer = z.infer<typeof ManufacturerSchema>

export const NestedModuleSchema = z
  .object({
    device: NestedDeviceSchema.exactOptional(),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    module_bay: ModuleNestedModuleBaySchema.exactOptional(),
    module_type: NestedModuleTypeSchema.exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedModule' })

export type NestedModule = z.infer<typeof NestedModuleSchema>

export const NestedModuleBaySchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    module: NestedModuleSchema.exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedModuleBay' })

export type NestedModuleBay = z.infer<typeof NestedModuleBaySchema>

export const ModuleSchema = z
  .object({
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
  .meta({ ref: 'Module' })

export type Module = z.infer<typeof ModuleSchema>

export const ModuleBayNestedModuleSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    serial: z.string().max(50).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()
  .meta({ ref: 'ModuleBayNestedModule' })

export type ModuleBayNestedModule = z.infer<typeof ModuleBayNestedModuleSchema>

export const ModuleBaySchema = z
  .object({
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
  .meta({ ref: 'ModuleBay' })

export type ModuleBay = z.infer<typeof ModuleBaySchema>

export const ModuleBayTemplateSchema = z
  .object({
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
  .meta({ ref: 'ModuleBayTemplate' })

export type ModuleBayTemplate = z.infer<typeof ModuleBayTemplateSchema>

export const ModuleTypeSchema = z
  .object({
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
  .meta({ ref: 'ModuleType' })

export type ModuleType = z.infer<typeof ModuleTypeSchema>

export const NestedASNSchema = z
  .object({
    asn: z.int().min(1).max(4294967295).meta({ description: '32-bit autonomous system number' }),
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedASN' })

export type NestedASN = z.infer<typeof NestedASNSchema>

export const NestedGroupSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(150),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedGroup' })

export type NestedGroup = z.infer<typeof NestedGroupSchema>

export const NestedPowerPanelSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(100),
    powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'NestedPowerPanel' })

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
  .meta({ ref: 'NestedPowerPort' })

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
  .meta({ ref: 'NestedPowerPortTemplate' })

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
  .meta({ ref: 'NestedRackRole' })

export type NestedRackRole = z.infer<typeof NestedRackRoleSchema>

export const NestedVirtualMachineSchema = z
  .object({
    display: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1).max(64),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .nullable()
  .meta({ ref: 'NestedVirtualMachine' })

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
  .meta({ ref: 'NestedVMInterface' })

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
  .meta({ ref: 'NestedWirelessLANGroup' })

export type NestedWirelessLANGroup = z.infer<typeof NestedWirelessLANGroupSchema>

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
  .meta({ ref: 'ObjectChange' })

export type ObjectChange = z.infer<typeof ObjectChangeSchema>

export const ObjectPermissionSchema = z
  .object({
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
  .meta({ ref: 'ObjectPermission' })

export type ObjectPermission = z.infer<typeof ObjectPermissionSchema>

export const PlatformSchema = z
  .object({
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
  .meta({ ref: 'Platform' })

export type Platform = z.infer<typeof PlatformSchema>

export const PowerFeedSchema = z
  .object({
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
  .meta({ ref: 'PowerFeed' })

export type PowerFeed = z.infer<typeof PowerFeedSchema>

export const PowerOutletSchema = z
  .object({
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
  .meta({ ref: 'PowerOutlet' })

export type PowerOutlet = z.infer<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = z
  .object({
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
  .meta({ ref: 'PowerOutletTemplate' })

export type PowerOutletTemplate = z.infer<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = z
  .object({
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
  .meta({ ref: 'PowerPanel' })

export type PowerPanel = z.infer<typeof PowerPanelSchema>

export const PowerPortSchema = z
  .object({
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
  .meta({ ref: 'PowerPortTemplate' })

export type PowerPortTemplate = z.infer<typeof PowerPortTemplateSchema>

export const PrefixSchema = z
  .object({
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
  .meta({ ref: 'Prefix' })

export type Prefix = z.infer<typeof PrefixSchema>

export const PrefixLengthSchema = z.object({ prefix_length: z.int() }).meta({ ref: 'PrefixLength' })

export type PrefixLength = z.infer<typeof PrefixLengthSchema>

export const ProviderSchema = z
  .object({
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
  .meta({ ref: 'Provider' })

export type Provider = z.infer<typeof ProviderSchema>

export const ProviderNetworkSchema = z
  .object({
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
  .meta({ ref: 'ProviderNetwork' })

export type ProviderNetwork = z.infer<typeof ProviderNetworkSchema>

export const RIRSchema = z
  .object({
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
    created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
    custom_fields: z.object({}).default({}).exactOptional(),
    desc_units: z
      .boolean()
      .meta({ description: 'Units are numbered top-to-bottom' })
      .exactOptional(),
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
  .meta({ ref: 'Rack' })

export type Rack = z.infer<typeof RackSchema>

export const RackReservationSchema = z
  .object({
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
  .meta({ ref: 'RackRole' })

export type RackRole = z.infer<typeof RackRoleSchema>

export const RackUnitSchema = z
  .object({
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
  .meta({ ref: 'RackUnit' })

export type RackUnit = z.infer<typeof RackUnitSchema>

export const RearPortSchema = z
  .object({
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
  .meta({ ref: 'RearPort' })

export type RearPort = z.infer<typeof RearPortSchema>

export const RearPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'RearPortTemplate' })

export type RearPortTemplate = z.infer<typeof RearPortTemplateSchema>

export const RegionSchema = z
  .object({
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
  .meta({ ref: 'Region' })

export type Region = z.infer<typeof RegionSchema>

export const RoleSchema = z
  .object({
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
  .meta({ ref: 'Role' })

export type Role = z.infer<typeof RoleSchema>

export const RouteTargetSchema = z
  .object({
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
  .meta({ ref: 'RouteTarget' })

export type RouteTarget = z.infer<typeof RouteTargetSchema>

export const SavedFilterSchema = z
  .object({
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
  .meta({ ref: 'SavedFilter' })

export type SavedFilter = z.infer<typeof SavedFilterSchema>

export const ServiceSchema = z
  .object({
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
  .meta({ ref: 'Service' })

export type Service = z.infer<typeof ServiceSchema>

export const ServiceTemplateSchema = z
  .object({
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
  .meta({ ref: 'ServiceTemplate' })

export type ServiceTemplate = z.infer<typeof ServiceTemplateSchema>

export const SiteSchema = z
  .object({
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
  .meta({ ref: 'Site' })

export type Site = z.infer<typeof SiteSchema>

export const SiteGroupSchema = z
  .object({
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
  .meta({ ref: 'SiteGroup' })

export type SiteGroup = z.infer<typeof SiteGroupSchema>

export const TagSchema = z
  .object({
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
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TenantSchema = z
  .object({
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
  .meta({ ref: 'Tenant' })

export type Tenant = z.infer<typeof TenantSchema>

export const TenantGroupSchema = z
  .object({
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
  .meta({ ref: 'TenantGroup' })

export type TenantGroup = z.infer<typeof TenantGroupSchema>

export const TokenSchema = z
  .object({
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
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const UserSchema = z
  .object({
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
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const VLANSchema = z
  .object({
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
  .meta({ ref: 'VLAN' })

export type VLAN = z.infer<typeof VLANSchema>

export const VLANGroupSchema = z
  .object({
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
  .meta({ ref: 'VLANGroup' })

export type VLANGroup = z.infer<typeof VLANGroupSchema>

export const VMInterfaceSchema = z
  .object({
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
  .meta({ ref: 'VMInterface' })

export type VMInterface = z.infer<typeof VMInterfaceSchema>

export const VRFSchema = z
  .object({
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
  .meta({ ref: 'VRF' })

export type VRF = z.infer<typeof VRFSchema>

export const VirtualChassisSchema = z
  .object({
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
  .meta({ ref: 'VirtualChassis' })

export type VirtualChassis = z.infer<typeof VirtualChassisSchema>

export const VirtualDeviceContextSchema = z
  .object({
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
  .meta({ ref: 'VirtualDeviceContext' })

export type VirtualDeviceContext = z.infer<typeof VirtualDeviceContextSchema>

export const VirtualMachineWithConfigContextSchema = z
  .object({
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
  .meta({ ref: 'VirtualMachineWithConfigContext' })

export type VirtualMachineWithConfigContext = z.infer<typeof VirtualMachineWithConfigContextSchema>

export const WebhookSchema = z
  .object({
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
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const WirelessLANSchema = z
  .object({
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
  .meta({ ref: 'WirelessLAN' })

export type WirelessLAN = z.infer<typeof WirelessLANSchema>

export const WirelessLANGroupSchema = z
  .object({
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
  .meta({ ref: 'WirelessLANGroup' })

export type WirelessLANGroup = z.infer<typeof WirelessLANGroupSchema>

export const WirelessLinkSchema = z
  .object({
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
  .meta({ ref: 'WirelessLink' })

export type WirelessLink = z.infer<typeof WirelessLinkSchema>

export const WritableASNSchema = z
  .object({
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
  .meta({ ref: 'WritableASN' })

export type WritableASN = z.infer<typeof WritableASNSchema>

export const WritableAggregateSchema = z
  .object({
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
  .meta({ ref: 'WritableCable' })

export type WritableCable = z.infer<typeof WritableCableSchema>

export const WritableCircuitSchema = z
  .object({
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
  .meta({ ref: 'WritableCircuit' })

export type WritableCircuit = z.infer<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = z
  .object({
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
  .meta({ ref: 'WritableCircuitTermination' })

export type WritableCircuitTermination = z.infer<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = z
  .object({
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
  .meta({ ref: 'WritableCluster' })

export type WritableCluster = z.infer<typeof WritableClusterSchema>

export const WritableConfigContextSchema = z
  .object({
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
  .meta({ ref: 'WritableConfigContext' })

export type WritableConfigContext = z.infer<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = z
  .object({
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
  .meta({ ref: 'WritableConsolePort' })

export type WritableConsolePort = z.infer<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableConsolePortTemplate' })

export type WritableConsolePortTemplate = z.infer<typeof WritableConsolePortTemplateSchema>

export const WritableConsoleServerPortSchema = z
  .object({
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
  .meta({ ref: 'WritableConsoleServerPort' })

export type WritableConsoleServerPort = z.infer<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableConsoleServerPortTemplate' })

export type WritableConsoleServerPortTemplate = z.infer<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableContactSchema = z
  .object({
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
  .meta({ ref: 'WritableContact' })

export type WritableContact = z.infer<typeof WritableContactSchema>

export const WritableContactAssignmentSchema = z
  .object({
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
  .meta({ ref: 'WritableContactAssignment' })

export type WritableContactAssignment = z.infer<typeof WritableContactAssignmentSchema>

export const WritableContactGroupSchema = z
  .object({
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
  .meta({ ref: 'WritableContactGroup' })

export type WritableContactGroup = z.infer<typeof WritableContactGroupSchema>

export const WritableCreateAvailableVLANSchema = z
  .object({
    custom_fields: z.object({}).default({}).exactOptional(),
    description: z.string().max(200).exactOptional(),
    name: z.string().min(1).max(64),
    role: z.int().nullable().exactOptional(),
    site: z.int().nullable().exactOptional(),
    status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
    tags: z.array(NestedTagSchema).exactOptional(),
    tenant: z.int().nullable().exactOptional(),
  })
  .meta({ ref: 'WritableCreateAvailableVLAN' })

export type WritableCreateAvailableVLAN = z.infer<typeof WritableCreateAvailableVLANSchema>

export const WritableCustomFieldSchema = z
  .object({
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
        description:
          'Loose matches any instance of a given string; exact matches the entire field.',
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
  .meta({ ref: 'WritableCustomField' })

export type WritableCustomField = z.infer<typeof WritableCustomFieldSchema>

export const WritableDeviceBaySchema = z
  .object({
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
  .meta({ ref: 'WritableDeviceBay' })

export type WritableDeviceBay = z.infer<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableDeviceBayTemplate' })

export type WritableDeviceBayTemplate = z.infer<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceTypeSchema = z
  .object({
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
  .meta({ ref: 'WritableDeviceType' })

export type WritableDeviceType = z.infer<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = z
  .object({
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
  .meta({ ref: 'WritableDeviceWithConfigContext' })

export type WritableDeviceWithConfigContext = z.infer<typeof WritableDeviceWithConfigContextSchema>

export const WritableFHRPGroupAssignmentSchema = z
  .object({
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
  .meta({ ref: 'WritableFHRPGroupAssignment' })

export type WritableFHRPGroupAssignment = z.infer<typeof WritableFHRPGroupAssignmentSchema>

export const WritableFrontPortSchema = z
  .object({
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
  .meta({ ref: 'WritableFrontPort' })

export type WritableFrontPort = z.infer<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableFrontPortTemplate' })

export type WritableFrontPortTemplate = z.infer<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = z
  .object({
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
  .meta({ ref: 'WritableIPAddress' })

export type WritableIPAddress = z.infer<typeof WritableIPAddressSchema>

export const WritableIPRangeSchema = z
  .object({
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
  .meta({ ref: 'WritableIPRange' })

export type WritableIPRange = z.infer<typeof WritableIPRangeSchema>

export const WritableInterfaceSchema = z
  .object({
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
  .meta({ ref: 'WritableInterface' })

export type WritableInterface = z.infer<typeof WritableInterfaceSchema>

export const WritableInterfaceTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableInterfaceTemplate' })

export type WritableInterfaceTemplate = z.infer<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = z
  .object({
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
  .meta({ ref: 'WritableInventoryItem' })

export type WritableInventoryItem = z.infer<typeof WritableInventoryItemSchema>

export const WritableInventoryItemTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableInventoryItemTemplate' })

export type WritableInventoryItemTemplate = z.infer<typeof WritableInventoryItemTemplateSchema>

export const WritableJournalEntrySchema = z
  .object({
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
  .meta({ ref: 'WritableJournalEntry' })

export type WritableJournalEntry = z.infer<typeof WritableJournalEntrySchema>

export const WritableL2VPNSchema = z
  .object({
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
    identifier: z
      .int()
      .min(-9223372036854776000)
      .max(9223372036854776000)
      .nullable()
      .exactOptional(),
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
  .meta({ ref: 'WritableL2VPN' })

export type WritableL2VPN = z.infer<typeof WritableL2VPNSchema>

export const WritableL2VPNTerminationSchema = z
  .object({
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
  .meta({ ref: 'WritableL2VPNTermination' })

export type WritableL2VPNTermination = z.infer<typeof WritableL2VPNTerminationSchema>

export const WritableLocationSchema = z
  .object({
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
  .meta({ ref: 'WritableLocation' })

export type WritableLocation = z.infer<typeof WritableLocationSchema>

export const WritableModuleSchema = z
  .object({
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
  .meta({ ref: 'WritableModule' })

export type WritableModule = z.infer<typeof WritableModuleSchema>

export const WritableModuleBaySchema = z
  .object({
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
  .meta({ ref: 'WritableModuleBay' })

export type WritableModuleBay = z.infer<typeof WritableModuleBaySchema>

export const WritableModuleBayTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableModuleBayTemplate' })

export type WritableModuleBayTemplate = z.infer<typeof WritableModuleBayTemplateSchema>

export const WritableModuleTypeSchema = z
  .object({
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
  .meta({ ref: 'WritableModuleType' })

export type WritableModuleType = z.infer<typeof WritableModuleTypeSchema>

export const WritableObjectPermissionSchema = z
  .object({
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
  .meta({ ref: 'WritableObjectPermission' })

export type WritableObjectPermission = z.infer<typeof WritableObjectPermissionSchema>

export const WritablePlatformSchema = z
  .object({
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
  .meta({ ref: 'WritablePlatform' })

export type WritablePlatform = z.infer<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = z
  .object({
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
  .meta({ ref: 'WritablePowerFeed' })

export type WritablePowerFeed = z.infer<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = z
  .object({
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
  .meta({ ref: 'WritablePowerOutlet' })

export type WritablePowerOutlet = z.infer<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritablePowerOutletTemplate' })

export type WritablePowerOutletTemplate = z.infer<typeof WritablePowerOutletTemplateSchema>

export const WritablePowerPanelSchema = z
  .object({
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
  .meta({ ref: 'WritablePowerPanel' })

export type WritablePowerPanel = z.infer<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = z
  .object({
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
  .meta({ ref: 'WritablePowerPortTemplate' })

export type WritablePowerPortTemplate = z.infer<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = z
  .object({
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
  .meta({ ref: 'WritablePrefix' })

export type WritablePrefix = z.infer<typeof WritablePrefixSchema>

export const WritableProviderSchema = z
  .object({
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
  .meta({ ref: 'WritableProvider' })

export type WritableProvider = z.infer<typeof WritableProviderSchema>

export const WritableProviderNetworkSchema = z
  .object({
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
  .meta({ ref: 'WritableProviderNetwork' })

export type WritableProviderNetwork = z.infer<typeof WritableProviderNetworkSchema>

export const WritableRackSchema = z
  .object({
    asset_tag: z
      .string()
      .max(50)
      .nullable()
      .meta({ description: 'A unique tag used to identify this rack' })
      .exactOptional(),
    comments: z.string().exactOptional(),
    created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
    custom_fields: z.object({}).default({}).exactOptional(),
    desc_units: z
      .boolean()
      .meta({ description: 'Units are numbered top-to-bottom' })
      .exactOptional(),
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
  .meta({ ref: 'WritableRack' })

export type WritableRack = z.infer<typeof WritableRackSchema>

export const WritableRackReservationSchema = z
  .object({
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
  .meta({ ref: 'WritableRackReservation' })

export type WritableRackReservation = z.infer<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = z
  .object({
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
  .meta({ ref: 'WritableRearPort' })

export type WritableRearPort = z.infer<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableRearPortTemplate' })

export type WritableRearPortTemplate = z.infer<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = z
  .object({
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
  .meta({ ref: 'WritableRegion' })

export type WritableRegion = z.infer<typeof WritableRegionSchema>

export const WritableRouteTargetSchema = z
  .object({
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
  .meta({ ref: 'WritableRouteTarget' })

export type WritableRouteTarget = z.infer<typeof WritableRouteTargetSchema>

export const WritableServiceSchema = z
  .object({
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
  .meta({ ref: 'WritableService' })

export type WritableService = z.infer<typeof WritableServiceSchema>

export const WritableServiceTemplateSchema = z
  .object({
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
  .meta({ ref: 'WritableServiceTemplate' })

export type WritableServiceTemplate = z.infer<typeof WritableServiceTemplateSchema>

export const WritableSiteSchema = z
  .object({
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
  .meta({ ref: 'WritableSite' })

export type WritableSite = z.infer<typeof WritableSiteSchema>

export const WritableSiteGroupSchema = z
  .object({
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
  .meta({ ref: 'WritableSiteGroup' })

export type WritableSiteGroup = z.infer<typeof WritableSiteGroupSchema>

export const WritableTenantSchema = z
  .object({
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
  .meta({ ref: 'WritableTenant' })

export type WritableTenant = z.infer<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = z
  .object({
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
  .meta({ ref: 'WritableTenantGroup' })

export type WritableTenantGroup = z.infer<typeof WritableTenantGroupSchema>

export const WritableTokenSchema = z
  .object({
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
  .meta({ ref: 'WritableToken' })

export type WritableToken = z.infer<typeof WritableTokenSchema>

export const WritableUserSchema = z
  .object({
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
  .meta({ ref: 'WritableUser' })

export type WritableUser = z.infer<typeof WritableUserSchema>

export const WritableVLANSchema = z
  .object({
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
  .meta({ ref: 'WritableVLAN' })

export type WritableVLAN = z.infer<typeof WritableVLANSchema>

export const WritableVMInterfaceSchema = z
  .object({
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
  .meta({ ref: 'WritableVMInterface' })

export type WritableVMInterface = z.infer<typeof WritableVMInterfaceSchema>

export const WritableVRFSchema = z
  .object({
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
  .meta({ ref: 'WritableVRF' })

export type WritableVRF = z.infer<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = z
  .object({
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
  .meta({ ref: 'WritableVirtualChassis' })

export type WritableVirtualChassis = z.infer<typeof WritableVirtualChassisSchema>

export const WritableVirtualDeviceContextSchema = z
  .object({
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
  .meta({ ref: 'WritableVirtualDeviceContext' })

export type WritableVirtualDeviceContext = z.infer<typeof WritableVirtualDeviceContextSchema>

export const WritableVirtualMachineWithConfigContextSchema = z
  .object({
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
  .meta({ ref: 'WritableVirtualMachineWithConfigContext' })

export type WritableVirtualMachineWithConfigContext = z.infer<
  typeof WritableVirtualMachineWithConfigContextSchema
>

export const WritableWirelessLANSchema = z
  .object({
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
  .meta({ ref: 'WritableWirelessLAN' })

export type WritableWirelessLAN = z.infer<typeof WritableWirelessLANSchema>

export const WritableWirelessLANGroupSchema = z
  .object({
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
  .meta({ ref: 'WritableWirelessLANGroup' })

export type WritableWirelessLANGroup = z.infer<typeof WritableWirelessLANGroupSchema>

export const WritableWirelessLinkSchema = z
  .object({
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
  .meta({ ref: 'WritableWirelessLink' })

export type WritableWirelessLink = z.infer<typeof WritableWirelessLinkSchema>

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
