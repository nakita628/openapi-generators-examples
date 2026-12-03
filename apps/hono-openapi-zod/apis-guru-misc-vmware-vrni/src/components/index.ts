import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AllEntityTypeSchema = z
  .enum([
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
  .meta({ ref: 'AllEntityType' })

export type AllEntityType = z.infer<typeof AllEntityTypeSchema>

export const ErrorDetailSchema = z
  .object({
    code: z.int32().exactOptional(),
    message: z.string().exactOptional(),
    target: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ErrorDetail' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ApiErrorSchema = z
  .object({
    code: z.int32().exactOptional(),
    details: z.array(ErrorDetailSchema).exactOptional(),
    message: z.string().exactOptional(),
  })
  .meta({ ref: 'ApiError' })

export type ApiError = z.infer<typeof ApiErrorSchema>

export const EntityTypeSchema = z
  .enum([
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
  .meta({ ref: 'EntityType' })

export type EntityType = z.infer<typeof EntityTypeSchema>

export const BaseEntitySchema = z
  .object({
    entity_id: z.string().exactOptional(),
    entity_type: EntityTypeSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'BaseEntity' })

export type BaseEntity = z.infer<typeof BaseEntitySchema>

export const ApplicationSchema = z
  .intersection(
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
  .meta({ ref: 'Application' })

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationRequestSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ ref: 'ApplicationRequest' })

export type ApplicationRequest = z.infer<typeof ApplicationRequestSchema>

export const DataSourceTypeSchema = z
  .enum([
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
  .meta({ ref: 'DataSourceType' })

export type DataSourceType = z.infer<typeof DataSourceTypeSchema>

export const BaseDataSourceSchema = z
  .object({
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
  .meta({ ref: 'BaseDataSource' })

export type BaseDataSource = z.infer<typeof BaseDataSourceSchema>

export const PasswordCredentialsSchema = z
  .object({ password: z.string(), username: z.string() })
  .meta({ ref: 'PasswordCredentials' })

export type PasswordCredentials = z.infer<typeof PasswordCredentialsSchema>

export const SwitchDataSourceSchema = z
  .intersection(
    BaseDataSourceSchema,
    z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
  )
  .meta({ ref: 'SwitchDataSource' })

export type SwitchDataSource = z.infer<typeof SwitchDataSourceSchema>

export const AristaSwitchDataSourceSchema = SwitchDataSourceSchema

export type AristaSwitchDataSource = z.infer<typeof AristaSwitchDataSourceSchema>

export const BaseDataSourceRequestSchema = z
  .object({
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
  .meta({ ref: 'BaseDataSourceRequest' })

export type BaseDataSourceRequest = z.infer<typeof BaseDataSourceRequestSchema>

export const SwitchDataSourceRequestSchema = z
  .intersection(
    BaseDataSourceRequestSchema,
    z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
  )
  .meta({ ref: 'SwitchDataSourceRequest' })

export type SwitchDataSourceRequest = z.infer<typeof SwitchDataSourceRequestSchema>

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type AristaSwitchDataSourceRequest = z.infer<typeof AristaSwitchDataSourceRequestSchema>

export const ReferenceSchema = z
  .object({ entity_id: z.string().exactOptional(), entity_type: EntityTypeSchema.exactOptional() })
  .meta({ ref: 'Reference' })

export type Reference = z.infer<typeof ReferenceSchema>

export const BaseEventSchema = z
  .intersection(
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
  .meta({ ref: 'BaseEvent' })

export type BaseEvent = z.infer<typeof BaseEventSchema>

export const RuleSetSchema = z
  .object({
    firewall: ReferenceSchema.exactOptional(),
    rule_set_type: z.enum(['NSX_STANDARD', 'NSX_REDIRECT', 'AWS_STANDARD']).exactOptional(),
    rules: z.array(ReferenceSchema).exactOptional(),
  })
  .meta({ ref: 'RuleSet' })

export type RuleSet = z.infer<typeof RuleSetSchema>

export const BaseFirewallSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      exclusions: z.array(ReferenceSchema).exactOptional(),
      firewall_rules: z.array(RuleSetSchema).exactOptional(),
    }),
  )
  .meta({ ref: 'BaseFirewall' })

export type BaseFirewall = z.infer<typeof BaseFirewallSchema>

export const FirewallActionSchema = z
  .enum(['ALLOW', 'ACCEPT', 'DENY', 'DROP', 'REJECT', 'REDIRECT', 'DO_NOT_REDIRECT'])
  .meta({ ref: 'FirewallAction' })

export type FirewallAction = z.infer<typeof FirewallActionSchema>

export const PortRangeSchema = z
  .object({
    display: z.string().exactOptional(),
    end: z.int32().exactOptional(),
    iana_name: z.string().exactOptional(),
    iana_port_display: z.string().exactOptional(),
    start: z.int32().exactOptional(),
  })
  .meta({ ref: 'PortRange' })

export type PortRange = z.infer<typeof PortRangeSchema>

export const BaseFirewallRuleSchema = z
  .intersection(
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
  .meta({ ref: 'BaseFirewallRule' })

export type BaseFirewallRule = z.infer<typeof BaseFirewallRuleSchema>

export const IpV4AddressSchema = z
  .object({
    ip_address: z.string().exactOptional(),
    netmask: z.string().exactOptional(),
    network_address: z.string().exactOptional(),
  })
  .meta({ ref: 'IpV4Address' })

export type IpV4Address = z.infer<typeof IpV4AddressSchema>

export const IpNumericRangeSchema = z
  .object({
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
  .meta({ ref: 'IpNumericRange' })

export type IpNumericRange = z.infer<typeof IpNumericRangeSchema>

export const IpAddressRangeSchema = z
  .object({ end_ip: z.string().exactOptional(), start_ip: z.string().exactOptional() })
  .meta({ ref: 'IpAddressRange' })

export type IpAddressRange = z.infer<typeof IpAddressRangeSchema>

export const BaseIPSetSchema = z
  .intersection(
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
  .meta({ ref: 'BaseIPSet' })

export type BaseIPSet = z.infer<typeof BaseIPSetSchema>

export const BaseL2NetworkSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      gateways: z.array(z.string()).exactOptional(),
      network_addresses: z.array(z.string()).exactOptional(),
    }),
  )
  .meta({ ref: 'BaseL2Network' })

export type BaseL2Network = z.infer<typeof BaseL2NetworkSchema>

export const BaseManagerSchema = BaseEntitySchema

export type BaseManager = z.infer<typeof BaseManagerSchema>

export const BaseNSXManagerSchema = BaseManagerSchema

export type BaseNSXManager = z.infer<typeof BaseNSXManagerSchema>

export const GroupSchema = z
  .intersection(BaseEntitySchema, z.object({ members: z.array(ReferenceSchema).exactOptional() }))
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const BaseSecurityGroupSchema = z
  .intersection(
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
  .meta({ ref: 'BaseSecurityGroup' })

export type BaseSecurityGroup = z.infer<typeof BaseSecurityGroupSchema>

export const BaseServiceSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      port_ranges: z.array(PortRangeSchema).exactOptional(),
      protocol: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'BaseService' })

export type BaseService = z.infer<typeof BaseServiceSchema>

export const BaseServiceGroupSchema = GroupSchema

export type BaseServiceGroup = z.infer<typeof BaseServiceGroupSchema>

export const BaseVirtualMachineSchema = z
  .intersection(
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
  .meta({ ref: 'BaseVirtualMachine' })

export type BaseVirtualMachine = z.infer<typeof BaseVirtualMachineSchema>

export const VlanSchema = z
  .object({ begin: z.int().exactOptional(), end: z.int().exactOptional() })
  .meta({ ref: 'Vlan' })

export type Vlan = z.infer<typeof VlanSchema>

export const BaseVnicSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      ip_addresses: z.array(IpV4AddressSchema).exactOptional(),
      layer2_network: ReferenceSchema.exactOptional(),
      vlan: VlanSchema.exactOptional(),
      vm: ReferenceSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'BaseVnic' })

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

export const CiscoSwitchTypeSchema = z
  .enum(['CATALYST_3000', 'CATALYST_4500', 'CATALYST_6500', 'NEXUS_5K', 'NEXUS_7K', 'NEXUS_9K'])
  .meta({ ref: 'CiscoSwitchType' })

export type CiscoSwitchType = z.infer<typeof CiscoSwitchTypeSchema>

export const CiscoSwitchDataSourceSchema = z
  .intersection(
    SwitchDataSourceSchema,
    z.object({ switch_type: CiscoSwitchTypeSchema.exactOptional() }),
  )
  .meta({ ref: 'CiscoSwitchDataSource' })

export type CiscoSwitchDataSource = z.infer<typeof CiscoSwitchDataSourceSchema>

export const CiscoSwitchDataSourceRequestSchema = z
  .intersection(
    SwitchDataSourceRequestSchema,
    z.object({ switch_type: CiscoSwitchTypeSchema.exactOptional() }),
  )
  .meta({ ref: 'CiscoSwitchDataSourceRequest' })

export type CiscoSwitchDataSourceRequest = z.infer<typeof CiscoSwitchDataSourceRequestSchema>

export const ClusterSchema = z
  .intersection(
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
  .meta({ ref: 'Cluster' })

export type Cluster = z.infer<typeof ClusterSchema>

export const DataSourceEntityIdSchema = z
  .object({
    entity_id: z
      .string()
      .meta({ description: 'Entity Identifier', examples: ['1000:104:12213212'] })
      .exactOptional(),
    entity_type: DataSourceTypeSchema.exactOptional(),
  })
  .meta({ ref: 'DataSourceEntityId' })

export type DataSourceEntityId = z.infer<typeof DataSourceEntityIdSchema>

export const DataSourceListResponseSchema = z
  .object({
    results: z.array(DataSourceEntityIdSchema).exactOptional(),
    total_count: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'DataSourceListResponse' })

export type DataSourceListResponse = z.infer<typeof DataSourceListResponseSchema>

export const DatasourceHealthSchema = z
  .object({
    health_error_code: z.string().exactOptional(),
    health_message: z.string().exactOptional(),
    health_status: z.enum(['HEALTHY', 'HEALTHY_WITH_WARNINGS', 'UNHEALTHY']).exactOptional(),
  })
  .meta({ description: 'Datasource Health state' })
  .meta({ ref: 'DatasourceHealth' })

export type DatasourceHealth = z.infer<typeof DatasourceHealthSchema>

export const DatastoreSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      vcenter_manager: ReferenceSchema.exactOptional(),
      vendor_id: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'Datastore' })

export type Datastore = z.infer<typeof DatastoreSchema>

export const DellSwitchTypeSchema = z
  .enum(['FORCE_10_MXL_10', 'POWERCONNECT_8024', 'S4048', 'Z9100', 'S6000'])
  .meta({ ref: 'DellSwitchType' })

export type DellSwitchType = z.infer<typeof DellSwitchTypeSchema>

export const DellSwitchDataSourceSchema = z
  .intersection(
    SwitchDataSourceSchema,
    z.object({ switch_type: DellSwitchTypeSchema.exactOptional() }),
  )
  .meta({ ref: 'DellSwitchDataSource' })

export type DellSwitchDataSource = z.infer<typeof DellSwitchDataSourceSchema>

export const DellSwitchDataSourceRequestSchema = z
  .intersection(
    SwitchDataSourceRequestSchema,
    z.object({ switch_type: DellSwitchTypeSchema.exactOptional() }),
  )
  .meta({ ref: 'DellSwitchDataSourceRequest' })

export type DellSwitchDataSourceRequest = z.infer<typeof DellSwitchDataSourceRequestSchema>

export const DistributedVirtualPortgroupSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      distributed_virtual_switch: ReferenceSchema.exactOptional(),
      vcenter_manager: ReferenceSchema.exactOptional(),
      vendor_id: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'DistributedVirtualPortgroup' })

export type DistributedVirtualPortgroup = z.infer<typeof DistributedVirtualPortgroupSchema>

export const DistributedVirtualSwitchSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      hosts: z.array(ReferenceSchema).exactOptional(),
      vcenter_manager: ReferenceSchema.exactOptional(),
      vendor_id: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'DistributedVirtualSwitch' })

export type DistributedVirtualSwitch = z.infer<typeof DistributedVirtualSwitchSchema>

export const DomainSchema = z
  .object({
    domain_type: z
      .enum(['LDAP', 'LOCAL'])
      .meta({ examples: ['LDAP'] })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'domain value, not required for LOCAL domain',
        examples: ['example.com'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Domain' })

export type Domain = z.infer<typeof DomainSchema>

export const EC2FirewallSchema = BaseFirewallSchema

export type EC2Firewall = z.infer<typeof EC2FirewallSchema>

export const EC2FirewallDirectionSchema = z
  .enum(['INBOUND', 'OUTBOUND'])
  .meta({ ref: 'EC2FirewallDirection' })

export type EC2FirewallDirection = z.infer<typeof EC2FirewallDirectionSchema>

export const EC2IPSetSchema = BaseIPSetSchema

export type EC2IPSet = z.infer<typeof EC2IPSetSchema>

export const EC2InstanceSchema = z
  .intersection(
    BaseVirtualMachineSchema,
    z.object({ region: z.string().exactOptional(), vpc: ReferenceSchema.exactOptional() }),
  )
  .meta({ ref: 'EC2Instance' })

export type EC2Instance = z.infer<typeof EC2InstanceSchema>

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export type EC2NetworkInterface = z.infer<typeof EC2NetworkInterfaceSchema>

export const EC2SGFirewallRuleSchema = z
  .intersection(
    BaseFirewallRuleSchema,
    z.object({
      direction: EC2FirewallDirectionSchema.exactOptional(),
      owner_security_group: ReferenceSchema.exactOptional(),
      vpc: ReferenceSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'EC2SGFirewallRule' })

export type EC2SGFirewallRule = z.infer<typeof EC2SGFirewallRuleSchema>

export const EC2SecurityGroupSchema = z
  .intersection(
    BaseSecurityGroupSchema,
    z.object({ region: z.string().exactOptional(), vpc: ReferenceSchema.exactOptional() }),
  )
  .meta({ ref: 'EC2SecurityGroup' })

export type EC2SecurityGroup = z.infer<typeof EC2SecurityGroupSchema>

export const EC2ServiceSchema = BaseServiceSchema

export type EC2Service = z.infer<typeof EC2ServiceSchema>

export const EntityIdSchema = z
  .object({
    entity_id: z
      .string()
      .meta({ description: 'Entity Identifier', examples: ['1000:104:12213212'] })
      .exactOptional(),
    entity_type: EntityTypeSchema.exactOptional(),
  })
  .meta({ ref: 'EntityId' })

export type EntityId = z.infer<typeof EntityIdSchema>

export const EntityIdWithTimeSchema = z
  .object({
    entity_id: z.string().meta({ description: 'Entity Identifier' }).exactOptional(),
    entity_type: EntityTypeSchema.exactOptional(),
    time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'EntityIdWithTime' })

export type EntityIdWithTime = z.infer<typeof EntityIdWithTimeSchema>

export const EntityNameSchema = z
  .intersection(EntityIdWithTimeSchema, z.object({ name: z.string().exactOptional() }))
  .meta({ ref: 'EntityName' })

export type EntityName = z.infer<typeof EntityNameSchema>

export const FirewallDirectionSchema = z
  .enum(['IN', 'OUT', 'INOUT'])
  .meta({ ref: 'FirewallDirection' })

export type FirewallDirection = z.infer<typeof FirewallDirectionSchema>

export const FlowTagSchema = z
  .enum([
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
  .meta({ ref: 'FlowTag' })

export type FlowTag = z.infer<typeof FlowTagSchema>

export const ProtocolSchema = z.enum(['TCP', 'UDP', 'OTHER']).meta({ ref: 'Protocol' })

export type Protocol = z.infer<typeof ProtocolSchema>

export const FlowTrafficTypeSchema = z
  .enum(['INTERNET_TRAFFIC', 'EAST_WEST_TRAFFIC'])
  .meta({ ref: 'FlowTrafficType' })

export type FlowTrafficType = z.infer<typeof FlowTrafficTypeSchema>

export const FlowSchema = z
  .intersection(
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
  .meta({ ref: 'Flow' })

export type Flow = z.infer<typeof FlowSchema>

export const FolderSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      vcenter_manager: ReferenceSchema.exactOptional(),
      vendor_id: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'Folder' })

export type Folder = z.infer<typeof FolderSchema>

export const IpAddressMembershipCriteriaSchema = z
  .object({ ip_addresses: z.array(z.string()).exactOptional() })
  .meta({ description: 'Ip Address membership definition' })
  .meta({ ref: 'IpAddressMembershipCriteria' })

export type IpAddressMembershipCriteria = z.infer<typeof IpAddressMembershipCriteriaSchema>

export const SearchMembershipCriteriaSchema = z
  .object({
    entity_type: AllEntityTypeSchema.exactOptional(),
    filter: z.string().meta({ description: 'As defined in search end point' }).exactOptional(),
  })
  .meta({ ref: 'SearchMembershipCriteria' })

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
  .meta({ ref: 'GroupMembershipCriteria' })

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

export const HostSchema = z
  .intersection(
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
  .meta({ ref: 'Host' })

export type Host = z.infer<typeof HostSchema>

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export type JuniperSwitchDataSource = z.infer<typeof JuniperSwitchDataSourceSchema>

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type JuniperSwitchDataSourceRequest = z.infer<typeof JuniperSwitchDataSourceRequestSchema>

export const MetaEntityTypeSchema = z
  .enum([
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
  .meta({ ref: 'MetaEntityType' })

export type MetaEntityType = z.infer<typeof MetaEntityTypeSchema>

export const MicroSecGroupSchema = z
  .object({ entity: ReferenceSchema.exactOptional() })
  .meta({ ref: 'MicroSecGroup' })

export type MicroSecGroup = z.infer<typeof MicroSecGroupSchema>

export const NSXControllerDataCollectionSchema = z
  .object({
    controller_password: z.string().exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'NSXControllerDataCollection' })

export type NSXControllerDataCollection = z.infer<typeof NSXControllerDataCollectionSchema>

export const NSXDistributedFirewallSchema = z
  .intersection(BaseFirewallSchema, z.object({ vendor_id: z.string().exactOptional() }))
  .meta({ ref: 'NSXDistributedFirewall' })

export type NSXDistributedFirewall = z.infer<typeof NSXDistributedFirewallSchema>

export const ScopeEnumSchema = z.enum(['UNIVERSAL', 'GLOBAL']).meta({ ref: 'ScopeEnum' })

export type ScopeEnum = z.infer<typeof ScopeEnumSchema>

export const NSXFirewallRuleSchema = z
  .intersection(
    BaseFirewallRuleSchema,
    z.object({
      direction: FirewallDirectionSchema.exactOptional(),
      logging_enabled: z.boolean().exactOptional(),
      nsx_managers: z.array(ReferenceSchema).exactOptional(),
      scope: ScopeEnumSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'NSXFirewallRule' })

export type NSXFirewallRule = z.infer<typeof NSXFirewallRuleSchema>

export const NSXIPSetSchema = z
  .intersection(
    BaseIPSetSchema,
    z.object({
      nsx_managers: z.array(ReferenceSchema).exactOptional(),
      scope: ScopeEnumSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'NSXIPSet' })

export type NSXIPSet = z.infer<typeof NSXIPSetSchema>

export const NSXRedirectRuleSchema = z
  .intersection(
    BaseFirewallRuleSchema,
    z.object({
      direction: FirewallDirectionSchema.exactOptional(),
      logging_enabled: z.boolean().exactOptional(),
      service_profile: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'NSXRedirectRule' })

export type NSXRedirectRule = z.infer<typeof NSXRedirectRuleSchema>

export const NSXSecurityGroupSchema = z
  .intersection(
    BaseSecurityGroupSchema,
    z.object({
      ip_sets: z.array(ReferenceSchema).exactOptional(),
      nsx_managers: z.array(ReferenceSchema).exactOptional(),
      scope: ScopeEnumSchema.exactOptional(),
      security_tags: z.array(ReferenceSchema).exactOptional(),
    }),
  )
  .meta({ ref: 'NSXSecurityGroup' })

export type NSXSecurityGroup = z.infer<typeof NSXSecurityGroupSchema>

export const NSXServiceSchema = z
  .intersection(
    BaseServiceSchema,
    z.object({
      nsx_managers: z.array(ReferenceSchema).exactOptional(),
      scope: ScopeEnumSchema.exactOptional(),
      vendor_id: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'NSXService' })

export type NSXService = z.infer<typeof NSXServiceSchema>

export const NSXServiceGroupSchema = z
  .intersection(
    BaseServiceGroupSchema,
    z.object({
      nsx_managers: z.array(ReferenceSchema).exactOptional(),
      scope: ScopeEnumSchema.exactOptional(),
      vendor_id: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'NSXServiceGroup' })

export type NSXServiceGroup = z.infer<typeof NSXServiceGroupSchema>

export const NSXVManagerSchema = z
  .intersection(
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
  .meta({ ref: 'NSXVManager' })

export type NSXVManager = z.infer<typeof NSXVManagerSchema>

export const NSXVManagerDataSourceSchema = z
  .intersection(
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
  .meta({ ref: 'NSXVManagerDataSource' })

export type NSXVManagerDataSource = z.infer<typeof NSXVManagerDataSourceSchema>

export const NSXVManagerDataSourceRequestSchema = z
  .intersection(
    BaseDataSourceRequestSchema,
    z.object({
      central_cli_enabled: z.boolean().default(false).exactOptional(),
      credentials: PasswordCredentialsSchema,
      ipfix_enabled: z.boolean().default(false).exactOptional(),
      vcenter_id: z.string().meta({ description: 'Associated vcenter data source entity Id' }),
    }),
  )
  .meta({ ref: 'NSXVManagerDataSourceRequest' })

export type NSXVManagerDataSourceRequest = z.infer<typeof NSXVManagerDataSourceRequestSchema>

export const NameRequestParamSchema = z
  .object({
    entity_id: z.string().exactOptional(),
    time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'NameRequestParam' })

export type NameRequestParam = z.infer<typeof NameRequestParamSchema>

export const NamesRequestSchema = z
  .object({ entities: z.array(NameRequestParamSchema).exactOptional() })
  .meta({ ref: 'NamesRequest' })

export type NamesRequest = z.infer<typeof NamesRequestSchema>

export const NamesResponseSchema = z
  .object({ entities: z.array(EntityNameSchema).exactOptional() })
  .meta({ ref: 'NamesResponse' })

export type NamesResponse = z.infer<typeof NamesResponseSchema>

export const NodeTypeSchema = z.literal('Node').meta({ ref: 'NodeType' })

export type NodeType = z.infer<typeof NodeTypeSchema>

export const NodeSchema = z
  .object({
    entity_type: NodeTypeSchema.exactOptional(),
    id: z.string().exactOptional(),
    ip_address: z.string().exactOptional(),
    name: z.string().exactOptional(),
    node_id: z.string().exactOptional(),
    node_type: z.enum(['PROXY_VM', 'PLATFORM_VM']).exactOptional(),
  })
  .meta({ ref: 'Node' })

export type Node = z.infer<typeof NodeSchema>

export const NodeIdSchema = z
  .object({
    entity_type: NodeTypeSchema.exactOptional(),
    id: z
      .string()
      .meta({ description: 'Entity Identifier', examples: ['1000:104:12213212'] })
      .exactOptional(),
  })
  .meta({ ref: 'NodeId' })

export type NodeId = z.infer<typeof NodeIdSchema>

export const NodeListResultSchema = z
  .object({
    results: z.array(NodeIdSchema).exactOptional(),
    total_count: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'NodeListResult' })

export type NodeListResult = z.infer<typeof NodeListResultSchema>

export const PagedListResponseSchema = z
  .object({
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
  .meta({ ref: 'PagedListResponse' })

export type PagedListResponse = z.infer<typeof PagedListResponseSchema>

export const PagedListResponseWithTimeSchema = z
  .object({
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
  .meta({ ref: 'PagedListResponseWithTime' })

export type PagedListResponseWithTime = z.infer<typeof PagedListResponseWithTimeSchema>

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export type PanFirewallDataSource = z.infer<typeof PanFirewallDataSourceSchema>

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type PanFirewallDataSourceRequest = z.infer<typeof PanFirewallDataSourceRequestSchema>

export const ProblemEventSchema = z
  .intersection(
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
  .meta({ ref: 'ProblemEvent' })

export type ProblemEvent = z.infer<typeof ProblemEventSchema>

export const SimplePortRangeSchema = z
  .object({ end: z.int32().exactOptional(), start: z.int32().exactOptional() })
  .meta({ ref: 'SimplePortRange' })

export type SimplePortRange = z.infer<typeof SimplePortRangeSchema>

export const RecommendedRuleSchema = z
  .object({
    action: z.enum(['ALLOW', 'DROP']).exactOptional(),
    destinations: z.array(ReferenceSchema).exactOptional(),
    port_ranges: z.array(SimplePortRangeSchema).exactOptional(),
    protocols: z.array(z.string()).exactOptional(),
    sources: z.array(ReferenceSchema).exactOptional(),
  })
  .meta({ ref: 'RecommendedRule' })

export type RecommendedRule = z.infer<typeof RecommendedRuleSchema>

export const TimeRangeSchema = z
  .object({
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
  .meta({ ref: 'TimeRange' })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const RecommendedRulesSchema = z
  .object({
    results: z.array(RecommendedRuleSchema).exactOptional(),
    time_range: TimeRangeSchema.exactOptional(),
  })
  .meta({ ref: 'RecommendedRules' })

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
  .meta({ ref: 'RecommendedRulesRequest' })

export type RecommendedRulesRequest = z.infer<typeof RecommendedRulesRequestSchema>

export const ResourcePoolSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      vcenter_manager: ReferenceSchema.exactOptional(),
      vendor_id: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'ResourcePool' })

export type ResourcePool = z.infer<typeof ResourcePoolSchema>

export const SNMP2cConfigSchema = z
  .object({ community_string: z.string().exactOptional() })
  .meta({ ref: 'SNMP2cConfig' })

export type SNMP2cConfig = z.infer<typeof SNMP2cConfigSchema>

export const SNMP3ConfigSchema = z
  .object({
    authentication_password: z.string().exactOptional(),
    authentication_type: z.enum(['NO_AUTH', 'MD5', 'SHA']).exactOptional(),
    context_name: z.string().exactOptional(),
    privacy_password: z.string().exactOptional(),
    privacy_type: z
      .enum(['AES', 'DES', 'AES128', 'AES192', 'AES256', '3DES', 'NO_PRIV'])
      .exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'SNMP3Config' })

export type SNMP3Config = z.infer<typeof SNMP3ConfigSchema>

export const SNMPConfigSchema = z
  .object({
    config_snmp_2c: SNMP2cConfigSchema.exactOptional(),
    config_snmp_3: SNMP3ConfigSchema.exactOptional(),
    snmp_enabled: z.boolean().default(false).exactOptional(),
    snmp_version: z.enum(['v2c', 'v3']).exactOptional(),
  })
  .meta({ ref: 'SNMPConfig' })

export type SNMPConfig = z.infer<typeof SNMPConfigSchema>

export const SortByClauseSchema = z
  .object({ field: z.string().exactOptional(), order: z.enum(['ASC', 'DESC']).exactOptional() })
  .meta({ ref: 'SortByClause' })

export type SortByClause = z.infer<typeof SortByClauseSchema>

export const SearchRequestSchema = z
  .object({
    cursor: z.string().exactOptional(),
    entity_type: AllEntityTypeSchema.exactOptional(),
    filter: z.string().meta({ description: 'query filter' }).exactOptional(),
    size: z.int32().exactOptional(),
    sort_by: SortByClauseSchema.exactOptional(),
    time_range: TimeRangeSchema.exactOptional(),
  })
  .meta({ ref: 'SearchRequest' })

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const SecurityTagSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      description: z.string().exactOptional(),
      direct_security_groups: z.array(ReferenceSchema).exactOptional(),
      nsx_manager: ReferenceSchema.exactOptional(),
      security_groups: z.array(ReferenceSchema).exactOptional(),
      vendor_id: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'SecurityTag' })

export type SecurityTag = z.infer<typeof SecurityTagSchema>

export const SimpleListResponseSchema = z
  .object({
    results: z.array(EntityIdSchema).exactOptional(),
    total_count: z.int().exactOptional(),
  })
  .meta({ ref: 'SimpleListResponse' })

export type SimpleListResponse = z.infer<typeof SimpleListResponseSchema>

export const TierSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      application: ReferenceSchema.exactOptional(),
      group_membership_criteria: z.array(GroupMembershipCriteriaSchema).exactOptional(),
    }),
  )
  .meta({ ref: 'Tier' })

export type Tier = z.infer<typeof TierSchema>

export const TierListResponseSchema = z
  .object({ results: z.array(TierSchema).exactOptional() })
  .meta({ ref: 'TierListResponse' })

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
  .meta({ ref: 'TierRequest' })

export type TierRequest = z.infer<typeof TierRequestSchema>

export const TokenSchema = z
  .object({
    expiry: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'expiry epoch time in secs.' })
      .exactOptional(),
    token: z.string().exactOptional(),
  })
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export type UCSManagerDataSource = z.infer<typeof UCSManagerDataSourceSchema>

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceRequest = z.infer<typeof UCSManagerDataSourceRequestSchema>

export const UserCredentialSchema = z
  .object({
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
  .meta({ ref: 'UserCredential' })

export type UserCredential = z.infer<typeof UserCredentialSchema>

export const VCDatacenterSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      vcenter_manager: ReferenceSchema.exactOptional(),
      vendor_id: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'VCDatacenter' })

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
  .meta({ ref: 'VCenterDataSource' })

export type VCenterDataSource = z.infer<typeof VCenterDataSourceSchema>

export const VCenterDataSourceRequestSchema = z
  .intersection(
    BaseDataSourceRequestSchema,
    z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
  )
  .meta({ ref: 'VCenterDataSourceRequest' })

export type VCenterDataSourceRequest = z.infer<typeof VCenterDataSourceRequestSchema>

export const VCenterManagerSchema = z
  .intersection(
    BaseManagerSchema,
    z.object({
      fqdn: z.string().exactOptional(),
      ip_address: IpV4AddressSchema.exactOptional(),
      nsx_manager: ReferenceSchema.exactOptional(),
      vm: ReferenceSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'VCenterManager' })

export type VCenterManager = z.infer<typeof VCenterManagerSchema>

export const VPCSchema = z
  .intersection(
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
  .meta({ ref: 'VPC' })

export type VPC = z.infer<typeof VPCSchema>

export const VersionResponseSchema = z
  .object({ api_version: z.string().exactOptional() })
  .meta({ ref: 'VersionResponse' })

export type VersionResponse = z.infer<typeof VersionResponseSchema>

export const VirtualMachineSchema = z
  .intersection(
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
  .meta({ ref: 'VirtualMachine' })

export type VirtualMachine = z.infer<typeof VirtualMachineSchema>

export const VlanL2NetworkSchema = z
  .intersection(
    BaseL2NetworkSchema,
    z.object({
      distributed_virtual_portgroups: z.array(ReferenceSchema).exactOptional(),
      distributed_virtual_switches: z.array(ReferenceSchema).exactOptional(),
      vlan_id: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'VlanL2Network' })

export type VlanL2Network = z.infer<typeof VlanL2NetworkSchema>

export const VmknicSchema = z
  .intersection(
    BaseEntitySchema,
    z.object({
      host: ReferenceSchema.exactOptional(),
      ip_addresses: z.array(IpV4AddressSchema).exactOptional(),
      layer2_network: ReferenceSchema.exactOptional(),
      vlan: VlanSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'Vmknic' })

export type Vmknic = z.infer<typeof VmknicSchema>

export const VnicSchema = BaseVnicSchema

export type Vnic = z.infer<typeof VnicSchema>

export const VxlanLayer2NetworkSchema = z
  .intersection(
    BaseL2NetworkSchema,
    z.object({
      nsx_managers: z.array(ReferenceSchema).exactOptional(),
      scope: ScopeEnumSchema.exactOptional(),
      segment_id: z.int32().exactOptional(),
      vteps: z.array(ReferenceSchema).exactOptional(),
    }),
  )
  .meta({ ref: 'VxlanLayer2Network' })

export type VxlanLayer2Network = z.infer<typeof VxlanLayer2NetworkSchema>

export const CursorParamsSchema = resolver(z.string())
export const EndTimeParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const IdentifierParamsSchema = resolver(z.string())
export const SizeParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .default(10),
)
export const StartTimeParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const TimeParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))

export const ApiKeyAuthSecurityScheme = {
  description: 'API Key - NetworkInsight {token}',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const SNMPConfigRequestBody = {
  content: { 'application/json': { schema: resolver(SNMPConfigSchema) } },
}
