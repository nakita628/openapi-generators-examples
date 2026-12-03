import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AllEntityTypeSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'AllEntityType' })

export type AllEntityType = typeof AllEntityTypeSchema.infer

export const ErrorDetailSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
  'target?': 'string[]',
}).configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ApiErrorSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'details?': type(ErrorDetailSchema).array(),
  'message?': 'string',
}).configure({ ref: 'ApiError' })

export type ApiError = typeof ApiErrorSchema.infer

export const EntityTypeSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'EntityType' })

export type EntityType = typeof EntityTypeSchema.infer

export const BaseEntitySchema = type({
  'entity_id?': 'string',
  'entity_type?': EntityTypeSchema,
  'name?': 'string',
}).configure({ ref: 'BaseEntity' })

export type BaseEntity = typeof BaseEntitySchema.infer

export const ApplicationSchema = type(BaseEntitySchema)
  .and(
    type({
      'create_time?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'created_by?': 'string',
      'last_modified_by?': 'string',
      'last_modified_time?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .configure({ ref: 'Application' })

export type Application = typeof ApplicationSchema.infer

export const ApplicationRequestSchema = type({ 'name?': 'string' }).configure({
  ref: 'ApplicationRequest',
})

export type ApplicationRequest = typeof ApplicationRequestSchema.infer

export const DataSourceTypeSchema = type(
  "'CiscoSwitchDataSource' | 'DellSwitchDataSource' | 'AristaSwitchDataSource' | 'BrocadeSwitchDataSource' | 'JuniperSwitchDataSource' | 'VCenterDataSource' | 'NSXVManagerDataSource' | 'UCSManagerDataSource' | 'HPVCManagerDataSource' | 'HPOneViewDataSource' | 'PanFirewallDataSource' | 'CheckpointFirewallDataSource'",
).configure({ ref: 'DataSourceType' })

export type DataSourceType = typeof DataSourceTypeSchema.infer

export const BaseDataSourceSchema = type({
  'enabled?': 'boolean',
  'entity_id?': 'string',
  'entity_type?': DataSourceTypeSchema,
  'fqdn?': 'string',
  'ip?': 'string',
  'nickname?': 'string',
  'notes?': 'string',
  'proxy_id?': type('string').describe('proxy vm which should register this vcenter'),
}).configure({ ref: 'BaseDataSource' })

export type BaseDataSource = typeof BaseDataSourceSchema.infer

export const PasswordCredentialsSchema = type({ password: 'string', username: 'string' }).configure(
  { ref: 'PasswordCredentials' },
)

export type PasswordCredentials = typeof PasswordCredentialsSchema.infer

export const SwitchDataSourceSchema = type(BaseDataSourceSchema)
  .and(type({ 'credentials?': PasswordCredentialsSchema }))
  .configure({ ref: 'SwitchDataSource' })

export type SwitchDataSource = typeof SwitchDataSourceSchema.infer

export const AristaSwitchDataSourceSchema = SwitchDataSourceSchema

export type AristaSwitchDataSource = typeof AristaSwitchDataSourceSchema.infer

export const BaseDataSourceRequestSchema = type({
  'enabled?': 'boolean',
  'fqdn?': 'string',
  'ip?': 'string',
  nickname: 'string',
  'notes?': 'string',
  proxy_id: type('string').describe('proxy vm which should register this vcenter'),
}).configure({ ref: 'BaseDataSourceRequest' })

export type BaseDataSourceRequest = typeof BaseDataSourceRequestSchema.infer

export const SwitchDataSourceRequestSchema = type(BaseDataSourceRequestSchema)
  .and(type({ 'credentials?': PasswordCredentialsSchema }))
  .configure({ ref: 'SwitchDataSourceRequest' })

export type SwitchDataSourceRequest = typeof SwitchDataSourceRequestSchema.infer

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type AristaSwitchDataSourceRequest = typeof AristaSwitchDataSourceRequestSchema.infer

export const ReferenceSchema = type({
  'entity_id?': 'string',
  'entity_type?': EntityTypeSchema,
}).configure({ ref: 'Reference' })

export type Reference = typeof ReferenceSchema.infer

export const BaseEventSchema = type(BaseEntitySchema)
  .and(
    type({
      'admin_state?': "'ENABLED' | 'DISABLED'",
      'anchor_entities?': type(ReferenceSchema).array(),
      'archived?': 'boolean',
      'event_tags?': 'string[]',
      'event_time_epoch_ms?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'message?': 'string',
      'related_entities?': type(ReferenceSchema).array(),
    }),
  )
  .configure({ ref: 'BaseEvent' })

export type BaseEvent = typeof BaseEventSchema.infer

export const RuleSetSchema = type({
  'firewall?': ReferenceSchema,
  'rule_set_type?': "'NSX_STANDARD' | 'NSX_REDIRECT' | 'AWS_STANDARD'",
  'rules?': type(ReferenceSchema).array(),
}).configure({ ref: 'RuleSet' })

export type RuleSet = typeof RuleSetSchema.infer

export const BaseFirewallSchema = type(BaseEntitySchema)
  .and(
    type({
      'exclusions?': type(ReferenceSchema).array(),
      'firewall_rules?': type(RuleSetSchema).array(),
    }),
  )
  .configure({ ref: 'BaseFirewall' })

export type BaseFirewall = typeof BaseFirewallSchema.infer

export const FirewallActionSchema = type(
  "'ALLOW' | 'ACCEPT' | 'DENY' | 'DROP' | 'REJECT' | 'REDIRECT' | 'DO_NOT_REDIRECT'",
).configure({ ref: 'FirewallAction' })

export type FirewallAction = typeof FirewallActionSchema.infer

export const PortRangeSchema = type({
  'display?': 'string',
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'iana_name?': 'string',
  'iana_port_display?': 'string',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PortRange' })

export type PortRange = typeof PortRangeSchema.infer

export const BaseFirewallRuleSchema = type(BaseEntitySchema)
  .and(
    type({
      'action?': FirewallActionSchema,
      'destination_any?': 'boolean',
      'destination_inversion?': 'boolean',
      'destinations?': type(ReferenceSchema).array(),
      'disabled?': 'boolean',
      'port_ranges?': type(PortRangeSchema).array(),
      'rule_id?': 'string',
      'section_id?': 'string',
      'section_name?': 'string',
      'sequence_number?': 'number.integer',
      'service_any?': 'boolean',
      'services?': type(ReferenceSchema).array(),
      'source_any?': 'boolean',
      'source_inversion?': 'boolean',
      'sources?': type(ReferenceSchema).array(),
    }),
  )
  .configure({ ref: 'BaseFirewallRule' })

export type BaseFirewallRule = typeof BaseFirewallRuleSchema.infer

export const IpV4AddressSchema = type({
  'ip_address?': 'string',
  'netmask?': 'string',
  'network_address?': 'string',
}).configure({ ref: 'IpV4Address' })

export type IpV4Address = typeof IpV4AddressSchema.infer

export const IpNumericRangeSchema = type({
  'end?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'IpNumericRange' })

export type IpNumericRange = typeof IpNumericRangeSchema.infer

export const IpAddressRangeSchema = type({ 'end_ip?': 'string', 'start_ip?': 'string' }).configure({
  ref: 'IpAddressRange',
})

export type IpAddressRange = typeof IpAddressRangeSchema.infer

export const BaseIPSetSchema = type(BaseEntitySchema)
  .and(
    type({
      'direct_destination_rules?': type(RuleSetSchema).array(),
      'direct_source_rules?': type(RuleSetSchema).array(),
      'indirect_destination_rules?': type(RuleSetSchema).array(),
      'indirect_source_rules?': type(RuleSetSchema).array(),
      'ip_addresses?': type(IpV4AddressSchema).array(),
      'ip_numeric_ranges?': type(IpNumericRangeSchema).array(),
      'ip_ranges?': type(IpAddressRangeSchema).array(),
      'parent_security_groups?': type(ReferenceSchema).array(),
      'translated_vm_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'vendor?': 'string',
      'vendor_id?': 'string',
    }),
  )
  .configure({ ref: 'BaseIPSet' })

export type BaseIPSet = typeof BaseIPSetSchema.infer

export const BaseL2NetworkSchema = type(BaseEntitySchema)
  .and(type({ 'gateways?': 'string[]', 'network_addresses?': 'string[]' }))
  .configure({ ref: 'BaseL2Network' })

export type BaseL2Network = typeof BaseL2NetworkSchema.infer

export const BaseManagerSchema = BaseEntitySchema

export type BaseManager = typeof BaseManagerSchema.infer

export const BaseNSXManagerSchema = BaseManagerSchema

export type BaseNSXManager = typeof BaseNSXManagerSchema.infer

export const GroupSchema = type(BaseEntitySchema)
  .and(type({ 'members?': type(ReferenceSchema).array() }))
  .configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const BaseSecurityGroupSchema = type(GroupSchema)
  .and(
    type({
      'direct_destination_rules?': type(RuleSetSchema).array(),
      'direct_members?': type(ReferenceSchema).array(),
      'direct_source_rules?': type(RuleSetSchema).array(),
      'excluded_members?': type(ReferenceSchema).array(),
      'indirect_destination_rules?': type(RuleSetSchema).array(),
      'indirect_source_rules?': type(RuleSetSchema).array(),
      'members?': type(ReferenceSchema).array(),
      'parents?': type(ReferenceSchema).array(),
      'translated_vm_count?': 'number.integer',
      'vendor_id?': 'string',
    }),
  )
  .configure({ ref: 'BaseSecurityGroup' })

export type BaseSecurityGroup = typeof BaseSecurityGroupSchema.infer

export const BaseServiceSchema = type(BaseEntitySchema)
  .and(type({ 'port_ranges?': type(PortRangeSchema).array(), 'protocol?': 'string' }))
  .configure({ ref: 'BaseService' })

export type BaseService = typeof BaseServiceSchema.infer

export const BaseServiceGroupSchema = GroupSchema

export type BaseServiceGroup = typeof BaseServiceGroupSchema.infer

export const BaseVirtualMachineSchema = type(BaseEntitySchema)
  .and(
    type({
      'default_gateway?': 'string',
      'destination_firewall_rules?': type(RuleSetSchema).array(),
      'ip_addresses?': type(IpV4AddressSchema).array(),
      'ip_sets?': type(ReferenceSchema).array(),
      'security_groups?': type(ReferenceSchema).array(),
      'source_firewall_rules?': type(RuleSetSchema).array(),
      'vnics?': type(ReferenceSchema).array(),
    }),
  )
  .configure({ ref: 'BaseVirtualMachine' })

export type BaseVirtualMachine = typeof BaseVirtualMachineSchema.infer

export const VlanSchema = type({ 'begin?': 'number.integer', 'end?': 'number.integer' }).configure({
  ref: 'Vlan',
})

export type Vlan = typeof VlanSchema.infer

export const BaseVnicSchema = type(BaseEntitySchema)
  .and(
    type({
      'ip_addresses?': type(IpV4AddressSchema).array(),
      'layer2_network?': ReferenceSchema,
      'vlan?': VlanSchema,
      'vm?': ReferenceSchema,
    }),
  )
  .configure({ ref: 'BaseVnic' })

export type BaseVnic = typeof BaseVnicSchema.infer

export const BrocadeSwitchDataSourceSchema = SwitchDataSourceSchema

export type BrocadeSwitchDataSource = typeof BrocadeSwitchDataSourceSchema.infer

export const BrocadeSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type BrocadeSwitchDataSourceRequest = typeof BrocadeSwitchDataSourceRequestSchema.infer

export const CheckpointFirewallDataSourceSchema = SwitchDataSourceSchema

export type CheckpointFirewallDataSource = typeof CheckpointFirewallDataSourceSchema.infer

export const CheckpointFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type CheckpointFirewallDataSourceRequest =
  typeof CheckpointFirewallDataSourceRequestSchema.infer

export const CiscoSwitchTypeSchema = type(
  "'CATALYST_3000' | 'CATALYST_4500' | 'CATALYST_6500' | 'NEXUS_5K' | 'NEXUS_7K' | 'NEXUS_9K'",
).configure({ ref: 'CiscoSwitchType' })

export type CiscoSwitchType = typeof CiscoSwitchTypeSchema.infer

export const CiscoSwitchDataSourceSchema = type(SwitchDataSourceSchema)
  .and(type({ 'switch_type?': CiscoSwitchTypeSchema }))
  .configure({ ref: 'CiscoSwitchDataSource' })

export type CiscoSwitchDataSource = typeof CiscoSwitchDataSourceSchema.infer

export const CiscoSwitchDataSourceRequestSchema = type(SwitchDataSourceRequestSchema)
  .and(type({ 'switch_type?': CiscoSwitchTypeSchema }))
  .configure({ ref: 'CiscoSwitchDataSourceRequest' })

export type CiscoSwitchDataSourceRequest = typeof CiscoSwitchDataSourceRequestSchema.infer

export const ClusterSchema = type(BaseEntitySchema)
  .and(
    type({
      'nsx_manager?': ReferenceSchema,
      'num_cpu_cores?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'num_datastores?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'num_hosts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'total_cpus?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'total_memory?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'vcenter_manager?': ReferenceSchema,
      'vendor_id?': 'string',
    }),
  )
  .configure({ ref: 'Cluster' })

export type Cluster = typeof ClusterSchema.infer

export const DataSourceEntityIdSchema = type({
  'entity_id?': type('string').describe('Entity Identifier'),
  'entity_type?': DataSourceTypeSchema,
}).configure({ ref: 'DataSourceEntityId' })

export type DataSourceEntityId = typeof DataSourceEntityIdSchema.infer

export const DataSourceListResponseSchema = type({
  'results?': type(DataSourceEntityIdSchema).array(),
  'total_count?': 'number.integer',
}).configure({ ref: 'DataSourceListResponse' })

export type DataSourceListResponse = typeof DataSourceListResponseSchema.infer

export const DatasourceHealthSchema = type({
  'health_error_code?': 'string',
  'health_message?': 'string',
  'health_status?': "'HEALTHY' | 'HEALTHY_WITH_WARNINGS' | 'UNHEALTHY'",
})
  .describe('Datasource Health state')
  .configure({ ref: 'DatasourceHealth' })

export type DatasourceHealth = typeof DatasourceHealthSchema.infer

export const DatastoreSchema = type(BaseEntitySchema)
  .and(type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }))
  .configure({ ref: 'Datastore' })

export type Datastore = typeof DatastoreSchema.infer

export const DellSwitchTypeSchema = type(
  "'FORCE_10_MXL_10' | 'POWERCONNECT_8024' | 'S4048' | 'Z9100' | 'S6000'",
).configure({ ref: 'DellSwitchType' })

export type DellSwitchType = typeof DellSwitchTypeSchema.infer

export const DellSwitchDataSourceSchema = type(SwitchDataSourceSchema)
  .and(type({ 'switch_type?': DellSwitchTypeSchema }))
  .configure({ ref: 'DellSwitchDataSource' })

export type DellSwitchDataSource = typeof DellSwitchDataSourceSchema.infer

export const DellSwitchDataSourceRequestSchema = type(SwitchDataSourceRequestSchema)
  .and(type({ 'switch_type?': DellSwitchTypeSchema }))
  .configure({ ref: 'DellSwitchDataSourceRequest' })

export type DellSwitchDataSourceRequest = typeof DellSwitchDataSourceRequestSchema.infer

export const DistributedVirtualPortgroupSchema = type(BaseEntitySchema)
  .and(
    type({
      'distributed_virtual_switch?': ReferenceSchema,
      'vcenter_manager?': ReferenceSchema,
      'vendor_id?': 'string',
    }),
  )
  .configure({ ref: 'DistributedVirtualPortgroup' })

export type DistributedVirtualPortgroup = typeof DistributedVirtualPortgroupSchema.infer

export const DistributedVirtualSwitchSchema = type(BaseEntitySchema)
  .and(
    type({
      'hosts?': type(ReferenceSchema).array(),
      'vcenter_manager?': ReferenceSchema,
      'vendor_id?': 'string',
    }),
  )
  .configure({ ref: 'DistributedVirtualSwitch' })

export type DistributedVirtualSwitch = typeof DistributedVirtualSwitchSchema.infer

export const DomainSchema = type({
  'domain_type?': "'LDAP' | 'LOCAL'",
  'value?': type('string').describe('domain value, not required for LOCAL domain'),
}).configure({ ref: 'Domain' })

export type Domain = typeof DomainSchema.infer

export const EC2FirewallSchema = BaseFirewallSchema

export type EC2Firewall = typeof EC2FirewallSchema.infer

export const EC2FirewallDirectionSchema = type("'INBOUND' | 'OUTBOUND'").configure({
  ref: 'EC2FirewallDirection',
})

export type EC2FirewallDirection = typeof EC2FirewallDirectionSchema.infer

export const EC2IPSetSchema = BaseIPSetSchema

export type EC2IPSet = typeof EC2IPSetSchema.infer

export const EC2InstanceSchema = type(BaseVirtualMachineSchema)
  .and(type({ 'region?': 'string', 'vpc?': ReferenceSchema }))
  .configure({ ref: 'EC2Instance' })

export type EC2Instance = typeof EC2InstanceSchema.infer

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export type EC2NetworkInterface = typeof EC2NetworkInterfaceSchema.infer

export const EC2SGFirewallRuleSchema = type(BaseFirewallRuleSchema)
  .and(
    type({
      'direction?': EC2FirewallDirectionSchema,
      'owner_security_group?': ReferenceSchema,
      'vpc?': ReferenceSchema,
    }),
  )
  .configure({ ref: 'EC2SGFirewallRule' })

export type EC2SGFirewallRule = typeof EC2SGFirewallRuleSchema.infer

export const EC2SecurityGroupSchema = type(BaseSecurityGroupSchema)
  .and(type({ 'region?': 'string', 'vpc?': ReferenceSchema }))
  .configure({ ref: 'EC2SecurityGroup' })

export type EC2SecurityGroup = typeof EC2SecurityGroupSchema.infer

export const EC2ServiceSchema = BaseServiceSchema

export type EC2Service = typeof EC2ServiceSchema.infer

export const EntityIdSchema = type({
  'entity_id?': type('string').describe('Entity Identifier'),
  'entity_type?': EntityTypeSchema,
}).configure({ ref: 'EntityId' })

export type EntityId = typeof EntityIdSchema.infer

export const EntityIdWithTimeSchema = type({
  'entity_id?': type('string').describe('Entity Identifier'),
  'entity_type?': EntityTypeSchema,
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'EntityIdWithTime' })

export type EntityIdWithTime = typeof EntityIdWithTimeSchema.infer

export const EntityNameSchema = type(EntityIdWithTimeSchema)
  .and(type({ 'name?': 'string' }))
  .configure({ ref: 'EntityName' })

export type EntityName = typeof EntityNameSchema.infer

export const FirewallDirectionSchema = type("'IN' | 'OUT' | 'INOUT'").configure({
  ref: 'FirewallDirection',
})

export type FirewallDirection = typeof FirewallDirectionSchema.infer

export const FlowTagSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'FlowTag' })

export type FlowTag = typeof FlowTagSchema.infer

export const ProtocolSchema = type("'TCP' | 'UDP' | 'OTHER'").configure({ ref: 'Protocol' })

export type Protocol = typeof ProtocolSchema.infer

export const FlowTrafficTypeSchema = type("'INTERNET_TRAFFIC' | 'EAST_WEST_TRAFFIC'").configure({
  ref: 'FlowTrafficType',
})

export type FlowTrafficType = typeof FlowTrafficTypeSchema.infer

export const FlowSchema = type(BaseEntitySchema)
  .and(
    type({
      'destination_cluster?': ReferenceSchema,
      'destination_datacenter?': ReferenceSchema,
      'destination_folders?': type(ReferenceSchema).array(),
      'destination_host?': ReferenceSchema,
      'destination_ip?': IpV4AddressSchema,
      'destination_ip_sets?': type(ReferenceSchema).array(),
      'destination_l2_network?': ReferenceSchema,
      'destination_resource_pool?': ReferenceSchema,
      'destination_security_groups?': type(ReferenceSchema).array(),
      'destination_security_tags?': type(ReferenceSchema).array(),
      'destination_vm?': ReferenceSchema,
      'destination_vm_tags?': 'string[]',
      'destination_vnic?': ReferenceSchema,
      'destination_vpc?': ReferenceSchema,
      'firewall_action?': FirewallActionSchema,
      'flow_tag?': type(FlowTagSchema).array(),
      'port?': PortRangeSchema,
      'protocol?': ProtocolSchema,
      'source_cluster?': ReferenceSchema,
      'source_datacenter?': ReferenceSchema,
      'source_folders?': type(ReferenceSchema).array(),
      'source_host?': ReferenceSchema,
      'source_ip?': IpV4AddressSchema,
      'source_ip_sets?': type(ReferenceSchema).array(),
      'source_l2_network?': ReferenceSchema,
      'source_resource_pool?': ReferenceSchema,
      'source_security_groups?': type(ReferenceSchema).array(),
      'source_security_tags?': type(ReferenceSchema).array(),
      'source_vm?': ReferenceSchema,
      'source_vm_tags?': 'string[]',
      'source_vnic?': ReferenceSchema,
      'source_vpc?': ReferenceSchema,
      'traffic_type?': FlowTrafficTypeSchema,
      'within_host?': 'boolean',
    }),
  )
  .configure({ ref: 'Flow' })

export type Flow = typeof FlowSchema.infer

export const FolderSchema = type(BaseEntitySchema)
  .and(type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }))
  .configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const IpAddressMembershipCriteriaSchema = type({ 'ip_addresses?': 'string[]' })
  .describe('Ip Address membership definition')
  .configure({ ref: 'IpAddressMembershipCriteria' })

export type IpAddressMembershipCriteria = typeof IpAddressMembershipCriteriaSchema.infer

export const SearchMembershipCriteriaSchema = type({
  'entity_type?': AllEntityTypeSchema,
  'filter?': type('string').describe('As defined in search end point'),
}).configure({ ref: 'SearchMembershipCriteria' })

export type SearchMembershipCriteria = typeof SearchMembershipCriteriaSchema.infer

export const GroupMembershipCriteriaSchema = type({
  'ip_address_membership_criteria?': IpAddressMembershipCriteriaSchema,
  'membership_type?': "'SearchMembershipCriteria' | 'IPAddressMembershipCriteria'",
  'search_membership_criteria?': SearchMembershipCriteriaSchema,
})
  .describe('EntityType currently restricted to VirtualMachine')
  .configure({ ref: 'GroupMembershipCriteria' })

export type GroupMembershipCriteria = typeof GroupMembershipCriteriaSchema.infer

export const HPOneViewManagerDataSourceSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSource = typeof HPOneViewManagerDataSourceSchema.infer

export const HPOneViewManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceRequest = typeof HPOneViewManagerDataSourceRequestSchema.infer

export const HPVCManagerDataSourceSchema = SwitchDataSourceSchema

export type HPVCManagerDataSource = typeof HPVCManagerDataSourceSchema.infer

export const HPVCManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceRequest = typeof HPVCManagerDataSourceRequestSchema.infer

export const HostSchema = type(BaseEntitySchema)
  .and(
    type({
      'cluster?': ReferenceSchema,
      'connection_state?': 'string',
      'datastores?': type(ReferenceSchema).array(),
      'maintenance_mode?': 'string',
      'nsx_manager?': ReferenceSchema,
      'service_tag?': 'string',
      'vcenter_manager?': ReferenceSchema,
      'vendor_id?': 'string',
      'vm_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'vmknics?': type(ReferenceSchema).array(),
    }),
  )
  .configure({ ref: 'Host' })

export type Host = typeof HostSchema.infer

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export type JuniperSwitchDataSource = typeof JuniperSwitchDataSourceSchema.infer

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type JuniperSwitchDataSourceRequest = typeof JuniperSwitchDataSourceRequestSchema.infer

export const MetaEntityTypeSchema = type(
  "'Group' | 'BaseSecurityGroup' | 'BaseEvent' | 'BaseVirtualMachine' | 'BaseFirewallRule' | 'BaseIPSet' | 'BaseL2Network' | 'BaseManager' | 'BaseNSXManager' | 'BaseFirewall' | 'BaseService' | 'BaseServiceGroup' | 'BaseVnic'",
).configure({ ref: 'MetaEntityType' })

export type MetaEntityType = typeof MetaEntityTypeSchema.infer

export const MicroSecGroupSchema = type({ 'entity?': ReferenceSchema }).configure({
  ref: 'MicroSecGroup',
})

export type MicroSecGroup = typeof MicroSecGroupSchema.infer

export const NSXControllerDataCollectionSchema = type({
  'controller_password?': 'string',
  'enabled?': 'boolean',
}).configure({ ref: 'NSXControllerDataCollection' })

export type NSXControllerDataCollection = typeof NSXControllerDataCollectionSchema.infer

export const NSXDistributedFirewallSchema = type(BaseFirewallSchema)
  .and(type({ 'vendor_id?': 'string' }))
  .configure({ ref: 'NSXDistributedFirewall' })

export type NSXDistributedFirewall = typeof NSXDistributedFirewallSchema.infer

export const ScopeEnumSchema = type("'UNIVERSAL' | 'GLOBAL'").configure({ ref: 'ScopeEnum' })

export type ScopeEnum = typeof ScopeEnumSchema.infer

export const NSXFirewallRuleSchema = type(BaseFirewallRuleSchema)
  .and(
    type({
      'direction?': FirewallDirectionSchema,
      'logging_enabled?': 'boolean',
      'nsx_managers?': type(ReferenceSchema).array(),
      'scope?': ScopeEnumSchema,
    }),
  )
  .configure({ ref: 'NSXFirewallRule' })

export type NSXFirewallRule = typeof NSXFirewallRuleSchema.infer

export const NSXIPSetSchema = type(BaseIPSetSchema)
  .and(type({ 'nsx_managers?': type(ReferenceSchema).array(), 'scope?': ScopeEnumSchema }))
  .configure({ ref: 'NSXIPSet' })

export type NSXIPSet = typeof NSXIPSetSchema.infer

export const NSXRedirectRuleSchema = type(BaseFirewallRuleSchema)
  .and(
    type({
      'direction?': FirewallDirectionSchema,
      'logging_enabled?': 'boolean',
      'service_profile?': 'string',
    }),
  )
  .configure({ ref: 'NSXRedirectRule' })

export type NSXRedirectRule = typeof NSXRedirectRuleSchema.infer

export const NSXSecurityGroupSchema = type(BaseSecurityGroupSchema)
  .and(
    type({
      'ip_sets?': type(ReferenceSchema).array(),
      'nsx_managers?': type(ReferenceSchema).array(),
      'scope?': ScopeEnumSchema,
      'security_tags?': type(ReferenceSchema).array(),
    }),
  )
  .configure({ ref: 'NSXSecurityGroup' })

export type NSXSecurityGroup = typeof NSXSecurityGroupSchema.infer

export const NSXServiceSchema = type(BaseServiceSchema)
  .and(
    type({
      'nsx_managers?': type(ReferenceSchema).array(),
      'scope?': ScopeEnumSchema,
      'vendor_id?': 'string',
    }),
  )
  .configure({ ref: 'NSXService' })

export type NSXService = typeof NSXServiceSchema.infer

export const NSXServiceGroupSchema = type(BaseServiceGroupSchema)
  .and(
    type({
      'nsx_managers?': type(ReferenceSchema).array(),
      'scope?': ScopeEnumSchema,
      'vendor_id?': 'string',
    }),
  )
  .configure({ ref: 'NSXServiceGroup' })

export type NSXServiceGroup = typeof NSXServiceGroupSchema.infer

export const NSXVManagerSchema = type(BaseNSXManagerSchema)
  .and(
    type({
      'fqdn?': 'string',
      'ip_address?': IpV4AddressSchema,
      'primary_nsx_manager?': ReferenceSchema,
      'role?': 'string',
      'version?': 'string',
      'vm?': ReferenceSchema,
    }),
  )
  .configure({ ref: 'NSXVManager' })

export type NSXVManager = typeof NSXVManagerSchema.infer

export const NSXVManagerDataSourceSchema = type(BaseDataSourceSchema)
  .and(
    type({
      'central_cli_enabled?': 'boolean',
      'credentials?': PasswordCredentialsSchema,
      'ipfix_enabled?': 'boolean',
      'vcenter_id?': type('string').describe('Associated vcenter data source entity Id'),
    }),
  )
  .configure({ ref: 'NSXVManagerDataSource' })

export type NSXVManagerDataSource = typeof NSXVManagerDataSourceSchema.infer

export const NSXVManagerDataSourceRequestSchema = type(BaseDataSourceRequestSchema)
  .and(
    type({
      'central_cli_enabled?': 'boolean',
      credentials: PasswordCredentialsSchema,
      'ipfix_enabled?': 'boolean',
      vcenter_id: type('string').describe('Associated vcenter data source entity Id'),
    }),
  )
  .configure({ ref: 'NSXVManagerDataSourceRequest' })

export type NSXVManagerDataSourceRequest = typeof NSXVManagerDataSourceRequestSchema.infer

export const NameRequestParamSchema = type({
  'entity_id?': 'string',
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'NameRequestParam' })

export type NameRequestParam = typeof NameRequestParamSchema.infer

export const NamesRequestSchema = type({
  'entities?': type(NameRequestParamSchema).array(),
}).configure({ ref: 'NamesRequest' })

export type NamesRequest = typeof NamesRequestSchema.infer

export const NamesResponseSchema = type({ 'entities?': type(EntityNameSchema).array() }).configure({
  ref: 'NamesResponse',
})

export type NamesResponse = typeof NamesResponseSchema.infer

export const NodeTypeSchema = type("'Node'").configure({ ref: 'NodeType' })

export type NodeType = typeof NodeTypeSchema.infer

export const NodeSchema = type({
  'entity_type?': NodeTypeSchema,
  'id?': 'string',
  'ip_address?': 'string',
  'name?': 'string',
  'node_id?': 'string',
  'node_type?': "'PROXY_VM' | 'PLATFORM_VM'",
}).configure({ ref: 'Node' })

export type Node = typeof NodeSchema.infer

export const NodeIdSchema = type({
  'entity_type?': NodeTypeSchema,
  'id?': type('string').describe('Entity Identifier'),
}).configure({ ref: 'NodeId' })

export type NodeId = typeof NodeIdSchema.infer

export const NodeListResultSchema = type({
  'results?': type(NodeIdSchema).array(),
  'total_count?': 'number.integer',
}).configure({ ref: 'NodeListResult' })

export type NodeListResult = typeof NodeListResultSchema.infer

export const PagedListResponseSchema = type({
  'cursor?': 'string',
  'end_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'results?': type(EntityIdSchema).array(),
  'start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_count?': 'number.integer',
}).configure({ ref: 'PagedListResponse' })

export type PagedListResponse = typeof PagedListResponseSchema.infer

export const PagedListResponseWithTimeSchema = type({
  'cursor?': 'string',
  'end_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'results?': type(EntityIdWithTimeSchema).array(),
  'start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_count?': 'number.integer',
}).configure({ ref: 'PagedListResponseWithTime' })

export type PagedListResponseWithTime = typeof PagedListResponseWithTimeSchema.infer

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export type PanFirewallDataSource = typeof PanFirewallDataSourceSchema.infer

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type PanFirewallDataSourceRequest = typeof PanFirewallDataSourceRequestSchema.infer

export const ProblemEventSchema = type(BaseEventSchema)
  .and(
    type({
      'event_close_time_epoch_ms?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'severity?': "'CRITICAL' | 'MODERATE' | 'WARNING' | 'INFO'",
    }),
  )
  .configure({ ref: 'ProblemEvent' })

export type ProblemEvent = typeof ProblemEventSchema.infer

export const SimplePortRangeSchema = type({
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'SimplePortRange' })

export type SimplePortRange = typeof SimplePortRangeSchema.infer

export const RecommendedRuleSchema = type({
  'action?': "'ALLOW' | 'DROP'",
  'destinations?': type(ReferenceSchema).array(),
  'port_ranges?': type(SimplePortRangeSchema).array(),
  'protocols?': 'string[]',
  'sources?': type(ReferenceSchema).array(),
}).configure({ ref: 'RecommendedRule' })

export type RecommendedRule = typeof RecommendedRuleSchema.infer

export const TimeRangeSchema = type({
  'end_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'TimeRange' })

export type TimeRange = typeof TimeRangeSchema.infer

export const RecommendedRulesSchema = type({
  'results?': type(RecommendedRuleSchema).array(),
  'time_range?': TimeRangeSchema,
}).configure({ ref: 'RecommendedRules' })

export type RecommendedRules = typeof RecommendedRulesSchema.infer

export const RecommendedRulesRequestSchema = type({
  'group_1?': MicroSecGroupSchema,
  'group_2?': MicroSecGroupSchema,
  'time_range?': TimeRangeSchema,
}).configure({ ref: 'RecommendedRulesRequest' })

export type RecommendedRulesRequest = typeof RecommendedRulesRequestSchema.infer

export const ResourcePoolSchema = type(BaseEntitySchema)
  .and(type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }))
  .configure({ ref: 'ResourcePool' })

export type ResourcePool = typeof ResourcePoolSchema.infer

export const SNMP2cConfigSchema = type({ 'community_string?': 'string' }).configure({
  ref: 'SNMP2cConfig',
})

export type SNMP2cConfig = typeof SNMP2cConfigSchema.infer

export const SNMP3ConfigSchema = type({
  'authentication_password?': 'string',
  'authentication_type?': "'NO_AUTH' | 'MD5' | 'SHA'",
  'context_name?': 'string',
  'privacy_password?': 'string',
  'privacy_type?': "'AES' | 'DES' | 'AES128' | 'AES192' | 'AES256' | '3DES' | 'NO_PRIV'",
  'username?': 'string',
}).configure({ ref: 'SNMP3Config' })

export type SNMP3Config = typeof SNMP3ConfigSchema.infer

export const SNMPConfigSchema = type({
  'config_snmp_2c?': SNMP2cConfigSchema,
  'config_snmp_3?': SNMP3ConfigSchema,
  'snmp_enabled?': 'boolean',
  'snmp_version?': "'v2c' | 'v3'",
}).configure({ ref: 'SNMPConfig' })

export type SNMPConfig = typeof SNMPConfigSchema.infer

export const SortByClauseSchema = type({
  'field?': 'string',
  'order?': "'ASC' | 'DESC'",
}).configure({ ref: 'SortByClause' })

export type SortByClause = typeof SortByClauseSchema.infer

export const SearchRequestSchema = type({
  'cursor?': 'string',
  'entity_type?': AllEntityTypeSchema,
  'filter?': type('string').describe('query filter'),
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort_by?': SortByClauseSchema,
  'time_range?': TimeRangeSchema,
}).configure({ ref: 'SearchRequest' })

export type SearchRequest = typeof SearchRequestSchema.infer

export const SecurityTagSchema = type(BaseEntitySchema)
  .and(
    type({
      'description?': 'string',
      'direct_security_groups?': type(ReferenceSchema).array(),
      'nsx_manager?': ReferenceSchema,
      'security_groups?': type(ReferenceSchema).array(),
      'vendor_id?': 'string',
    }),
  )
  .configure({ ref: 'SecurityTag' })

export type SecurityTag = typeof SecurityTagSchema.infer

export const SimpleListResponseSchema = type({
  'results?': type(EntityIdSchema).array(),
  'total_count?': 'number.integer',
}).configure({ ref: 'SimpleListResponse' })

export type SimpleListResponse = typeof SimpleListResponseSchema.infer

export const TierSchema = type(BaseEntitySchema)
  .and(
    type({
      'application?': ReferenceSchema,
      'group_membership_criteria?': type(GroupMembershipCriteriaSchema).array(),
    }),
  )
  .configure({ ref: 'Tier' })

export type Tier = typeof TierSchema.infer

export const TierListResponseSchema = type({ 'results?': type(TierSchema).array() }).configure({
  ref: 'TierListResponse',
})

export type TierListResponse = typeof TierListResponseSchema.infer

export const TierRequestSchema = type({
  'group_membership_criteria?': type(GroupMembershipCriteriaSchema).array(),
  'name?': 'string',
}).configure({ ref: 'TierRequest' })

export type TierRequest = typeof TierRequestSchema.infer

export const TokenSchema = type({
  'expiry?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('expiry epoch time in secs.'),
  'token?': 'string',
}).configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export type UCSManagerDataSource = typeof UCSManagerDataSourceSchema.infer

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceRequest = typeof UCSManagerDataSourceRequestSchema.infer

export const UserCredentialSchema = type({
  'domain?': DomainSchema,
  'password?': 'string',
  'username?': 'string',
}).configure({ ref: 'UserCredential' })

export type UserCredential = typeof UserCredentialSchema.infer

export const VCDatacenterSchema = type(BaseEntitySchema)
  .and(type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }))
  .configure({ ref: 'VCDatacenter' })

export type VCDatacenter = typeof VCDatacenterSchema.infer

export const VCenterDataSourceSchema = type(BaseDataSourceSchema)
  .and(type({ 'credentials?': PasswordCredentialsSchema }))
  .configure({ ref: 'VCenterDataSource' })

export type VCenterDataSource = typeof VCenterDataSourceSchema.infer

export const VCenterDataSourceRequestSchema = type(BaseDataSourceRequestSchema)
  .and(type({ 'credentials?': PasswordCredentialsSchema }))
  .configure({ ref: 'VCenterDataSourceRequest' })

export type VCenterDataSourceRequest = typeof VCenterDataSourceRequestSchema.infer

export const VCenterManagerSchema = type(BaseManagerSchema)
  .and(
    type({
      'fqdn?': 'string',
      'ip_address?': IpV4AddressSchema,
      'nsx_manager?': ReferenceSchema,
      'vm?': ReferenceSchema,
    }),
  )
  .configure({ ref: 'VCenterManager' })

export type VCenterManager = typeof VCenterManagerSchema.infer

export const VPCSchema = type(BaseEntitySchema)
  .and(
    type({
      'cidr_block?': IpV4AddressSchema,
      'default_vpc?': 'boolean',
      'last_synched_time?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'region?': 'string',
      'state?': 'string',
      'vendor_id?': 'string',
    }),
  )
  .configure({ ref: 'VPC' })

export type VPC = typeof VPCSchema.infer

export const VersionResponseSchema = type({ 'api_version?': 'string' }).configure({
  ref: 'VersionResponse',
})

export type VersionResponse = typeof VersionResponseSchema.infer

export const VirtualMachineSchema = type(BaseVirtualMachineSchema)
  .and(
    type({
      'applied_to_destination_rules?': type(RuleSetSchema).array(),
      'applied_to_source_rules?': type(RuleSetSchema).array(),
      'cluster?': ReferenceSchema,
      'datacenter?': ReferenceSchema,
      'datastores?': type(ReferenceSchema).array(),
      'destination_inversion_rules?': type(RuleSetSchema).array(),
      'folders?': type(ReferenceSchema).array(),
      'host?': ReferenceSchema,
      'layer2_networks?': type(ReferenceSchema).array(),
      'nsx_manager?': ReferenceSchema,
      'resource_pool?': ReferenceSchema,
      'security_tags?': type(ReferenceSchema).array(),
      'source_inversion_rules?': type(RuleSetSchema).array(),
      'vcenter_manager?': ReferenceSchema,
      'vendor_id?': 'string',
      'vlans?': type(VlanSchema).array(),
    }),
  )
  .configure({ ref: 'VirtualMachine' })

export type VirtualMachine = typeof VirtualMachineSchema.infer

export const VlanL2NetworkSchema = type(BaseL2NetworkSchema)
  .and(
    type({
      'distributed_virtual_portgroups?': type(ReferenceSchema).array(),
      'distributed_virtual_switches?': type(ReferenceSchema).array(),
      'vlan_id?': 'string',
    }),
  )
  .configure({ ref: 'VlanL2Network' })

export type VlanL2Network = typeof VlanL2NetworkSchema.infer

export const VmknicSchema = type(BaseEntitySchema)
  .and(
    type({
      'host?': ReferenceSchema,
      'ip_addresses?': type(IpV4AddressSchema).array(),
      'layer2_network?': ReferenceSchema,
      'vlan?': VlanSchema,
    }),
  )
  .configure({ ref: 'Vmknic' })

export type Vmknic = typeof VmknicSchema.infer

export const VnicSchema = BaseVnicSchema

export type Vnic = typeof VnicSchema.infer

export const VxlanLayer2NetworkSchema = type(BaseL2NetworkSchema)
  .and(
    type({
      'nsx_managers?': type(ReferenceSchema).array(),
      'scope?': ScopeEnumSchema,
      'segment_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'vteps?': type(ReferenceSchema).array(),
    }),
  )
  .configure({ ref: 'VxlanLayer2Network' })

export type VxlanLayer2Network = typeof VxlanLayer2NetworkSchema.infer

export const CursorParamsSchema = resolver(type('string'))
export const EndTimeParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const IdentifierParamsSchema = resolver(type('string'))
export const SizeParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const StartTimeParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const TimeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)

export const ApiKeyAuthSecurityScheme = {
  description: 'API Key - NetworkInsight {token}',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const SNMPConfigRequestBody = {
  content: { 'application/json': { schema: resolver(SNMPConfigSchema) } },
}
