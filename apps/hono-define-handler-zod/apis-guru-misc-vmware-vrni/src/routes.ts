import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AllEntityTypeSchema = z.enum([
  'Group',
  'BaseSecurityGroup',
  'BaseEvent',
  'BaseVirtualMachine',
  'BaseFirewallRule',
  'BaseIPSet',
  'BaseL2Network',
  'BaseFirewall',
  'BaseService',
  'BaseServiceGroup',
  'BaseVnic',
  'VirtualMachine',
  'EC2Instance',
  'Host',
  'Vnic',
  'Vmknic',
  'VxlanLayer2Network',
  'VlanL2Network',
  'Cluster',
  'SecurityTag',
  'ResourcePool',
  'NSXIPSet',
  'EC2IPSet',
  'NSXSecurityGroup',
  'EC2SecurityGroup',
  'Flow',
  'ProblemEvent',
  'Application',
  'Tier',
  'NSXFirewallRule',
  'EC2SGFirewallRule',
  'NSXRedirectRule',
  'VCenterManager',
  'NSXVManager',
  'BaseManager',
  'BaseNSXManager',
  'NSXService',
  'EC2Service',
  'VPC',
  'NSXDistributedFirewall',
  'EC2Firewall',
  'NSXServiceGroup',
  'DistributedVirtualSwitch',
  'DistributedVirtualPortgroup',
  'VCDatacenter',
  'Datastore',
  'Folder',
])

export type AllEntityType = z.infer<typeof AllEntityTypeSchema>

export const ErrorDetailSchema = z.object({
  code: z.int32().exactOptional(),
  message: z.string().exactOptional(),
  target: z.array(z.string()).exactOptional(),
})

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ApiErrorSchema = z.object({
  code: z.int32().exactOptional(),
  details: z.array(ErrorDetailSchema).exactOptional(),
  message: z.string().exactOptional(),
})

export type ApiError = z.infer<typeof ApiErrorSchema>

export const EntityTypeSchema = z.enum([
  'VirtualMachine',
  'EC2Instance',
  'Host',
  'Vnic',
  'Vmknic',
  'VxlanLayer2Network',
  'VlanL2Network',
  'Cluster',
  'SecurityTag',
  'ResourcePool',
  'NSXIPSet',
  'EC2IPSet',
  'NSXSecurityGroup',
  'EC2SecurityGroup',
  'Flow',
  'ProblemEvent',
  'Application',
  'Tier',
  'NSXFirewallRule',
  'EC2SGFirewallRule',
  'NSXRedirectRule',
  'VCenterManager',
  'NSXVManager',
  'NSXService',
  'EC2Service',
  'VPC',
  'NSXDistributedFirewall',
  'EC2Firewall',
  'NSXServiceGroup',
  'DistributedVirtualSwitch',
  'DistributedVirtualPortgroup',
  'VCDatacenter',
  'Datastore',
  'Folder',
])

export type EntityType = z.infer<typeof EntityTypeSchema>

export const BaseEntitySchema = z.object({
  entity_id: z.string().exactOptional(),
  entity_type: EntityTypeSchema.exactOptional(),
  name: z.string().exactOptional(),
})

export type BaseEntity = z.infer<typeof BaseEntitySchema>

export const ApplicationSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    create_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    created_by: z.string().exactOptional(),
    last_modified_by: z.string().exactOptional(),
    last_modified_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  }),
)

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationRequestSchema = z.object({ name: z.string().exactOptional() })

export type ApplicationRequest = z.infer<typeof ApplicationRequestSchema>

export const DataSourceTypeSchema = z.enum([
  'CiscoSwitchDataSource',
  'DellSwitchDataSource',
  'AristaSwitchDataSource',
  'BrocadeSwitchDataSource',
  'JuniperSwitchDataSource',
  'VCenterDataSource',
  'NSXVManagerDataSource',
  'UCSManagerDataSource',
  'HPVCManagerDataSource',
  'HPOneViewDataSource',
  'PanFirewallDataSource',
  'CheckpointFirewallDataSource',
])

export type DataSourceType = z.infer<typeof DataSourceTypeSchema>

export const BaseDataSourceSchema = z.object({
  enabled: z.boolean().default(true).exactOptional(),
  entity_id: z.string().exactOptional(),
  entity_type: DataSourceTypeSchema.exactOptional(),
  fqdn: z
    .string()
    .meta({ examples: ['your.domain.com'] })
    .exactOptional(),
  ip: z
    .string()
    .meta({ examples: ['192.168.10.1'] })
    .exactOptional(),
  nickname: z
    .string()
    .meta({ examples: ['vc1'] })
    .exactOptional(),
  notes: z.string().exactOptional(),
  proxy_id: z
    .string()
    .meta({
      description: 'proxy vm which should register this vcenter',
      examples: ['1000:104:12313412'],
    })
    .exactOptional(),
})

export type BaseDataSource = z.infer<typeof BaseDataSourceSchema>

export const PasswordCredentialsSchema = z.object({ password: z.string(), username: z.string() })

export type PasswordCredentials = z.infer<typeof PasswordCredentialsSchema>

export const SwitchDataSourceSchema = z.intersection(
  BaseDataSourceSchema,
  z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
)

export type SwitchDataSource = z.infer<typeof SwitchDataSourceSchema>

export const AristaSwitchDataSourceSchema = SwitchDataSourceSchema

export type AristaSwitchDataSource = z.infer<typeof AristaSwitchDataSourceSchema>

export const BaseDataSourceRequestSchema = z.object({
  enabled: z.boolean().default(true).exactOptional(),
  fqdn: z
    .string()
    .meta({ examples: ['your.domain.com'] })
    .exactOptional(),
  ip: z
    .string()
    .meta({ examples: ['192.168.10.1'] })
    .exactOptional(),
  nickname: z.string().meta({ examples: ['vc1'] }),
  notes: z.string().exactOptional(),
  proxy_id: z
    .string()
    .meta({
      description: 'proxy vm which should register this vcenter',
      examples: ['1000:104:12313412'],
    }),
})

export type BaseDataSourceRequest = z.infer<typeof BaseDataSourceRequestSchema>

export const SwitchDataSourceRequestSchema = z.intersection(
  BaseDataSourceRequestSchema,
  z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
)

export type SwitchDataSourceRequest = z.infer<typeof SwitchDataSourceRequestSchema>

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type AristaSwitchDataSourceRequest = z.infer<typeof AristaSwitchDataSourceRequestSchema>

export const ReferenceSchema = z.object({
  entity_id: z.string().exactOptional(),
  entity_type: EntityTypeSchema.exactOptional(),
})

export type Reference = z.infer<typeof ReferenceSchema>

export const BaseEventSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    admin_state: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
    anchor_entities: z.array(ReferenceSchema).exactOptional(),
    archived: z.boolean().exactOptional(),
    event_tags: z.array(z.string()).exactOptional(),
    event_time_epoch_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    message: z.string().exactOptional(),
    related_entities: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type BaseEvent = z.infer<typeof BaseEventSchema>

export const RuleSetSchema = z.object({
  firewall: ReferenceSchema.exactOptional(),
  rule_set_type: z.enum(['NSX_STANDARD', 'NSX_REDIRECT', 'AWS_STANDARD']).exactOptional(),
  rules: z.array(ReferenceSchema).exactOptional(),
})

export type RuleSet = z.infer<typeof RuleSetSchema>

export const BaseFirewallSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    exclusions: z.array(ReferenceSchema).exactOptional(),
    firewall_rules: z.array(RuleSetSchema).exactOptional(),
  }),
)

export type BaseFirewall = z.infer<typeof BaseFirewallSchema>

export const FirewallActionSchema = z.enum([
  'ALLOW',
  'ACCEPT',
  'DENY',
  'DROP',
  'REJECT',
  'REDIRECT',
  'DO_NOT_REDIRECT',
])

export type FirewallAction = z.infer<typeof FirewallActionSchema>

export const PortRangeSchema = z.object({
  display: z.string().exactOptional(),
  end: z.int32().exactOptional(),
  iana_name: z.string().exactOptional(),
  iana_port_display: z.string().exactOptional(),
  start: z.int32().exactOptional(),
})

export type PortRange = z.infer<typeof PortRangeSchema>

export const BaseFirewallRuleSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    action: FirewallActionSchema.exactOptional(),
    destination_any: z.boolean().exactOptional(),
    destination_inversion: z.boolean().exactOptional(),
    destinations: z.array(ReferenceSchema).exactOptional(),
    disabled: z.boolean().exactOptional(),
    port_ranges: z.array(PortRangeSchema).exactOptional(),
    rule_id: z.string().exactOptional(),
    section_id: z.string().exactOptional(),
    section_name: z.string().exactOptional(),
    sequence_number: z.int().exactOptional(),
    service_any: z.boolean().exactOptional(),
    services: z.array(ReferenceSchema).exactOptional(),
    source_any: z.boolean().exactOptional(),
    source_inversion: z.boolean().exactOptional(),
    sources: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type BaseFirewallRule = z.infer<typeof BaseFirewallRuleSchema>

export const IpV4AddressSchema = z.object({
  ip_address: z.string().exactOptional(),
  netmask: z.string().exactOptional(),
  network_address: z.string().exactOptional(),
})

export type IpV4Address = z.infer<typeof IpV4AddressSchema>

export const IpNumericRangeSchema = z.object({
  end: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  start: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type IpNumericRange = z.infer<typeof IpNumericRangeSchema>

export const IpAddressRangeSchema = z.object({
  end_ip: z.string().exactOptional(),
  start_ip: z.string().exactOptional(),
})

export type IpAddressRange = z.infer<typeof IpAddressRangeSchema>

export const BaseIPSetSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    direct_destination_rules: z.array(RuleSetSchema).exactOptional(),
    direct_source_rules: z.array(RuleSetSchema).exactOptional(),
    indirect_destination_rules: z.array(RuleSetSchema).exactOptional(),
    indirect_source_rules: z.array(RuleSetSchema).exactOptional(),
    ip_addresses: z.array(IpV4AddressSchema).exactOptional(),
    ip_numeric_ranges: z.array(IpNumericRangeSchema).exactOptional(),
    ip_ranges: z.array(IpAddressRangeSchema).exactOptional(),
    parent_security_groups: z.array(ReferenceSchema).exactOptional(),
    translated_vm_count: z.int32().exactOptional(),
    vendor: z.string().exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type BaseIPSet = z.infer<typeof BaseIPSetSchema>

export const BaseL2NetworkSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    gateways: z.array(z.string()).exactOptional(),
    network_addresses: z.array(z.string()).exactOptional(),
  }),
)

export type BaseL2Network = z.infer<typeof BaseL2NetworkSchema>

export const BaseManagerSchema = BaseEntitySchema

export type BaseManager = z.infer<typeof BaseManagerSchema>

export const BaseNSXManagerSchema = BaseManagerSchema

export type BaseNSXManager = z.infer<typeof BaseNSXManagerSchema>

export const GroupSchema = z.intersection(
  BaseEntitySchema,
  z.object({ members: z.array(ReferenceSchema).exactOptional() }),
)

export type Group = z.infer<typeof GroupSchema>

export const BaseSecurityGroupSchema = z.intersection(
  GroupSchema,
  z.object({
    direct_destination_rules: z.array(RuleSetSchema).exactOptional(),
    direct_members: z.array(ReferenceSchema).exactOptional(),
    direct_source_rules: z.array(RuleSetSchema).exactOptional(),
    excluded_members: z.array(ReferenceSchema).exactOptional(),
    indirect_destination_rules: z.array(RuleSetSchema).exactOptional(),
    indirect_source_rules: z.array(RuleSetSchema).exactOptional(),
    members: z.array(ReferenceSchema).exactOptional(),
    parents: z.array(ReferenceSchema).exactOptional(),
    translated_vm_count: z.int().exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type BaseSecurityGroup = z.infer<typeof BaseSecurityGroupSchema>

export const BaseServiceSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    port_ranges: z.array(PortRangeSchema).exactOptional(),
    protocol: z.string().exactOptional(),
  }),
)

export type BaseService = z.infer<typeof BaseServiceSchema>

export const BaseServiceGroupSchema = GroupSchema

export type BaseServiceGroup = z.infer<typeof BaseServiceGroupSchema>

export const BaseVirtualMachineSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    default_gateway: z.string().exactOptional(),
    destination_firewall_rules: z.array(RuleSetSchema).exactOptional(),
    ip_addresses: z.array(IpV4AddressSchema).exactOptional(),
    ip_sets: z.array(ReferenceSchema).exactOptional(),
    security_groups: z.array(ReferenceSchema).exactOptional(),
    source_firewall_rules: z.array(RuleSetSchema).exactOptional(),
    vnics: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type BaseVirtualMachine = z.infer<typeof BaseVirtualMachineSchema>

export const VlanSchema = z.object({ begin: z.int().exactOptional(), end: z.int().exactOptional() })

export type Vlan = z.infer<typeof VlanSchema>

export const BaseVnicSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    ip_addresses: z.array(IpV4AddressSchema).exactOptional(),
    layer2_network: ReferenceSchema.exactOptional(),
    vlan: VlanSchema.exactOptional(),
    vm: ReferenceSchema.exactOptional(),
  }),
)

export type BaseVnic = z.infer<typeof BaseVnicSchema>

export const BrocadeSwitchDataSourceSchema = SwitchDataSourceSchema

export type BrocadeSwitchDataSource = z.infer<typeof BrocadeSwitchDataSourceSchema>

export const BrocadeSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type BrocadeSwitchDataSourceRequest = z.infer<typeof BrocadeSwitchDataSourceRequestSchema>

export const CheckpointFirewallDataSourceSchema = SwitchDataSourceSchema

export type CheckpointFirewallDataSource = z.infer<typeof CheckpointFirewallDataSourceSchema>

export const CheckpointFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type CheckpointFirewallDataSourceRequest = z.infer<
  typeof CheckpointFirewallDataSourceRequestSchema
>

export const CiscoSwitchTypeSchema = z.enum([
  'CATALYST_3000',
  'CATALYST_4500',
  'CATALYST_6500',
  'NEXUS_5K',
  'NEXUS_7K',
  'NEXUS_9K',
])

export type CiscoSwitchType = z.infer<typeof CiscoSwitchTypeSchema>

export const CiscoSwitchDataSourceSchema = z.intersection(
  SwitchDataSourceSchema,
  z.object({ switch_type: CiscoSwitchTypeSchema.exactOptional() }),
)

export type CiscoSwitchDataSource = z.infer<typeof CiscoSwitchDataSourceSchema>

export const CiscoSwitchDataSourceRequestSchema = z.intersection(
  SwitchDataSourceRequestSchema,
  z.object({ switch_type: CiscoSwitchTypeSchema.exactOptional() }),
)

export type CiscoSwitchDataSourceRequest = z.infer<typeof CiscoSwitchDataSourceRequestSchema>

export const ClusterSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    nsx_manager: ReferenceSchema.exactOptional(),
    num_cpu_cores: z.int32().exactOptional(),
    num_datastores: z.int32().exactOptional(),
    num_hosts: z.int32().exactOptional(),
    total_cpus: z.int32().exactOptional(),
    total_memory: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type Cluster = z.infer<typeof ClusterSchema>

export const DataSourceEntityIdSchema = z.object({
  entity_id: z
    .string()
    .meta({ description: 'Entity Identifier', examples: ['1000:104:12213212'] })
    .exactOptional(),
  entity_type: DataSourceTypeSchema.exactOptional(),
})

export type DataSourceEntityId = z.infer<typeof DataSourceEntityIdSchema>

export const DataSourceListResponseSchema = z.object({
  results: z.array(DataSourceEntityIdSchema).exactOptional(),
  total_count: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type DataSourceListResponse = z.infer<typeof DataSourceListResponseSchema>

export const DatasourceHealthSchema = z
  .object({
    health_error_code: z.string().exactOptional(),
    health_message: z.string().exactOptional(),
    health_status: z.enum(['HEALTHY', 'HEALTHY_WITH_WARNINGS', 'UNHEALTHY']).exactOptional(),
  })
  .meta({ description: 'Datasource Health state' })

export type DatasourceHealth = z.infer<typeof DatasourceHealthSchema>

export const DatastoreSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type Datastore = z.infer<typeof DatastoreSchema>

export const DellSwitchTypeSchema = z.enum([
  'FORCE_10_MXL_10',
  'POWERCONNECT_8024',
  'S4048',
  'Z9100',
  'S6000',
])

export type DellSwitchType = z.infer<typeof DellSwitchTypeSchema>

export const DellSwitchDataSourceSchema = z.intersection(
  SwitchDataSourceSchema,
  z.object({ switch_type: DellSwitchTypeSchema.exactOptional() }),
)

export type DellSwitchDataSource = z.infer<typeof DellSwitchDataSourceSchema>

export const DellSwitchDataSourceRequestSchema = z.intersection(
  SwitchDataSourceRequestSchema,
  z.object({ switch_type: DellSwitchTypeSchema.exactOptional() }),
)

export type DellSwitchDataSourceRequest = z.infer<typeof DellSwitchDataSourceRequestSchema>

export const DistributedVirtualPortgroupSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    distributed_virtual_switch: ReferenceSchema.exactOptional(),
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type DistributedVirtualPortgroup = z.infer<typeof DistributedVirtualPortgroupSchema>

export const DistributedVirtualSwitchSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    hosts: z.array(ReferenceSchema).exactOptional(),
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type DistributedVirtualSwitch = z.infer<typeof DistributedVirtualSwitchSchema>

export const DomainSchema = z.object({
  domain_type: z
    .enum(['LDAP', 'LOCAL'])
    .meta({ examples: ['LDAP'] })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'domain value, not required for LOCAL domain', examples: ['example.com'] })
    .exactOptional(),
})

export type Domain = z.infer<typeof DomainSchema>

export const EC2FirewallSchema = BaseFirewallSchema

export type EC2Firewall = z.infer<typeof EC2FirewallSchema>

export const EC2FirewallDirectionSchema = z.enum(['INBOUND', 'OUTBOUND'])

export type EC2FirewallDirection = z.infer<typeof EC2FirewallDirectionSchema>

export const EC2IPSetSchema = BaseIPSetSchema

export type EC2IPSet = z.infer<typeof EC2IPSetSchema>

export const EC2InstanceSchema = z.intersection(
  BaseVirtualMachineSchema,
  z.object({ region: z.string().exactOptional(), vpc: ReferenceSchema.exactOptional() }),
)

export type EC2Instance = z.infer<typeof EC2InstanceSchema>

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export type EC2NetworkInterface = z.infer<typeof EC2NetworkInterfaceSchema>

export const EC2SGFirewallRuleSchema = z.intersection(
  BaseFirewallRuleSchema,
  z.object({
    direction: EC2FirewallDirectionSchema.exactOptional(),
    owner_security_group: ReferenceSchema.exactOptional(),
    vpc: ReferenceSchema.exactOptional(),
  }),
)

export type EC2SGFirewallRule = z.infer<typeof EC2SGFirewallRuleSchema>

export const EC2SecurityGroupSchema = z.intersection(
  BaseSecurityGroupSchema,
  z.object({ region: z.string().exactOptional(), vpc: ReferenceSchema.exactOptional() }),
)

export type EC2SecurityGroup = z.infer<typeof EC2SecurityGroupSchema>

export const EC2ServiceSchema = BaseServiceSchema

export type EC2Service = z.infer<typeof EC2ServiceSchema>

export const EntityIdSchema = z.object({
  entity_id: z
    .string()
    .meta({ description: 'Entity Identifier', examples: ['1000:104:12213212'] })
    .exactOptional(),
  entity_type: EntityTypeSchema.exactOptional(),
})

export type EntityId = z.infer<typeof EntityIdSchema>

export const EntityIdWithTimeSchema = z.object({
  entity_id: z.string().meta({ description: 'Entity Identifier' }).exactOptional(),
  entity_type: EntityTypeSchema.exactOptional(),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type EntityIdWithTime = z.infer<typeof EntityIdWithTimeSchema>

export const EntityNameSchema = z.intersection(
  EntityIdWithTimeSchema,
  z.object({ name: z.string().exactOptional() }),
)

export type EntityName = z.infer<typeof EntityNameSchema>

export const FirewallDirectionSchema = z.enum(['IN', 'OUT', 'INOUT'])

export type FirewallDirection = z.infer<typeof FirewallDirectionSchema>

export const FlowTagSchema = z.enum([
  'TAG_TRAFFIC_TYPE_UNKNOWN',
  'TAG_INTERNET_TRAFFIC',
  'TAG_EAST_WEST_TRAFFIC',
  'TAG_VM_VM_TRAFFIC',
  'TAG_VM_PHY_TRAFFIC',
  'TAG_PHY_PHY_TRAFFIC',
  'TAG_SRC_IP_VMKNIC',
  'TAG_DST_IP_VMKNIC',
  'TAG_SRC_IP_VM',
  'TAG_DST_IP_VM',
  'TAG_SRC_IP_INTERNET',
  'TAG_DST_IP_INTERNET',
  'TAG_SRC_IP_PHYSICAL',
  'TAG_DST_IP_PHYSICAL',
  'TAG_SAME_HOST',
  'TAG_DIFF_HOST',
  'TAG_SHARED_SERVICE',
  'TAG_NOT_SHARED_SERVICE',
  'TAG_NETWORK_SWITCHED',
  'TAG_NETWORK_ROUTED',
  'TAG_NETWORK_UNKNOWN',
  'TAG_SRC_IP_VTEP',
  'TAG_DST_IP_VTEP',
  'TAG_UNICAST',
  'TAG_BROADCAST',
  'TAG_MULTICAST',
  'TAG_SRC_IP_LINK_LOCAL',
  'TAG_DST_IP_LINK_LOCAL',
  'TAG_SRC_IP_CLASS_E',
  'TAG_DST_IP_CLASS_E',
  'TAG_SRC_IP_CLASS_A_RESERVED',
  'TAG_DST_IP_CLASS_A_RESERVED',
  'TAG_INVALID_IP_PACKETS',
  'TAG_NOT_ANALYZED',
  'TAG_GENERIC_INTERNET_SRC_IP',
  'TAG_SNAT_DNAT_FLOW',
  'TAG_MULTINICS',
  'TAG_SRC_VC',
  'TAG_DST_VC',
  'TAG_SRC_AWS',
  'TAG_DST_AWS',
  'TAG_WITHIN_DC',
  'TAG_DIFF_DC',
  'TAG_WITHIN_VPC',
  'TAG_DIFF_VPC',
])

export type FlowTag = z.infer<typeof FlowTagSchema>

export const ProtocolSchema = z.enum(['TCP', 'UDP', 'OTHER'])

export type Protocol = z.infer<typeof ProtocolSchema>

export const FlowTrafficTypeSchema = z.enum(['INTERNET_TRAFFIC', 'EAST_WEST_TRAFFIC'])

export type FlowTrafficType = z.infer<typeof FlowTrafficTypeSchema>

export const FlowSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    destination_cluster: ReferenceSchema.exactOptional(),
    destination_datacenter: ReferenceSchema.exactOptional(),
    destination_folders: z.array(ReferenceSchema).exactOptional(),
    destination_host: ReferenceSchema.exactOptional(),
    destination_ip: IpV4AddressSchema.exactOptional(),
    destination_ip_sets: z.array(ReferenceSchema).exactOptional(),
    destination_l2_network: ReferenceSchema.exactOptional(),
    destination_resource_pool: ReferenceSchema.exactOptional(),
    destination_security_groups: z.array(ReferenceSchema).exactOptional(),
    destination_security_tags: z.array(ReferenceSchema).exactOptional(),
    destination_vm: ReferenceSchema.exactOptional(),
    destination_vm_tags: z.array(z.string()).exactOptional(),
    destination_vnic: ReferenceSchema.exactOptional(),
    destination_vpc: ReferenceSchema.exactOptional(),
    firewall_action: FirewallActionSchema.exactOptional(),
    flow_tag: z.array(FlowTagSchema).exactOptional(),
    port: PortRangeSchema.exactOptional(),
    protocol: ProtocolSchema.exactOptional(),
    source_cluster: ReferenceSchema.exactOptional(),
    source_datacenter: ReferenceSchema.exactOptional(),
    source_folders: z.array(ReferenceSchema).exactOptional(),
    source_host: ReferenceSchema.exactOptional(),
    source_ip: IpV4AddressSchema.exactOptional(),
    source_ip_sets: z.array(ReferenceSchema).exactOptional(),
    source_l2_network: ReferenceSchema.exactOptional(),
    source_resource_pool: ReferenceSchema.exactOptional(),
    source_security_groups: z.array(ReferenceSchema).exactOptional(),
    source_security_tags: z.array(ReferenceSchema).exactOptional(),
    source_vm: ReferenceSchema.exactOptional(),
    source_vm_tags: z.array(z.string()).exactOptional(),
    source_vnic: ReferenceSchema.exactOptional(),
    source_vpc: ReferenceSchema.exactOptional(),
    traffic_type: FlowTrafficTypeSchema.exactOptional(),
    within_host: z.boolean().exactOptional(),
  }),
)

export type Flow = z.infer<typeof FlowSchema>

export const FolderSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type Folder = z.infer<typeof FolderSchema>

export const IpAddressMembershipCriteriaSchema = z
  .object({ ip_addresses: z.array(z.string()).exactOptional() })
  .meta({ description: 'Ip Address membership definition' })

export type IpAddressMembershipCriteria = z.infer<typeof IpAddressMembershipCriteriaSchema>

export const SearchMembershipCriteriaSchema = z.object({
  entity_type: AllEntityTypeSchema.exactOptional(),
  filter: z.string().meta({ description: 'As defined in search end point' }).exactOptional(),
})

export type SearchMembershipCriteria = z.infer<typeof SearchMembershipCriteriaSchema>

export const GroupMembershipCriteriaSchema = z
  .object({
    ip_address_membership_criteria: IpAddressMembershipCriteriaSchema.exactOptional(),
    membership_type: z
      .enum(['SearchMembershipCriteria', 'IPAddressMembershipCriteria'])
      .exactOptional(),
    search_membership_criteria: SearchMembershipCriteriaSchema.exactOptional(),
  })
  .meta({ description: 'EntityType currently restricted to VirtualMachine' })

export type GroupMembershipCriteria = z.infer<typeof GroupMembershipCriteriaSchema>

export const HPOneViewManagerDataSourceSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSource = z.infer<typeof HPOneViewManagerDataSourceSchema>

export const HPOneViewManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceRequest = z.infer<
  typeof HPOneViewManagerDataSourceRequestSchema
>

export const HPVCManagerDataSourceSchema = SwitchDataSourceSchema

export type HPVCManagerDataSource = z.infer<typeof HPVCManagerDataSourceSchema>

export const HPVCManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceRequest = z.infer<typeof HPVCManagerDataSourceRequestSchema>

export const HostSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    cluster: ReferenceSchema.exactOptional(),
    connection_state: z.string().exactOptional(),
    datastores: z.array(ReferenceSchema).exactOptional(),
    maintenance_mode: z.string().exactOptional(),
    nsx_manager: ReferenceSchema.exactOptional(),
    service_tag: z.string().exactOptional(),
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
    vm_count: z.int32().exactOptional(),
    vmknics: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type Host = z.infer<typeof HostSchema>

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export type JuniperSwitchDataSource = z.infer<typeof JuniperSwitchDataSourceSchema>

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type JuniperSwitchDataSourceRequest = z.infer<typeof JuniperSwitchDataSourceRequestSchema>

export const MetaEntityTypeSchema = z.enum([
  'Group',
  'BaseSecurityGroup',
  'BaseEvent',
  'BaseVirtualMachine',
  'BaseFirewallRule',
  'BaseIPSet',
  'BaseL2Network',
  'BaseManager',
  'BaseNSXManager',
  'BaseFirewall',
  'BaseService',
  'BaseServiceGroup',
  'BaseVnic',
])

export type MetaEntityType = z.infer<typeof MetaEntityTypeSchema>

export const MicroSecGroupSchema = z.object({ entity: ReferenceSchema.exactOptional() })

export type MicroSecGroup = z.infer<typeof MicroSecGroupSchema>

export const NSXControllerDataCollectionSchema = z.object({
  controller_password: z.string().exactOptional(),
  enabled: z.boolean().default(false).exactOptional(),
})

export type NSXControllerDataCollection = z.infer<typeof NSXControllerDataCollectionSchema>

export const NSXDistributedFirewallSchema = z.intersection(
  BaseFirewallSchema,
  z.object({ vendor_id: z.string().exactOptional() }),
)

export type NSXDistributedFirewall = z.infer<typeof NSXDistributedFirewallSchema>

export const ScopeEnumSchema = z.enum(['UNIVERSAL', 'GLOBAL'])

export type ScopeEnum = z.infer<typeof ScopeEnumSchema>

export const NSXFirewallRuleSchema = z.intersection(
  BaseFirewallRuleSchema,
  z.object({
    direction: FirewallDirectionSchema.exactOptional(),
    logging_enabled: z.boolean().exactOptional(),
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
  }),
)

export type NSXFirewallRule = z.infer<typeof NSXFirewallRuleSchema>

export const NSXIPSetSchema = z.intersection(
  BaseIPSetSchema,
  z.object({
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
  }),
)

export type NSXIPSet = z.infer<typeof NSXIPSetSchema>

export const NSXRedirectRuleSchema = z.intersection(
  BaseFirewallRuleSchema,
  z.object({
    direction: FirewallDirectionSchema.exactOptional(),
    logging_enabled: z.boolean().exactOptional(),
    service_profile: z.string().exactOptional(),
  }),
)

export type NSXRedirectRule = z.infer<typeof NSXRedirectRuleSchema>

export const NSXSecurityGroupSchema = z.intersection(
  BaseSecurityGroupSchema,
  z.object({
    ip_sets: z.array(ReferenceSchema).exactOptional(),
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
    security_tags: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type NSXSecurityGroup = z.infer<typeof NSXSecurityGroupSchema>

export const NSXServiceSchema = z.intersection(
  BaseServiceSchema,
  z.object({
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type NSXService = z.infer<typeof NSXServiceSchema>

export const NSXServiceGroupSchema = z.intersection(
  BaseServiceGroupSchema,
  z.object({
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type NSXServiceGroup = z.infer<typeof NSXServiceGroupSchema>

export const NSXVManagerSchema = z.intersection(
  BaseNSXManagerSchema,
  z.object({
    fqdn: z.string().exactOptional(),
    ip_address: IpV4AddressSchema.exactOptional(),
    primary_nsx_manager: ReferenceSchema.exactOptional(),
    role: z.string().exactOptional(),
    version: z.string().exactOptional(),
    vm: ReferenceSchema.exactOptional(),
  }),
)

export type NSXVManager = z.infer<typeof NSXVManagerSchema>

export const NSXVManagerDataSourceSchema = z.intersection(
  BaseDataSourceSchema,
  z.object({
    central_cli_enabled: z.boolean().default(false).exactOptional(),
    credentials: PasswordCredentialsSchema.exactOptional(),
    ipfix_enabled: z.boolean().default(false).exactOptional(),
    vcenter_id: z
      .string()
      .meta({ description: 'Associated vcenter data source entity Id' })
      .exactOptional(),
  }),
)

export type NSXVManagerDataSource = z.infer<typeof NSXVManagerDataSourceSchema>

export const NSXVManagerDataSourceRequestSchema = z.intersection(
  BaseDataSourceRequestSchema,
  z.object({
    central_cli_enabled: z.boolean().default(false).exactOptional(),
    credentials: PasswordCredentialsSchema,
    ipfix_enabled: z.boolean().default(false).exactOptional(),
    vcenter_id: z.string().meta({ description: 'Associated vcenter data source entity Id' }),
  }),
)

export type NSXVManagerDataSourceRequest = z.infer<typeof NSXVManagerDataSourceRequestSchema>

export const NameRequestParamSchema = z.object({
  entity_id: z.string().exactOptional(),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type NameRequestParam = z.infer<typeof NameRequestParamSchema>

export const NamesRequestSchema = z.object({
  entities: z.array(NameRequestParamSchema).exactOptional(),
})

export type NamesRequest = z.infer<typeof NamesRequestSchema>

export const NamesResponseSchema = z.object({ entities: z.array(EntityNameSchema).exactOptional() })

export type NamesResponse = z.infer<typeof NamesResponseSchema>

export const NodeTypeSchema = z.literal('Node')

export type NodeType = z.infer<typeof NodeTypeSchema>

export const NodeSchema = z.object({
  entity_type: NodeTypeSchema.exactOptional(),
  id: z.string().exactOptional(),
  ip_address: z.string().exactOptional(),
  name: z.string().exactOptional(),
  node_id: z.string().exactOptional(),
  node_type: z.enum(['PROXY_VM', 'PLATFORM_VM']).exactOptional(),
})

export type Node = z.infer<typeof NodeSchema>

export const NodeIdSchema = z.object({
  entity_type: NodeTypeSchema.exactOptional(),
  id: z
    .string()
    .meta({ description: 'Entity Identifier', examples: ['1000:104:12213212'] })
    .exactOptional(),
})

export type NodeId = z.infer<typeof NodeIdSchema>

export const NodeListResultSchema = z.object({
  results: z.array(NodeIdSchema).exactOptional(),
  total_count: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type NodeListResult = z.infer<typeof NodeListResultSchema>

export const PagedListResponseSchema = z.object({
  cursor: z.string().exactOptional(),
  end_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  results: z.array(EntityIdSchema).exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total_count: z.int().exactOptional(),
})

export type PagedListResponse = z.infer<typeof PagedListResponseSchema>

export const PagedListResponseWithTimeSchema = z.object({
  cursor: z
    .string()
    .meta({ examples: ['ML12eu02=='] })
    .exactOptional(),
  end_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1504739809] })
    .exactOptional(),
  results: z.array(EntityIdWithTimeSchema).exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1504739809] })
    .exactOptional(),
  total_count: z
    .int()
    .meta({ examples: [100] })
    .exactOptional(),
})

export type PagedListResponseWithTime = z.infer<typeof PagedListResponseWithTimeSchema>

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export type PanFirewallDataSource = z.infer<typeof PanFirewallDataSourceSchema>

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type PanFirewallDataSourceRequest = z.infer<typeof PanFirewallDataSourceRequestSchema>

export const ProblemEventSchema = z.intersection(
  BaseEventSchema,
  z.object({
    event_close_time_epoch_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    severity: z.enum(['CRITICAL', 'MODERATE', 'WARNING', 'INFO']).exactOptional(),
  }),
)

export type ProblemEvent = z.infer<typeof ProblemEventSchema>

export const SimplePortRangeSchema = z.object({
  end: z.int32().exactOptional(),
  start: z.int32().exactOptional(),
})

export type SimplePortRange = z.infer<typeof SimplePortRangeSchema>

export const RecommendedRuleSchema = z.object({
  action: z.enum(['ALLOW', 'DROP']).exactOptional(),
  destinations: z.array(ReferenceSchema).exactOptional(),
  port_ranges: z.array(SimplePortRangeSchema).exactOptional(),
  protocols: z.array(z.string()).exactOptional(),
  sources: z.array(ReferenceSchema).exactOptional(),
})

export type RecommendedRule = z.infer<typeof RecommendedRuleSchema>

export const TimeRangeSchema = z.object({
  end_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const RecommendedRulesSchema = z.object({
  results: z.array(RecommendedRuleSchema).exactOptional(),
  time_range: TimeRangeSchema.exactOptional(),
})

export type RecommendedRules = z.infer<typeof RecommendedRulesSchema>

export const RecommendedRulesRequestSchema = z
  .object({
    group_1: MicroSecGroupSchema.exactOptional(),
    group_2: MicroSecGroupSchema.exactOptional(),
    time_range: TimeRangeSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        group_1: { entity: { entity_id: '10000:562:1904698621', entity_type: 'Tier' } },
        group_2: { entity: { entity_id: '10000:562:1780351215', entity_type: 'Tier' } },
      },
    ],
  })

export type RecommendedRulesRequest = z.infer<typeof RecommendedRulesRequestSchema>

export const ResourcePoolSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type ResourcePool = z.infer<typeof ResourcePoolSchema>

export const SNMP2cConfigSchema = z.object({ community_string: z.string().exactOptional() })

export type SNMP2cConfig = z.infer<typeof SNMP2cConfigSchema>

export const SNMP3ConfigSchema = z.object({
  authentication_password: z.string().exactOptional(),
  authentication_type: z.enum(['NO_AUTH', 'MD5', 'SHA']).exactOptional(),
  context_name: z.string().exactOptional(),
  privacy_password: z.string().exactOptional(),
  privacy_type: z
    .enum(['AES', 'DES', 'AES128', 'AES192', 'AES256', '3DES', 'NO_PRIV'])
    .exactOptional(),
  username: z.string().exactOptional(),
})

export type SNMP3Config = z.infer<typeof SNMP3ConfigSchema>

export const SNMPConfigSchema = z.object({
  config_snmp_2c: SNMP2cConfigSchema.exactOptional(),
  config_snmp_3: SNMP3ConfigSchema.exactOptional(),
  snmp_enabled: z.boolean().default(false).exactOptional(),
  snmp_version: z.enum(['v2c', 'v3']).exactOptional(),
})

export type SNMPConfig = z.infer<typeof SNMPConfigSchema>

export const SortByClauseSchema = z.object({
  field: z.string().exactOptional(),
  order: z.enum(['ASC', 'DESC']).exactOptional(),
})

export type SortByClause = z.infer<typeof SortByClauseSchema>

export const SearchRequestSchema = z.object({
  cursor: z.string().exactOptional(),
  entity_type: AllEntityTypeSchema.exactOptional(),
  filter: z.string().meta({ description: 'query filter' }).exactOptional(),
  size: z.int32().exactOptional(),
  sort_by: SortByClauseSchema.exactOptional(),
  time_range: TimeRangeSchema.exactOptional(),
})

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const SecurityTagSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    description: z.string().exactOptional(),
    direct_security_groups: z.array(ReferenceSchema).exactOptional(),
    nsx_manager: ReferenceSchema.exactOptional(),
    security_groups: z.array(ReferenceSchema).exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type SecurityTag = z.infer<typeof SecurityTagSchema>

export const SimpleListResponseSchema = z.object({
  results: z.array(EntityIdSchema).exactOptional(),
  total_count: z.int().exactOptional(),
})

export type SimpleListResponse = z.infer<typeof SimpleListResponseSchema>

export const TierSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    application: ReferenceSchema.exactOptional(),
    group_membership_criteria: z.array(GroupMembershipCriteriaSchema).exactOptional(),
  }),
)

export type Tier = z.infer<typeof TierSchema>

export const TierListResponseSchema = z.object({ results: z.array(TierSchema).exactOptional() })

export type TierListResponse = z.infer<typeof TierListResponseSchema>

export const TierRequestSchema = z
  .object({
    group_membership_criteria: z.array(GroupMembershipCriteriaSchema).exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        group_membership_criteria: [
          {
            membership_type: 'SearchMembershipCriteria',
            search_membership_criteria: {
              entity_type: 'VirtualMachine',
              filter: "security_groups.entity_id = '18230:82:604573173'",
            },
          },
        ],
        name: 'tier-1',
      },
    ],
  })

export type TierRequest = z.infer<typeof TierRequestSchema>

export const TokenSchema = z.object({
  expiry: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'expiry epoch time in secs.' })
    .exactOptional(),
  token: z.string().exactOptional(),
})

export type Token = z.infer<typeof TokenSchema>

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export type UCSManagerDataSource = z.infer<typeof UCSManagerDataSourceSchema>

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceRequest = z.infer<typeof UCSManagerDataSourceRequestSchema>

export const UserCredentialSchema = z.object({
  domain: DomainSchema.exactOptional(),
  password: z
    .string()
    .meta({ examples: ['password'] })
    .exactOptional(),
  username: z
    .string()
    .meta({ examples: ['admin@vrni.com'] })
    .exactOptional(),
})

export type UserCredential = z.infer<typeof UserCredentialSchema>

export const VCDatacenterSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type VCDatacenter = z.infer<typeof VCDatacenterSchema>

export const VCenterDataSourceSchema = z
  .intersection(
    BaseDataSourceSchema,
    z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
  )
  .meta({
    examples: [
      {
        credentials: { password: 'thePassword', username: 'admin@vsphere.local' },
        enabled: true,
        entity_type: 'VCenterDataSource',
        fqdn: 'go.vc.org',
        id: '1000:33:12890123',
        ip: '192.168.10.1',
        nickname: 'vc1',
        notes: 'VC 1',
        proxy_id: '1000:104:12313412',
      },
    ],
  })

export type VCenterDataSource = z.infer<typeof VCenterDataSourceSchema>

export const VCenterDataSourceRequestSchema = z.intersection(
  BaseDataSourceRequestSchema,
  z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
)

export type VCenterDataSourceRequest = z.infer<typeof VCenterDataSourceRequestSchema>

export const VCenterManagerSchema = z.intersection(
  BaseManagerSchema,
  z.object({
    fqdn: z.string().exactOptional(),
    ip_address: IpV4AddressSchema.exactOptional(),
    nsx_manager: ReferenceSchema.exactOptional(),
    vm: ReferenceSchema.exactOptional(),
  }),
)

export type VCenterManager = z.infer<typeof VCenterManagerSchema>

export const VPCSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    cidr_block: IpV4AddressSchema.exactOptional(),
    default_vpc: z.boolean().exactOptional(),
    last_synched_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    region: z.string().exactOptional(),
    state: z.string().exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type VPC = z.infer<typeof VPCSchema>

export const VersionResponseSchema = z.object({ api_version: z.string().exactOptional() })

export type VersionResponse = z.infer<typeof VersionResponseSchema>

export const VirtualMachineSchema = z.intersection(
  BaseVirtualMachineSchema,
  z.object({
    applied_to_destination_rules: z.array(RuleSetSchema).exactOptional(),
    applied_to_source_rules: z.array(RuleSetSchema).exactOptional(),
    cluster: ReferenceSchema.exactOptional(),
    datacenter: ReferenceSchema.exactOptional(),
    datastores: z.array(ReferenceSchema).exactOptional(),
    destination_inversion_rules: z.array(RuleSetSchema).exactOptional(),
    folders: z.array(ReferenceSchema).exactOptional(),
    host: ReferenceSchema.exactOptional(),
    layer2_networks: z.array(ReferenceSchema).exactOptional(),
    nsx_manager: ReferenceSchema.exactOptional(),
    resource_pool: ReferenceSchema.exactOptional(),
    security_tags: z.array(ReferenceSchema).exactOptional(),
    source_inversion_rules: z.array(RuleSetSchema).exactOptional(),
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
    vlans: z.array(VlanSchema).exactOptional(),
  }),
)

export type VirtualMachine = z.infer<typeof VirtualMachineSchema>

export const VlanL2NetworkSchema = z.intersection(
  BaseL2NetworkSchema,
  z.object({
    distributed_virtual_portgroups: z.array(ReferenceSchema).exactOptional(),
    distributed_virtual_switches: z.array(ReferenceSchema).exactOptional(),
    vlan_id: z.string().exactOptional(),
  }),
)

export type VlanL2Network = z.infer<typeof VlanL2NetworkSchema>

export const VmknicSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    host: ReferenceSchema.exactOptional(),
    ip_addresses: z.array(IpV4AddressSchema).exactOptional(),
    layer2_network: ReferenceSchema.exactOptional(),
    vlan: VlanSchema.exactOptional(),
  }),
)

export type Vmknic = z.infer<typeof VmknicSchema>

export const VnicSchema = BaseVnicSchema

export type Vnic = z.infer<typeof VnicSchema>

export const VxlanLayer2NetworkSchema = z.intersection(
  BaseL2NetworkSchema,
  z.object({
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
    segment_id: z.int32().exactOptional(),
    vteps: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type VxlanLayer2Network = z.infer<typeof VxlanLayer2NetworkSchema>

export const CursorParamsSchema = z.string()
export const EndTimeParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const IdentifierParamsSchema = z.string()
export const SizeParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .default(10)
export const StartTimeParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const TimeParamsSchema = z.coerce.bigint().pipe(z.int64())

export const ApiKeyAuthSecurityScheme = {
  description: 'API Key - NetworkInsight {token}',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const SNMPConfigRequestBody = {
  content: { 'application/json': { schema: SNMPConfigSchema } },
}

export const postAuthTokenHandler = defineHandler({
  json: UserCredentialSchema,
  response: TokenSchema,
})

export const deleteAuthTokenHandler = defineHandler({})

export const getDataSourcesAristaSwitchesHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesAristaSwitchesHandler = defineHandler({
  json: AristaSwitchDataSourceRequestSchema,
  response: AristaSwitchDataSourceSchema,
})

export const getDataSourcesAristaSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AristaSwitchDataSourceSchema,
})

export const putDataSourcesAristaSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AristaSwitchDataSourceSchema,
  response: AristaSwitchDataSourceSchema,
})

export const deleteDataSourcesAristaSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesAristaSwitchesIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesAristaSwitchesIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesAristaSwitchesIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SNMPConfigSchema,
})

export const putDataSourcesAristaSwitchesIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SNMPConfigSchema,
  response: SNMPConfigSchema,
})

export const getDataSourcesBrocadeSwitchesHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesBrocadeSwitchesHandler = defineHandler({
  json: BrocadeSwitchDataSourceRequestSchema,
  response: BrocadeSwitchDataSourceSchema,
})

export const getDataSourcesBrocadeSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BrocadeSwitchDataSourceSchema,
})

export const putDataSourcesBrocadeSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BrocadeSwitchDataSourceSchema,
  response: BrocadeSwitchDataSourceSchema,
})

export const deleteDataSourcesBrocadeSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesBrocadeSwitchesIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesBrocadeSwitchesIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesBrocadeSwitchesIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SNMPConfigSchema,
})

export const putDataSourcesBrocadeSwitchesIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SNMPConfigSchema,
  response: SNMPConfigSchema,
})

export const getDataSourcesCheckpointFirewallsHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesCheckpointFirewallsHandler = defineHandler({
  json: CheckpointFirewallDataSourceRequestSchema,
  response: CheckpointFirewallDataSourceSchema,
})

export const getDataSourcesCheckpointFirewallsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CheckpointFirewallDataSourceSchema,
})

export const putDataSourcesCheckpointFirewallsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CheckpointFirewallDataSourceSchema,
  response: CheckpointFirewallDataSourceSchema,
})

export const deleteDataSourcesCheckpointFirewallsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesCheckpointFirewallsIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesCheckpointFirewallsIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesCiscoSwitchesHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesCiscoSwitchesHandler = defineHandler({
  json: CiscoSwitchDataSourceRequestSchema,
  response: CiscoSwitchDataSourceSchema,
})

export const getDataSourcesCiscoSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CiscoSwitchDataSourceSchema,
})

export const putDataSourcesCiscoSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CiscoSwitchDataSourceSchema,
  response: CiscoSwitchDataSourceSchema,
})

export const deleteDataSourcesCiscoSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesCiscoSwitchesIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesCiscoSwitchesIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesCiscoSwitchesIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SNMPConfigSchema,
})

export const putDataSourcesCiscoSwitchesIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SNMPConfigSchema,
  response: SNMPConfigSchema,
})

export const getDataSourcesDellSwitchesHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesDellSwitchesHandler = defineHandler({
  json: DellSwitchDataSourceRequestSchema,
  response: DellSwitchDataSourceSchema,
})

export const getDataSourcesDellSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DellSwitchDataSourceSchema,
})

export const putDataSourcesDellSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: DellSwitchDataSourceSchema,
  response: DellSwitchDataSourceSchema,
})

export const deleteDataSourcesDellSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesDellSwitchesIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesDellSwitchesIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesDellSwitchesIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SNMPConfigSchema,
})

export const putDataSourcesDellSwitchesIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SNMPConfigSchema,
  response: SNMPConfigSchema,
})

export const getDataSourcesHpovManagersHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesHpovManagersHandler = defineHandler({
  json: HPOneViewManagerDataSourceRequestSchema,
  response: HPOneViewManagerDataSourceSchema,
})

export const getDataSourcesHpovManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: HPOneViewManagerDataSourceSchema,
})

export const putDataSourcesHpovManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: HPOneViewManagerDataSourceSchema,
  response: HPOneViewManagerDataSourceSchema,
})

export const deleteDataSourcesHpovManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesHpovManagersIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesHpovManagersIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesHpvcManagersHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesHpvcManagersHandler = defineHandler({
  json: HPVCManagerDataSourceRequestSchema,
  response: HPVCManagerDataSourceSchema,
})

export const getDataSourcesHpvcManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: HPVCManagerDataSourceSchema,
})

export const putDataSourcesHpvcManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: HPVCManagerDataSourceSchema,
  response: HPVCManagerDataSourceSchema,
})

export const deleteDataSourcesHpvcManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesHpvcManagersIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesHpvcManagersIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesJuniperSwitchesHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesJuniperSwitchesHandler = defineHandler({
  json: JuniperSwitchDataSourceRequestSchema,
  response: JuniperSwitchDataSourceSchema,
})

export const getDataSourcesJuniperSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: JuniperSwitchDataSourceSchema,
})

export const putDataSourcesJuniperSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: JuniperSwitchDataSourceSchema,
  response: JuniperSwitchDataSourceSchema,
})

export const deleteDataSourcesJuniperSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesJuniperSwitchesIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesJuniperSwitchesIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesJuniperSwitchesIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SNMPConfigSchema,
})

export const putDataSourcesJuniperSwitchesIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SNMPConfigSchema,
  response: SNMPConfigSchema,
})

export const getDataSourcesNsxvManagersHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesNsxvManagersHandler = defineHandler({
  json: NSXVManagerDataSourceRequestSchema,
  response: NSXVManagerDataSourceSchema,
})

export const getDataSourcesNsxvManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: NSXVManagerDataSourceSchema,
})

export const putDataSourcesNsxvManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: NSXVManagerDataSourceSchema,
  response: NSXVManagerDataSourceSchema,
})

export const deleteDataSourcesNsxvManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesNsxvManagersIdControllerClusterHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: NSXControllerDataCollectionSchema,
})

export const putDataSourcesNsxvManagersIdControllerClusterHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: NSXControllerDataCollectionSchema,
  response: NSXControllerDataCollectionSchema,
})

export const postDataSourcesNsxvManagersIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesNsxvManagersIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesPanoramaFirewallsHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesPanoramaFirewallsHandler = defineHandler({
  json: PanFirewallDataSourceRequestSchema,
  response: PanFirewallDataSourceSchema,
})

export const getDataSourcesPanoramaFirewallsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PanFirewallDataSourceSchema,
})

export const putDataSourcesPanoramaFirewallsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: PanFirewallDataSourceSchema,
  response: PanFirewallDataSourceSchema,
})

export const deleteDataSourcesPanoramaFirewallsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesPanoramaFirewallsIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesPanoramaFirewallsIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesUcsManagersHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesUcsManagersHandler = defineHandler({
  json: UCSManagerDataSourceRequestSchema,
  response: UCSManagerDataSourceSchema,
})

export const getDataSourcesUcsManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: UCSManagerDataSourceSchema,
})

export const putDataSourcesUcsManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UCSManagerDataSourceSchema,
  response: UCSManagerDataSourceSchema,
})

export const deleteDataSourcesUcsManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesUcsManagersIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesUcsManagersIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getDataSourcesUcsManagersIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SNMPConfigSchema,
})

export const putDataSourcesUcsManagersIdSnmpConfigHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SNMPConfigSchema,
  response: SNMPConfigSchema,
})

export const getDataSourcesVcentersHandler = defineHandler({
  response: DataSourceListResponseSchema,
})

export const postDataSourcesVcentersHandler = defineHandler({
  json: VCenterDataSourceRequestSchema,
  response: VCenterDataSourceSchema,
})

export const getDataSourcesVcentersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: VCenterDataSourceSchema,
})

export const putDataSourcesVcentersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: VCenterDataSourceSchema,
  response: VCenterDataSourceSchema,
})

export const deleteDataSourcesVcentersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesVcentersIdDisableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postDataSourcesVcentersIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getEntitiesClustersHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesClustersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: ClusterSchema,
})

export const getEntitiesDatastoresHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesDatastoresIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: DatastoreSchema,
})

export const getEntitiesDistributedVirtualPortgroupsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesDistributedVirtualPortgroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: DistributedVirtualPortgroupSchema,
})

export const getEntitiesDistributedVirtualSwitchesHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesDistributedVirtualSwitchesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: DistributedVirtualSwitchSchema,
})

export const getEntitiesFirewallRulesHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesFirewallRulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: BaseFirewallRuleSchema,
})

export const getEntitiesFirewallsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesFirewallsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: BaseFirewallRuleSchema,
})

export const getEntitiesFlowsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesFlowsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: FlowSchema,
})

export const getEntitiesFoldersHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesFoldersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: FolderSchema,
})

export const getEntitiesHostsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesHostsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: HostSchema,
})

export const getEntitiesIpSetsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesIpSetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: BaseIPSetSchema,
})

export const getEntitiesLayer2NetworksHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesLayer2NetworksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: BaseL2NetworkSchema,
})

export const postEntitiesNamesHandler = defineHandler({
  json: NamesRequestSchema,
  response: NamesResponseSchema,
})

export const getEntitiesNamesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: EntityNameSchema,
})

export const getEntitiesNsxManagersHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesNsxManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: BaseNSXManagerSchema,
})

export const getEntitiesProblemsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesProblemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: ProblemEventSchema,
})

export const getEntitiesSecurityGroupsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesSecurityGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: BaseSecurityGroupSchema,
})

export const getEntitiesSecurityTagsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesSecurityTagsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: SecurityTagSchema,
})

export const getEntitiesServiceGroupsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesServiceGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: BaseServiceGroupSchema,
})

export const getEntitiesServicesHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesServicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: BaseServiceSchema,
})

export const getEntitiesVcDatacentersHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesVcDatacentersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: VCDatacenterSchema,
})

export const getEntitiesVcenterManagersHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesVcenterManagersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: VCenterManagerSchema,
})

export const getEntitiesVmknicsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesVmknicsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: VmknicSchema,
})

export const getEntitiesVmsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesVmsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: BaseVirtualMachineSchema,
})

export const getEntitiesVnicsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseWithTimeSchema,
})

export const getEntitiesVnicsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ time: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: BaseVnicSchema,
})

export const getGroupsApplicationsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    start_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PagedListResponseSchema,
})

export const postGroupsApplicationsHandler = defineHandler({
  json: ApplicationRequestSchema,
  response: ApplicationSchema,
})

export const getGroupsApplicationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ApplicationSchema,
})

export const deleteGroupsApplicationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getGroupsApplicationsIdTiersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TierListResponseSchema,
})

export const postGroupsApplicationsIdTiersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: TierRequestSchema,
  response: TierSchema,
})

export const getGroupsApplicationsIdTiersTierIdHandler = defineHandler({
  param: z.object({ id: z.string(), 'tier-id': z.string() }),
  response: TierSchema,
})

export const deleteGroupsApplicationsIdTiersTierIdHandler = defineHandler({
  param: z.object({ id: z.string(), 'tier-id': z.string() }),
})

export const getGroupsTiersTierIdHandler = defineHandler({
  param: z.object({ 'tier-id': z.string() }),
  header: z.object({ authorization: z.string() }),
  response: TierSchema,
})

export const getInfoVersionHandler = defineHandler({ response: VersionResponseSchema })

export const getInfraNodesHandler = defineHandler({ response: NodeListResultSchema })

export const getInfraNodesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: NodeSchema,
})

export const postMicroSegRecommendedRulesHandler = defineHandler({
  json: RecommendedRulesRequestSchema,
  response: RecommendedRulesSchema,
})

export const postMicroSegRecommendedRulesNsxHandler = defineHandler({
  json: RecommendedRulesRequestSchema,
})

export const postSearchHandler = defineHandler({
  json: SearchRequestSchema,
  response: PagedListResponseWithTimeSchema,
})
