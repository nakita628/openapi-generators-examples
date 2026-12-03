import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AllEntityTypeSchema = type.enumerated(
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

export type AllEntityType = typeof AllEntityTypeSchema.infer

export const ErrorDetailSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
  'target?': 'string[]',
})

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ApiErrorSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'details?': type(ErrorDetailSchema).array(),
  'message?': 'string',
})

export type ApiError = typeof ApiErrorSchema.infer

export const EntityTypeSchema = type.enumerated(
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

export type EntityType = typeof EntityTypeSchema.infer

export const BaseEntitySchema = type({
  'entity_id?': 'string',
  'entity_type?': EntityTypeSchema,
  'name?': 'string',
})

export type BaseEntity = typeof BaseEntitySchema.infer

export const ApplicationSchema = type(BaseEntitySchema).and(
  type({
    'create_time?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'created_by?': 'string',
    'last_modified_by?': 'string',
    'last_modified_time?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
)

export type Application = typeof ApplicationSchema.infer

export const ApplicationRequestSchema = type({ 'name?': 'string' })

export type ApplicationRequest = typeof ApplicationRequestSchema.infer

export const DataSourceTypeSchema = type(
  "'CiscoSwitchDataSource' | 'DellSwitchDataSource' | 'AristaSwitchDataSource' | 'BrocadeSwitchDataSource' | 'JuniperSwitchDataSource' | 'VCenterDataSource' | 'NSXVManagerDataSource' | 'UCSManagerDataSource' | 'HPVCManagerDataSource' | 'HPOneViewDataSource' | 'PanFirewallDataSource' | 'CheckpointFirewallDataSource'",
)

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
})

export type BaseDataSource = typeof BaseDataSourceSchema.infer

export const PasswordCredentialsSchema = type({ password: 'string', username: 'string' })

export type PasswordCredentials = typeof PasswordCredentialsSchema.infer

export const SwitchDataSourceSchema = type(BaseDataSourceSchema).and(
  type({ 'credentials?': PasswordCredentialsSchema }),
)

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
})

export type BaseDataSourceRequest = typeof BaseDataSourceRequestSchema.infer

export const SwitchDataSourceRequestSchema = type(BaseDataSourceRequestSchema).and(
  type({ 'credentials?': PasswordCredentialsSchema }),
)

export type SwitchDataSourceRequest = typeof SwitchDataSourceRequestSchema.infer

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type AristaSwitchDataSourceRequest = typeof AristaSwitchDataSourceRequestSchema.infer

export const ReferenceSchema = type({ 'entity_id?': 'string', 'entity_type?': EntityTypeSchema })

export type Reference = typeof ReferenceSchema.infer

export const BaseEventSchema = type(BaseEntitySchema).and(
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
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'message?': 'string',
    'related_entities?': type(ReferenceSchema).array(),
  }),
)

export type BaseEvent = typeof BaseEventSchema.infer

export const RuleSetSchema = type({
  'firewall?': ReferenceSchema,
  'rule_set_type?': "'NSX_STANDARD' | 'NSX_REDIRECT' | 'AWS_STANDARD'",
  'rules?': type(ReferenceSchema).array(),
})

export type RuleSet = typeof RuleSetSchema.infer

export const BaseFirewallSchema = type(BaseEntitySchema).and(
  type({
    'exclusions?': type(ReferenceSchema).array(),
    'firewall_rules?': type(RuleSetSchema).array(),
  }),
)

export type BaseFirewall = typeof BaseFirewallSchema.infer

export const FirewallActionSchema = type(
  "'ALLOW' | 'ACCEPT' | 'DENY' | 'DROP' | 'REJECT' | 'REDIRECT' | 'DO_NOT_REDIRECT'",
)

export type FirewallAction = typeof FirewallActionSchema.infer

export const PortRangeSchema = type({
  'display?': 'string',
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'iana_name?': 'string',
  'iana_port_display?': 'string',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PortRange = typeof PortRangeSchema.infer

export const BaseFirewallRuleSchema = type(BaseEntitySchema).and(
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

export type BaseFirewallRule = typeof BaseFirewallRuleSchema.infer

export const IpV4AddressSchema = type({
  'ip_address?': 'string',
  'netmask?': 'string',
  'network_address?': 'string',
})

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
})

export type IpNumericRange = typeof IpNumericRangeSchema.infer

export const IpAddressRangeSchema = type({ 'end_ip?': 'string', 'start_ip?': 'string' })

export type IpAddressRange = typeof IpAddressRangeSchema.infer

export const BaseIPSetSchema = type(BaseEntitySchema).and(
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

export type BaseIPSet = typeof BaseIPSetSchema.infer

export const BaseL2NetworkSchema = type(BaseEntitySchema).and(
  type({ 'gateways?': 'string[]', 'network_addresses?': 'string[]' }),
)

export type BaseL2Network = typeof BaseL2NetworkSchema.infer

export const BaseManagerSchema = BaseEntitySchema

export type BaseManager = typeof BaseManagerSchema.infer

export const BaseNSXManagerSchema = BaseManagerSchema

export type BaseNSXManager = typeof BaseNSXManagerSchema.infer

export const GroupSchema = type(BaseEntitySchema).and(
  type({ 'members?': type(ReferenceSchema).array() }),
)

export type Group = typeof GroupSchema.infer

export const BaseSecurityGroupSchema = type(GroupSchema).and(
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

export type BaseSecurityGroup = typeof BaseSecurityGroupSchema.infer

export const BaseServiceSchema = type(BaseEntitySchema).and(
  type({ 'port_ranges?': type(PortRangeSchema).array(), 'protocol?': 'string' }),
)

export type BaseService = typeof BaseServiceSchema.infer

export const BaseServiceGroupSchema = GroupSchema

export type BaseServiceGroup = typeof BaseServiceGroupSchema.infer

export const BaseVirtualMachineSchema = type(BaseEntitySchema).and(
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

export type BaseVirtualMachine = typeof BaseVirtualMachineSchema.infer

export const VlanSchema = type({ 'begin?': 'number.integer', 'end?': 'number.integer' })

export type Vlan = typeof VlanSchema.infer

export const BaseVnicSchema = type(BaseEntitySchema).and(
  type({
    'ip_addresses?': type(IpV4AddressSchema).array(),
    'layer2_network?': ReferenceSchema,
    'vlan?': VlanSchema,
    'vm?': ReferenceSchema,
  }),
)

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
)

export type CiscoSwitchType = typeof CiscoSwitchTypeSchema.infer

export const CiscoSwitchDataSourceSchema = type(SwitchDataSourceSchema).and(
  type({ 'switch_type?': CiscoSwitchTypeSchema }),
)

export type CiscoSwitchDataSource = typeof CiscoSwitchDataSourceSchema.infer

export const CiscoSwitchDataSourceRequestSchema = type(SwitchDataSourceRequestSchema).and(
  type({ 'switch_type?': CiscoSwitchTypeSchema }),
)

export type CiscoSwitchDataSourceRequest = typeof CiscoSwitchDataSourceRequestSchema.infer

export const ClusterSchema = type(BaseEntitySchema).and(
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
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'vcenter_manager?': ReferenceSchema,
    'vendor_id?': 'string',
  }),
)

export type Cluster = typeof ClusterSchema.infer

export const DataSourceEntityIdSchema = type({
  'entity_id?': type('string').describe('Entity Identifier'),
  'entity_type?': DataSourceTypeSchema,
})

export type DataSourceEntityId = typeof DataSourceEntityIdSchema.infer

export const DataSourceListResponseSchema = type({
  'results?': type(DataSourceEntityIdSchema).array(),
  'total_count?': 'number.integer',
})

export type DataSourceListResponse = typeof DataSourceListResponseSchema.infer

export const DatasourceHealthSchema = type({
  'health_error_code?': 'string',
  'health_message?': 'string',
  'health_status?': "'HEALTHY' | 'HEALTHY_WITH_WARNINGS' | 'UNHEALTHY'",
}).describe('Datasource Health state')

export type DatasourceHealth = typeof DatasourceHealthSchema.infer

export const DatastoreSchema = type(BaseEntitySchema).and(
  type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }),
)

export type Datastore = typeof DatastoreSchema.infer

export const DellSwitchTypeSchema = type(
  "'FORCE_10_MXL_10' | 'POWERCONNECT_8024' | 'S4048' | 'Z9100' | 'S6000'",
)

export type DellSwitchType = typeof DellSwitchTypeSchema.infer

export const DellSwitchDataSourceSchema = type(SwitchDataSourceSchema).and(
  type({ 'switch_type?': DellSwitchTypeSchema }),
)

export type DellSwitchDataSource = typeof DellSwitchDataSourceSchema.infer

export const DellSwitchDataSourceRequestSchema = type(SwitchDataSourceRequestSchema).and(
  type({ 'switch_type?': DellSwitchTypeSchema }),
)

export type DellSwitchDataSourceRequest = typeof DellSwitchDataSourceRequestSchema.infer

export const DistributedVirtualPortgroupSchema = type(BaseEntitySchema).and(
  type({
    'distributed_virtual_switch?': ReferenceSchema,
    'vcenter_manager?': ReferenceSchema,
    'vendor_id?': 'string',
  }),
)

export type DistributedVirtualPortgroup = typeof DistributedVirtualPortgroupSchema.infer

export const DistributedVirtualSwitchSchema = type(BaseEntitySchema).and(
  type({
    'hosts?': type(ReferenceSchema).array(),
    'vcenter_manager?': ReferenceSchema,
    'vendor_id?': 'string',
  }),
)

export type DistributedVirtualSwitch = typeof DistributedVirtualSwitchSchema.infer

export const DomainSchema = type({
  'domain_type?': "'LDAP' | 'LOCAL'",
  'value?': type('string').describe('domain value, not required for LOCAL domain'),
})

export type Domain = typeof DomainSchema.infer

export const EC2FirewallSchema = BaseFirewallSchema

export type EC2Firewall = typeof EC2FirewallSchema.infer

export const EC2FirewallDirectionSchema = type("'INBOUND' | 'OUTBOUND'")

export type EC2FirewallDirection = typeof EC2FirewallDirectionSchema.infer

export const EC2IPSetSchema = BaseIPSetSchema

export type EC2IPSet = typeof EC2IPSetSchema.infer

export const EC2InstanceSchema = type(BaseVirtualMachineSchema).and(
  type({ 'region?': 'string', 'vpc?': ReferenceSchema }),
)

export type EC2Instance = typeof EC2InstanceSchema.infer

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export type EC2NetworkInterface = typeof EC2NetworkInterfaceSchema.infer

export const EC2SGFirewallRuleSchema = type(BaseFirewallRuleSchema).and(
  type({
    'direction?': EC2FirewallDirectionSchema,
    'owner_security_group?': ReferenceSchema,
    'vpc?': ReferenceSchema,
  }),
)

export type EC2SGFirewallRule = typeof EC2SGFirewallRuleSchema.infer

export const EC2SecurityGroupSchema = type(BaseSecurityGroupSchema).and(
  type({ 'region?': 'string', 'vpc?': ReferenceSchema }),
)

export type EC2SecurityGroup = typeof EC2SecurityGroupSchema.infer

export const EC2ServiceSchema = BaseServiceSchema

export type EC2Service = typeof EC2ServiceSchema.infer

export const EntityIdSchema = type({
  'entity_id?': type('string').describe('Entity Identifier'),
  'entity_type?': EntityTypeSchema,
})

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
})

export type EntityIdWithTime = typeof EntityIdWithTimeSchema.infer

export const EntityNameSchema = type(EntityIdWithTimeSchema).and(type({ 'name?': 'string' }))

export type EntityName = typeof EntityNameSchema.infer

export const FirewallDirectionSchema = type("'IN' | 'OUT' | 'INOUT'")

export type FirewallDirection = typeof FirewallDirectionSchema.infer

export const FlowTagSchema = type.enumerated(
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

export type FlowTag = typeof FlowTagSchema.infer

export const ProtocolSchema = type("'TCP' | 'UDP' | 'OTHER'")

export type Protocol = typeof ProtocolSchema.infer

export const FlowTrafficTypeSchema = type("'INTERNET_TRAFFIC' | 'EAST_WEST_TRAFFIC'")

export type FlowTrafficType = typeof FlowTrafficTypeSchema.infer

export const FlowSchema = type(BaseEntitySchema).and(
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

export type Flow = typeof FlowSchema.infer

export const FolderSchema = type(BaseEntitySchema).and(
  type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }),
)

export type Folder = typeof FolderSchema.infer

export const IpAddressMembershipCriteriaSchema = type({ 'ip_addresses?': 'string[]' }).describe(
  'Ip Address membership definition',
)

export type IpAddressMembershipCriteria = typeof IpAddressMembershipCriteriaSchema.infer

export const SearchMembershipCriteriaSchema = type({
  'entity_type?': AllEntityTypeSchema,
  'filter?': type('string').describe('As defined in search end point'),
})

export type SearchMembershipCriteria = typeof SearchMembershipCriteriaSchema.infer

export const GroupMembershipCriteriaSchema = type({
  'ip_address_membership_criteria?': IpAddressMembershipCriteriaSchema,
  'membership_type?': "'SearchMembershipCriteria' | 'IPAddressMembershipCriteria'",
  'search_membership_criteria?': SearchMembershipCriteriaSchema,
}).describe('EntityType currently restricted to VirtualMachine')

export type GroupMembershipCriteria = typeof GroupMembershipCriteriaSchema.infer

export const HPOneViewManagerDataSourceSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSource = typeof HPOneViewManagerDataSourceSchema.infer

export const HPOneViewManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceRequest = typeof HPOneViewManagerDataSourceRequestSchema.infer

export const HPVCManagerDataSourceSchema = SwitchDataSourceSchema

export type HPVCManagerDataSource = typeof HPVCManagerDataSourceSchema.infer

export const HPVCManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceRequest = typeof HPVCManagerDataSourceRequestSchema.infer

export const HostSchema = type(BaseEntitySchema).and(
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

export type Host = typeof HostSchema.infer

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export type JuniperSwitchDataSource = typeof JuniperSwitchDataSourceSchema.infer

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type JuniperSwitchDataSourceRequest = typeof JuniperSwitchDataSourceRequestSchema.infer

export const MetaEntityTypeSchema = type(
  "'Group' | 'BaseSecurityGroup' | 'BaseEvent' | 'BaseVirtualMachine' | 'BaseFirewallRule' | 'BaseIPSet' | 'BaseL2Network' | 'BaseManager' | 'BaseNSXManager' | 'BaseFirewall' | 'BaseService' | 'BaseServiceGroup' | 'BaseVnic'",
)

export type MetaEntityType = typeof MetaEntityTypeSchema.infer

export const MicroSecGroupSchema = type({ 'entity?': ReferenceSchema })

export type MicroSecGroup = typeof MicroSecGroupSchema.infer

export const NSXControllerDataCollectionSchema = type({
  'controller_password?': 'string',
  'enabled?': 'boolean',
})

export type NSXControllerDataCollection = typeof NSXControllerDataCollectionSchema.infer

export const NSXDistributedFirewallSchema = type(BaseFirewallSchema).and(
  type({ 'vendor_id?': 'string' }),
)

export type NSXDistributedFirewall = typeof NSXDistributedFirewallSchema.infer

export const ScopeEnumSchema = type("'UNIVERSAL' | 'GLOBAL'")

export type ScopeEnum = typeof ScopeEnumSchema.infer

export const NSXFirewallRuleSchema = type(BaseFirewallRuleSchema).and(
  type({
    'direction?': FirewallDirectionSchema,
    'logging_enabled?': 'boolean',
    'nsx_managers?': type(ReferenceSchema).array(),
    'scope?': ScopeEnumSchema,
  }),
)

export type NSXFirewallRule = typeof NSXFirewallRuleSchema.infer

export const NSXIPSetSchema = type(BaseIPSetSchema).and(
  type({ 'nsx_managers?': type(ReferenceSchema).array(), 'scope?': ScopeEnumSchema }),
)

export type NSXIPSet = typeof NSXIPSetSchema.infer

export const NSXRedirectRuleSchema = type(BaseFirewallRuleSchema).and(
  type({
    'direction?': FirewallDirectionSchema,
    'logging_enabled?': 'boolean',
    'service_profile?': 'string',
  }),
)

export type NSXRedirectRule = typeof NSXRedirectRuleSchema.infer

export const NSXSecurityGroupSchema = type(BaseSecurityGroupSchema).and(
  type({
    'ip_sets?': type(ReferenceSchema).array(),
    'nsx_managers?': type(ReferenceSchema).array(),
    'scope?': ScopeEnumSchema,
    'security_tags?': type(ReferenceSchema).array(),
  }),
)

export type NSXSecurityGroup = typeof NSXSecurityGroupSchema.infer

export const NSXServiceSchema = type(BaseServiceSchema).and(
  type({
    'nsx_managers?': type(ReferenceSchema).array(),
    'scope?': ScopeEnumSchema,
    'vendor_id?': 'string',
  }),
)

export type NSXService = typeof NSXServiceSchema.infer

export const NSXServiceGroupSchema = type(BaseServiceGroupSchema).and(
  type({
    'nsx_managers?': type(ReferenceSchema).array(),
    'scope?': ScopeEnumSchema,
    'vendor_id?': 'string',
  }),
)

export type NSXServiceGroup = typeof NSXServiceGroupSchema.infer

export const NSXVManagerSchema = type(BaseNSXManagerSchema).and(
  type({
    'fqdn?': 'string',
    'ip_address?': IpV4AddressSchema,
    'primary_nsx_manager?': ReferenceSchema,
    'role?': 'string',
    'version?': 'string',
    'vm?': ReferenceSchema,
  }),
)

export type NSXVManager = typeof NSXVManagerSchema.infer

export const NSXVManagerDataSourceSchema = type(BaseDataSourceSchema).and(
  type({
    'central_cli_enabled?': 'boolean',
    'credentials?': PasswordCredentialsSchema,
    'ipfix_enabled?': 'boolean',
    'vcenter_id?': type('string').describe('Associated vcenter data source entity Id'),
  }),
)

export type NSXVManagerDataSource = typeof NSXVManagerDataSourceSchema.infer

export const NSXVManagerDataSourceRequestSchema = type(BaseDataSourceRequestSchema).and(
  type({
    'central_cli_enabled?': 'boolean',
    credentials: PasswordCredentialsSchema,
    'ipfix_enabled?': 'boolean',
    vcenter_id: type('string').describe('Associated vcenter data source entity Id'),
  }),
)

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
})

export type NameRequestParam = typeof NameRequestParamSchema.infer

export const NamesRequestSchema = type({ 'entities?': type(NameRequestParamSchema).array() })

export type NamesRequest = typeof NamesRequestSchema.infer

export const NamesResponseSchema = type({ 'entities?': type(EntityNameSchema).array() })

export type NamesResponse = typeof NamesResponseSchema.infer

export const NodeTypeSchema = type("'Node'")

export type NodeType = typeof NodeTypeSchema.infer

export const NodeSchema = type({
  'entity_type?': NodeTypeSchema,
  'id?': 'string',
  'ip_address?': 'string',
  'name?': 'string',
  'node_id?': 'string',
  'node_type?': "'PROXY_VM' | 'PLATFORM_VM'",
})

export type Node = typeof NodeSchema.infer

export const NodeIdSchema = type({
  'entity_type?': NodeTypeSchema,
  'id?': type('string').describe('Entity Identifier'),
})

export type NodeId = typeof NodeIdSchema.infer

export const NodeListResultSchema = type({
  'results?': type(NodeIdSchema).array(),
  'total_count?': 'number.integer',
})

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
})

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
})

export type PagedListResponseWithTime = typeof PagedListResponseWithTimeSchema.infer

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export type PanFirewallDataSource = typeof PanFirewallDataSourceSchema.infer

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type PanFirewallDataSourceRequest = typeof PanFirewallDataSourceRequestSchema.infer

export const ProblemEventSchema = type(BaseEventSchema).and(
  type({
    'event_close_time_epoch_ms?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'severity?': "'CRITICAL' | 'MODERATE' | 'WARNING' | 'INFO'",
  }),
)

export type ProblemEvent = typeof ProblemEventSchema.infer

export const SimplePortRangeSchema = type({
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SimplePortRange = typeof SimplePortRangeSchema.infer

export const RecommendedRuleSchema = type({
  'action?': "'ALLOW' | 'DROP'",
  'destinations?': type(ReferenceSchema).array(),
  'port_ranges?': type(SimplePortRangeSchema).array(),
  'protocols?': 'string[]',
  'sources?': type(ReferenceSchema).array(),
})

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
})

export type TimeRange = typeof TimeRangeSchema.infer

export const RecommendedRulesSchema = type({
  'results?': type(RecommendedRuleSchema).array(),
  'time_range?': TimeRangeSchema,
})

export type RecommendedRules = typeof RecommendedRulesSchema.infer

export const RecommendedRulesRequestSchema = type({
  'group_1?': MicroSecGroupSchema,
  'group_2?': MicroSecGroupSchema,
  'time_range?': TimeRangeSchema,
})

export type RecommendedRulesRequest = typeof RecommendedRulesRequestSchema.infer

export const ResourcePoolSchema = type(BaseEntitySchema).and(
  type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }),
)

export type ResourcePool = typeof ResourcePoolSchema.infer

export const SNMP2cConfigSchema = type({ 'community_string?': 'string' })

export type SNMP2cConfig = typeof SNMP2cConfigSchema.infer

export const SNMP3ConfigSchema = type({
  'authentication_password?': 'string',
  'authentication_type?': "'NO_AUTH' | 'MD5' | 'SHA'",
  'context_name?': 'string',
  'privacy_password?': 'string',
  'privacy_type?': "'AES' | 'DES' | 'AES128' | 'AES192' | 'AES256' | '3DES' | 'NO_PRIV'",
  'username?': 'string',
})

export type SNMP3Config = typeof SNMP3ConfigSchema.infer

export const SNMPConfigSchema = type({
  'config_snmp_2c?': SNMP2cConfigSchema,
  'config_snmp_3?': SNMP3ConfigSchema,
  'snmp_enabled?': 'boolean',
  'snmp_version?': "'v2c' | 'v3'",
})

export type SNMPConfig = typeof SNMPConfigSchema.infer

export const SortByClauseSchema = type({ 'field?': 'string', 'order?': "'ASC' | 'DESC'" })

export type SortByClause = typeof SortByClauseSchema.infer

export const SearchRequestSchema = type({
  'cursor?': 'string',
  'entity_type?': AllEntityTypeSchema,
  'filter?': type('string').describe('query filter'),
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort_by?': SortByClauseSchema,
  'time_range?': TimeRangeSchema,
})

export type SearchRequest = typeof SearchRequestSchema.infer

export const SecurityTagSchema = type(BaseEntitySchema).and(
  type({
    'description?': 'string',
    'direct_security_groups?': type(ReferenceSchema).array(),
    'nsx_manager?': ReferenceSchema,
    'security_groups?': type(ReferenceSchema).array(),
    'vendor_id?': 'string',
  }),
)

export type SecurityTag = typeof SecurityTagSchema.infer

export const SimpleListResponseSchema = type({
  'results?': type(EntityIdSchema).array(),
  'total_count?': 'number.integer',
})

export type SimpleListResponse = typeof SimpleListResponseSchema.infer

export const TierSchema = type(BaseEntitySchema).and(
  type({
    'application?': ReferenceSchema,
    'group_membership_criteria?': type(GroupMembershipCriteriaSchema).array(),
  }),
)

export type Tier = typeof TierSchema.infer

export const TierListResponseSchema = type({ 'results?': type(TierSchema).array() })

export type TierListResponse = typeof TierListResponseSchema.infer

export const TierRequestSchema = type({
  'group_membership_criteria?': type(GroupMembershipCriteriaSchema).array(),
  'name?': 'string',
})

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
})

export type Token = typeof TokenSchema.infer

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export type UCSManagerDataSource = typeof UCSManagerDataSourceSchema.infer

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceRequest = typeof UCSManagerDataSourceRequestSchema.infer

export const UserCredentialSchema = type({
  'domain?': DomainSchema,
  'password?': 'string',
  'username?': 'string',
})

export type UserCredential = typeof UserCredentialSchema.infer

export const VCDatacenterSchema = type(BaseEntitySchema).and(
  type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }),
)

export type VCDatacenter = typeof VCDatacenterSchema.infer

export const VCenterDataSourceSchema = type(BaseDataSourceSchema).and(
  type({ 'credentials?': PasswordCredentialsSchema }),
)

export type VCenterDataSource = typeof VCenterDataSourceSchema.infer

export const VCenterDataSourceRequestSchema = type(BaseDataSourceRequestSchema).and(
  type({ 'credentials?': PasswordCredentialsSchema }),
)

export type VCenterDataSourceRequest = typeof VCenterDataSourceRequestSchema.infer

export const VCenterManagerSchema = type(BaseManagerSchema).and(
  type({
    'fqdn?': 'string',
    'ip_address?': IpV4AddressSchema,
    'nsx_manager?': ReferenceSchema,
    'vm?': ReferenceSchema,
  }),
)

export type VCenterManager = typeof VCenterManagerSchema.infer

export const VPCSchema = type(BaseEntitySchema).and(
  type({
    'cidr_block?': IpV4AddressSchema,
    'default_vpc?': 'boolean',
    'last_synched_time?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'region?': 'string',
    'state?': 'string',
    'vendor_id?': 'string',
  }),
)

export type VPC = typeof VPCSchema.infer

export const VersionResponseSchema = type({ 'api_version?': 'string' })

export type VersionResponse = typeof VersionResponseSchema.infer

export const VirtualMachineSchema = type(BaseVirtualMachineSchema).and(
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

export type VirtualMachine = typeof VirtualMachineSchema.infer

export const VlanL2NetworkSchema = type(BaseL2NetworkSchema).and(
  type({
    'distributed_virtual_portgroups?': type(ReferenceSchema).array(),
    'distributed_virtual_switches?': type(ReferenceSchema).array(),
    'vlan_id?': 'string',
  }),
)

export type VlanL2Network = typeof VlanL2NetworkSchema.infer

export const VmknicSchema = type(BaseEntitySchema).and(
  type({
    'host?': ReferenceSchema,
    'ip_addresses?': type(IpV4AddressSchema).array(),
    'layer2_network?': ReferenceSchema,
    'vlan?': VlanSchema,
  }),
)

export type Vmknic = typeof VmknicSchema.infer

export const VnicSchema = BaseVnicSchema

export type Vnic = typeof VnicSchema.infer

export const VxlanLayer2NetworkSchema = type(BaseL2NetworkSchema).and(
  type({
    'nsx_managers?': type(ReferenceSchema).array(),
    'scope?': ScopeEnumSchema,
    'segment_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'vteps?': type(ReferenceSchema).array(),
  }),
)

export type VxlanLayer2Network = typeof VxlanLayer2NetworkSchema.infer

export const CursorParamsSchema = type('string')
export const EndTimeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const IdentifierParamsSchema = type('string')
export const SizeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const StartTimeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const TimeParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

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
  json: { '~standard': UserCredentialSchema['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const deleteAuthTokenHandler = defineHandler({})

export const getDataSourcesAristaSwitchesHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesAristaSwitchesHandler = defineHandler({
  json: { '~standard': AristaSwitchDataSourceRequestSchema['~standard'] },
  response: { '~standard': AristaSwitchDataSourceSchema['~standard'] },
})

export const getDataSourcesAristaSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AristaSwitchDataSourceSchema['~standard'] },
})

export const putDataSourcesAristaSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AristaSwitchDataSourceSchema['~standard'] },
  response: { '~standard': AristaSwitchDataSourceSchema['~standard'] },
})

export const deleteDataSourcesAristaSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesAristaSwitchesIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesAristaSwitchesIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesAristaSwitchesIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const putDataSourcesAristaSwitchesIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SNMPConfigSchema['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const getDataSourcesBrocadeSwitchesHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesBrocadeSwitchesHandler = defineHandler({
  json: { '~standard': BrocadeSwitchDataSourceRequestSchema['~standard'] },
  response: { '~standard': BrocadeSwitchDataSourceSchema['~standard'] },
})

export const getDataSourcesBrocadeSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BrocadeSwitchDataSourceSchema['~standard'] },
})

export const putDataSourcesBrocadeSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BrocadeSwitchDataSourceSchema['~standard'] },
  response: { '~standard': BrocadeSwitchDataSourceSchema['~standard'] },
})

export const deleteDataSourcesBrocadeSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesBrocadeSwitchesIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesBrocadeSwitchesIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesBrocadeSwitchesIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const putDataSourcesBrocadeSwitchesIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SNMPConfigSchema['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const getDataSourcesCheckpointFirewallsHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesCheckpointFirewallsHandler = defineHandler({
  json: { '~standard': CheckpointFirewallDataSourceRequestSchema['~standard'] },
  response: { '~standard': CheckpointFirewallDataSourceSchema['~standard'] },
})

export const getDataSourcesCheckpointFirewallsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CheckpointFirewallDataSourceSchema['~standard'] },
})

export const putDataSourcesCheckpointFirewallsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CheckpointFirewallDataSourceSchema['~standard'] },
  response: { '~standard': CheckpointFirewallDataSourceSchema['~standard'] },
})

export const deleteDataSourcesCheckpointFirewallsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesCheckpointFirewallsIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesCheckpointFirewallsIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesCiscoSwitchesHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesCiscoSwitchesHandler = defineHandler({
  json: { '~standard': CiscoSwitchDataSourceRequestSchema['~standard'] },
  response: { '~standard': CiscoSwitchDataSourceSchema['~standard'] },
})

export const getDataSourcesCiscoSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CiscoSwitchDataSourceSchema['~standard'] },
})

export const putDataSourcesCiscoSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CiscoSwitchDataSourceSchema['~standard'] },
  response: { '~standard': CiscoSwitchDataSourceSchema['~standard'] },
})

export const deleteDataSourcesCiscoSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesCiscoSwitchesIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesCiscoSwitchesIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesCiscoSwitchesIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const putDataSourcesCiscoSwitchesIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SNMPConfigSchema['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const getDataSourcesDellSwitchesHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesDellSwitchesHandler = defineHandler({
  json: { '~standard': DellSwitchDataSourceRequestSchema['~standard'] },
  response: { '~standard': DellSwitchDataSourceSchema['~standard'] },
})

export const getDataSourcesDellSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DellSwitchDataSourceSchema['~standard'] },
})

export const putDataSourcesDellSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DellSwitchDataSourceSchema['~standard'] },
  response: { '~standard': DellSwitchDataSourceSchema['~standard'] },
})

export const deleteDataSourcesDellSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesDellSwitchesIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesDellSwitchesIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesDellSwitchesIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const putDataSourcesDellSwitchesIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SNMPConfigSchema['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const getDataSourcesHpovManagersHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesHpovManagersHandler = defineHandler({
  json: { '~standard': HPOneViewManagerDataSourceRequestSchema['~standard'] },
  response: { '~standard': HPOneViewManagerDataSourceSchema['~standard'] },
})

export const getDataSourcesHpovManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': HPOneViewManagerDataSourceSchema['~standard'] },
})

export const putDataSourcesHpovManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': HPOneViewManagerDataSourceSchema['~standard'] },
  response: { '~standard': HPOneViewManagerDataSourceSchema['~standard'] },
})

export const deleteDataSourcesHpovManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesHpovManagersIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesHpovManagersIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesHpvcManagersHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesHpvcManagersHandler = defineHandler({
  json: { '~standard': HPVCManagerDataSourceRequestSchema['~standard'] },
  response: { '~standard': HPVCManagerDataSourceSchema['~standard'] },
})

export const getDataSourcesHpvcManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': HPVCManagerDataSourceSchema['~standard'] },
})

export const putDataSourcesHpvcManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': HPVCManagerDataSourceSchema['~standard'] },
  response: { '~standard': HPVCManagerDataSourceSchema['~standard'] },
})

export const deleteDataSourcesHpvcManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesHpvcManagersIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesHpvcManagersIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesJuniperSwitchesHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesJuniperSwitchesHandler = defineHandler({
  json: { '~standard': JuniperSwitchDataSourceRequestSchema['~standard'] },
  response: { '~standard': JuniperSwitchDataSourceSchema['~standard'] },
})

export const getDataSourcesJuniperSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': JuniperSwitchDataSourceSchema['~standard'] },
})

export const putDataSourcesJuniperSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': JuniperSwitchDataSourceSchema['~standard'] },
  response: { '~standard': JuniperSwitchDataSourceSchema['~standard'] },
})

export const deleteDataSourcesJuniperSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesJuniperSwitchesIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesJuniperSwitchesIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesJuniperSwitchesIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const putDataSourcesJuniperSwitchesIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SNMPConfigSchema['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const getDataSourcesNsxvManagersHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesNsxvManagersHandler = defineHandler({
  json: { '~standard': NSXVManagerDataSourceRequestSchema['~standard'] },
  response: { '~standard': NSXVManagerDataSourceSchema['~standard'] },
})

export const getDataSourcesNsxvManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': NSXVManagerDataSourceSchema['~standard'] },
})

export const putDataSourcesNsxvManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': NSXVManagerDataSourceSchema['~standard'] },
  response: { '~standard': NSXVManagerDataSourceSchema['~standard'] },
})

export const deleteDataSourcesNsxvManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesNsxvManagersIdControllerClusterHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': NSXControllerDataCollectionSchema['~standard'] },
})

export const putDataSourcesNsxvManagersIdControllerClusterHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': NSXControllerDataCollectionSchema['~standard'] },
  response: { '~standard': NSXControllerDataCollectionSchema['~standard'] },
})

export const postDataSourcesNsxvManagersIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesNsxvManagersIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesPanoramaFirewallsHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesPanoramaFirewallsHandler = defineHandler({
  json: { '~standard': PanFirewallDataSourceRequestSchema['~standard'] },
  response: { '~standard': PanFirewallDataSourceSchema['~standard'] },
})

export const getDataSourcesPanoramaFirewallsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PanFirewallDataSourceSchema['~standard'] },
})

export const putDataSourcesPanoramaFirewallsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PanFirewallDataSourceSchema['~standard'] },
  response: { '~standard': PanFirewallDataSourceSchema['~standard'] },
})

export const deleteDataSourcesPanoramaFirewallsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesPanoramaFirewallsIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesPanoramaFirewallsIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesUcsManagersHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesUcsManagersHandler = defineHandler({
  json: { '~standard': UCSManagerDataSourceRequestSchema['~standard'] },
  response: { '~standard': UCSManagerDataSourceSchema['~standard'] },
})

export const getDataSourcesUcsManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': UCSManagerDataSourceSchema['~standard'] },
})

export const putDataSourcesUcsManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UCSManagerDataSourceSchema['~standard'] },
  response: { '~standard': UCSManagerDataSourceSchema['~standard'] },
})

export const deleteDataSourcesUcsManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesUcsManagersIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesUcsManagersIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDataSourcesUcsManagersIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const putDataSourcesUcsManagersIdSnmpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SNMPConfigSchema['~standard'] },
  response: { '~standard': SNMPConfigSchema['~standard'] },
})

export const getDataSourcesVcentersHandler = defineHandler({
  response: { '~standard': DataSourceListResponseSchema['~standard'] },
})

export const postDataSourcesVcentersHandler = defineHandler({
  json: { '~standard': VCenterDataSourceRequestSchema['~standard'] },
  response: { '~standard': VCenterDataSourceSchema['~standard'] },
})

export const getDataSourcesVcentersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': VCenterDataSourceSchema['~standard'] },
})

export const putDataSourcesVcentersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': VCenterDataSourceSchema['~standard'] },
  response: { '~standard': VCenterDataSourceSchema['~standard'] },
})

export const deleteDataSourcesVcentersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesVcentersIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postDataSourcesVcentersIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getEntitiesClustersHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesClustersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ClusterSchema['~standard'] },
})

export const getEntitiesDatastoresHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesDatastoresIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': DatastoreSchema['~standard'] },
})

export const getEntitiesDistributedVirtualPortgroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesDistributedVirtualPortgroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': DistributedVirtualPortgroupSchema['~standard'] },
})

export const getEntitiesDistributedVirtualSwitchesHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesDistributedVirtualSwitchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': DistributedVirtualSwitchSchema['~standard'] },
})

export const getEntitiesFirewallRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesFirewallRulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BaseFirewallRuleSchema['~standard'] },
})

export const getEntitiesFirewallsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesFirewallsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BaseFirewallRuleSchema['~standard'] },
})

export const getEntitiesFlowsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesFlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': FlowSchema['~standard'] },
})

export const getEntitiesFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const getEntitiesHostsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesHostsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': HostSchema['~standard'] },
})

export const getEntitiesIpSetsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesIpSetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BaseIPSetSchema['~standard'] },
})

export const getEntitiesLayer2NetworksHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesLayer2NetworksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BaseL2NetworkSchema['~standard'] },
})

export const postEntitiesNamesHandler = defineHandler({
  json: { '~standard': NamesRequestSchema['~standard'] },
  response: { '~standard': NamesResponseSchema['~standard'] },
})

export const getEntitiesNamesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': EntityNameSchema['~standard'] },
})

export const getEntitiesNsxManagersHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesNsxManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BaseNSXManagerSchema['~standard'] },
})

export const getEntitiesProblemsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesProblemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProblemEventSchema['~standard'] },
})

export const getEntitiesSecurityGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesSecurityGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BaseSecurityGroupSchema['~standard'] },
})

export const getEntitiesSecurityTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesSecurityTagsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SecurityTagSchema['~standard'] },
})

export const getEntitiesServiceGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesServiceGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BaseServiceGroupSchema['~standard'] },
})

export const getEntitiesServicesHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesServicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BaseServiceSchema['~standard'] },
})

export const getEntitiesVcDatacentersHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesVcDatacentersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': VCDatacenterSchema['~standard'] },
})

export const getEntitiesVcenterManagersHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesVcenterManagersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': VCenterManagerSchema['~standard'] },
})

export const getEntitiesVmknicsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesVmknicsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': VmknicSchema['~standard'] },
})

export const getEntitiesVmsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesVmsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BaseVirtualMachineSchema['~standard'] },
})

export const getEntitiesVnicsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})

export const getEntitiesVnicsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BaseVnicSchema['~standard'] },
})

export const getGroupsApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PagedListResponseSchema['~standard'] },
})

export const postGroupsApplicationsHandler = defineHandler({
  json: { '~standard': ApplicationRequestSchema['~standard'] },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const getGroupsApplicationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const deleteGroupsApplicationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getGroupsApplicationsIdTiersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TierListResponseSchema['~standard'] },
})

export const postGroupsApplicationsIdTiersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': TierRequestSchema['~standard'] },
  response: { '~standard': TierSchema['~standard'] },
})

export const getGroupsApplicationsIdTiersTierIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', 'tier-id': 'string' })['~standard'] },
  response: { '~standard': TierSchema['~standard'] },
})

export const deleteGroupsApplicationsIdTiersTierIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', 'tier-id': 'string' })['~standard'] },
})

export const getGroupsTiersTierIdHandler = defineHandler({
  param: { '~standard': type({ 'tier-id': 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': TierSchema['~standard'] },
})

export const getInfoVersionHandler = defineHandler({
  response: { '~standard': VersionResponseSchema['~standard'] },
})

export const getInfraNodesHandler = defineHandler({
  response: { '~standard': NodeListResultSchema['~standard'] },
})

export const getInfraNodesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const postMicroSegRecommendedRulesHandler = defineHandler({
  json: { '~standard': RecommendedRulesRequestSchema['~standard'] },
  response: { '~standard': RecommendedRulesSchema['~standard'] },
})

export const postMicroSegRecommendedRulesNsxHandler = defineHandler({
  json: { '~standard': RecommendedRulesRequestSchema['~standard'] },
})

export const postSearchHandler = defineHandler({
  json: { '~standard': SearchRequestSchema['~standard'] },
  response: { '~standard': PagedListResponseWithTimeSchema['~standard'] },
})
