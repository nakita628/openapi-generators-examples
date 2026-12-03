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

export type AllEntityTypeSchema = typeof AllEntityTypeSchema.infer

export const ErrorDetailSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
  'target?': 'string[]',
})

export type ErrorDetailSchema = typeof ErrorDetailSchema.infer

export const ApiErrorSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'details?': type(ErrorDetailSchema).array(),
  'message?': 'string',
})

export type ApiErrorSchema = typeof ApiErrorSchema.infer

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

export type EntityTypeSchema = typeof EntityTypeSchema.infer

export const BaseEntitySchema = type({
  'entity_id?': 'string',
  'entity_type?': EntityTypeSchema,
  'name?': 'string',
})

export type BaseEntitySchema = typeof BaseEntitySchema.infer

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

export type ApplicationSchema = typeof ApplicationSchema.infer

export const ApplicationRequestSchema = type({ 'name?': 'string' })

export type ApplicationRequestSchema = typeof ApplicationRequestSchema.infer

export const DataSourceTypeSchema = type(
  "'CiscoSwitchDataSource' | 'DellSwitchDataSource' | 'AristaSwitchDataSource' | 'BrocadeSwitchDataSource' | 'JuniperSwitchDataSource' | 'VCenterDataSource' | 'NSXVManagerDataSource' | 'UCSManagerDataSource' | 'HPVCManagerDataSource' | 'HPOneViewDataSource' | 'PanFirewallDataSource' | 'CheckpointFirewallDataSource'",
)

export type DataSourceTypeSchema = typeof DataSourceTypeSchema.infer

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

export type BaseDataSourceSchema = typeof BaseDataSourceSchema.infer

export const PasswordCredentialsSchema = type({ password: 'string', username: 'string' })

export type PasswordCredentialsSchema = typeof PasswordCredentialsSchema.infer

export const SwitchDataSourceSchema = type(BaseDataSourceSchema).and(
  type({ 'credentials?': PasswordCredentialsSchema }),
)

export type SwitchDataSourceSchema = typeof SwitchDataSourceSchema.infer

export const AristaSwitchDataSourceSchema = SwitchDataSourceSchema

export type AristaSwitchDataSourceSchema = typeof AristaSwitchDataSourceSchema.infer

export const BaseDataSourceRequestSchema = type({
  'enabled?': 'boolean',
  'fqdn?': 'string',
  'ip?': 'string',
  nickname: 'string',
  'notes?': 'string',
  proxy_id: type('string').describe('proxy vm which should register this vcenter'),
})

export type BaseDataSourceRequestSchema = typeof BaseDataSourceRequestSchema.infer

export const SwitchDataSourceRequestSchema = type(BaseDataSourceRequestSchema).and(
  type({ 'credentials?': PasswordCredentialsSchema }),
)

export type SwitchDataSourceRequestSchema = typeof SwitchDataSourceRequestSchema.infer

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type AristaSwitchDataSourceRequestSchema = typeof AristaSwitchDataSourceRequestSchema.infer

export const ReferenceSchema = type({ 'entity_id?': 'string', 'entity_type?': EntityTypeSchema })

export type ReferenceSchema = typeof ReferenceSchema.infer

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

export type BaseEventSchema = typeof BaseEventSchema.infer

export const RuleSetSchema = type({
  'firewall?': ReferenceSchema,
  'rule_set_type?': "'NSX_STANDARD' | 'NSX_REDIRECT' | 'AWS_STANDARD'",
  'rules?': type(ReferenceSchema).array(),
})

export type RuleSetSchema = typeof RuleSetSchema.infer

export const BaseFirewallSchema = type(BaseEntitySchema).and(
  type({
    'exclusions?': type(ReferenceSchema).array(),
    'firewall_rules?': type(RuleSetSchema).array(),
  }),
)

export type BaseFirewallSchema = typeof BaseFirewallSchema.infer

export const FirewallActionSchema = type(
  "'ALLOW' | 'ACCEPT' | 'DENY' | 'DROP' | 'REJECT' | 'REDIRECT' | 'DO_NOT_REDIRECT'",
)

export type FirewallActionSchema = typeof FirewallActionSchema.infer

export const PortRangeSchema = type({
  'display?': 'string',
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'iana_name?': 'string',
  'iana_port_display?': 'string',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PortRangeSchema = typeof PortRangeSchema.infer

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

export type BaseFirewallRuleSchema = typeof BaseFirewallRuleSchema.infer

export const IpV4AddressSchema = type({
  'ip_address?': 'string',
  'netmask?': 'string',
  'network_address?': 'string',
})

export type IpV4AddressSchema = typeof IpV4AddressSchema.infer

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

export type IpNumericRangeSchema = typeof IpNumericRangeSchema.infer

export const IpAddressRangeSchema = type({ 'end_ip?': 'string', 'start_ip?': 'string' })

export type IpAddressRangeSchema = typeof IpAddressRangeSchema.infer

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

export type BaseIPSetSchema = typeof BaseIPSetSchema.infer

export const BaseL2NetworkSchema = type(BaseEntitySchema).and(
  type({ 'gateways?': 'string[]', 'network_addresses?': 'string[]' }),
)

export type BaseL2NetworkSchema = typeof BaseL2NetworkSchema.infer

export const BaseManagerSchema = BaseEntitySchema

export type BaseManagerSchema = typeof BaseManagerSchema.infer

export const BaseNSXManagerSchema = BaseManagerSchema

export type BaseNSXManagerSchema = typeof BaseNSXManagerSchema.infer

export const GroupSchema = type(BaseEntitySchema).and(
  type({ 'members?': type(ReferenceSchema).array() }),
)

export type GroupSchema = typeof GroupSchema.infer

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

export type BaseSecurityGroupSchema = typeof BaseSecurityGroupSchema.infer

export const BaseServiceSchema = type(BaseEntitySchema).and(
  type({ 'port_ranges?': type(PortRangeSchema).array(), 'protocol?': 'string' }),
)

export type BaseServiceSchema = typeof BaseServiceSchema.infer

export const BaseServiceGroupSchema = GroupSchema

export type BaseServiceGroupSchema = typeof BaseServiceGroupSchema.infer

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

export type BaseVirtualMachineSchema = typeof BaseVirtualMachineSchema.infer

export const VlanSchema = type({ 'begin?': 'number.integer', 'end?': 'number.integer' })

export type VlanSchema = typeof VlanSchema.infer

export const BaseVnicSchema = type(BaseEntitySchema).and(
  type({
    'ip_addresses?': type(IpV4AddressSchema).array(),
    'layer2_network?': ReferenceSchema,
    'vlan?': VlanSchema,
    'vm?': ReferenceSchema,
  }),
)

export type BaseVnicSchema = typeof BaseVnicSchema.infer

export const BrocadeSwitchDataSourceSchema = SwitchDataSourceSchema

export type BrocadeSwitchDataSourceSchema = typeof BrocadeSwitchDataSourceSchema.infer

export const BrocadeSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type BrocadeSwitchDataSourceRequestSchema = typeof BrocadeSwitchDataSourceRequestSchema.infer

export const CheckpointFirewallDataSourceSchema = SwitchDataSourceSchema

export type CheckpointFirewallDataSourceSchema = typeof CheckpointFirewallDataSourceSchema.infer

export const CheckpointFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type CheckpointFirewallDataSourceRequestSchema =
  typeof CheckpointFirewallDataSourceRequestSchema.infer

export const CiscoSwitchTypeSchema = type(
  "'CATALYST_3000' | 'CATALYST_4500' | 'CATALYST_6500' | 'NEXUS_5K' | 'NEXUS_7K' | 'NEXUS_9K'",
)

export type CiscoSwitchTypeSchema = typeof CiscoSwitchTypeSchema.infer

export const CiscoSwitchDataSourceSchema = type(SwitchDataSourceSchema).and(
  type({ 'switch_type?': CiscoSwitchTypeSchema }),
)

export type CiscoSwitchDataSourceSchema = typeof CiscoSwitchDataSourceSchema.infer

export const CiscoSwitchDataSourceRequestSchema = type(SwitchDataSourceRequestSchema).and(
  type({ 'switch_type?': CiscoSwitchTypeSchema }),
)

export type CiscoSwitchDataSourceRequestSchema = typeof CiscoSwitchDataSourceRequestSchema.infer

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

export type ClusterSchema = typeof ClusterSchema.infer

export const DataSourceEntityIdSchema = type({
  'entity_id?': type('string').describe('Entity Identifier'),
  'entity_type?': DataSourceTypeSchema,
})

export type DataSourceEntityIdSchema = typeof DataSourceEntityIdSchema.infer

export const DataSourceListResponseSchema = type({
  'results?': type(DataSourceEntityIdSchema).array(),
  'total_count?': 'number.integer',
})

export type DataSourceListResponseSchema = typeof DataSourceListResponseSchema.infer

export const DatasourceHealthSchema = type({
  'health_error_code?': 'string',
  'health_message?': 'string',
  'health_status?': "'HEALTHY' | 'HEALTHY_WITH_WARNINGS' | 'UNHEALTHY'",
}).describe('Datasource Health state')

export type DatasourceHealthSchema = typeof DatasourceHealthSchema.infer

export const DatastoreSchema = type(BaseEntitySchema).and(
  type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }),
)

export type DatastoreSchema = typeof DatastoreSchema.infer

export const DellSwitchTypeSchema = type(
  "'FORCE_10_MXL_10' | 'POWERCONNECT_8024' | 'S4048' | 'Z9100' | 'S6000'",
)

export type DellSwitchTypeSchema = typeof DellSwitchTypeSchema.infer

export const DellSwitchDataSourceSchema = type(SwitchDataSourceSchema).and(
  type({ 'switch_type?': DellSwitchTypeSchema }),
)

export type DellSwitchDataSourceSchema = typeof DellSwitchDataSourceSchema.infer

export const DellSwitchDataSourceRequestSchema = type(SwitchDataSourceRequestSchema).and(
  type({ 'switch_type?': DellSwitchTypeSchema }),
)

export type DellSwitchDataSourceRequestSchema = typeof DellSwitchDataSourceRequestSchema.infer

export const DistributedVirtualPortgroupSchema = type(BaseEntitySchema).and(
  type({
    'distributed_virtual_switch?': ReferenceSchema,
    'vcenter_manager?': ReferenceSchema,
    'vendor_id?': 'string',
  }),
)

export type DistributedVirtualPortgroupSchema = typeof DistributedVirtualPortgroupSchema.infer

export const DistributedVirtualSwitchSchema = type(BaseEntitySchema).and(
  type({
    'hosts?': type(ReferenceSchema).array(),
    'vcenter_manager?': ReferenceSchema,
    'vendor_id?': 'string',
  }),
)

export type DistributedVirtualSwitchSchema = typeof DistributedVirtualSwitchSchema.infer

export const DomainSchema = type({
  'domain_type?': "'LDAP' | 'LOCAL'",
  'value?': type('string').describe('domain value, not required for LOCAL domain'),
})

export type DomainSchema = typeof DomainSchema.infer

export const EC2FirewallSchema = BaseFirewallSchema

export type EC2FirewallSchema = typeof EC2FirewallSchema.infer

export const EC2FirewallDirectionSchema = type("'INBOUND' | 'OUTBOUND'")

export type EC2FirewallDirectionSchema = typeof EC2FirewallDirectionSchema.infer

export const EC2IPSetSchema = BaseIPSetSchema

export type EC2IPSetSchema = typeof EC2IPSetSchema.infer

export const EC2InstanceSchema = type(BaseVirtualMachineSchema).and(
  type({ 'region?': 'string', 'vpc?': ReferenceSchema }),
)

export type EC2InstanceSchema = typeof EC2InstanceSchema.infer

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export type EC2NetworkInterfaceSchema = typeof EC2NetworkInterfaceSchema.infer

export const EC2SGFirewallRuleSchema = type(BaseFirewallRuleSchema).and(
  type({
    'direction?': EC2FirewallDirectionSchema,
    'owner_security_group?': ReferenceSchema,
    'vpc?': ReferenceSchema,
  }),
)

export type EC2SGFirewallRuleSchema = typeof EC2SGFirewallRuleSchema.infer

export const EC2SecurityGroupSchema = type(BaseSecurityGroupSchema).and(
  type({ 'region?': 'string', 'vpc?': ReferenceSchema }),
)

export type EC2SecurityGroupSchema = typeof EC2SecurityGroupSchema.infer

export const EC2ServiceSchema = BaseServiceSchema

export type EC2ServiceSchema = typeof EC2ServiceSchema.infer

export const EntityIdSchema = type({
  'entity_id?': type('string').describe('Entity Identifier'),
  'entity_type?': EntityTypeSchema,
})

export type EntityIdSchema = typeof EntityIdSchema.infer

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

export type EntityIdWithTimeSchema = typeof EntityIdWithTimeSchema.infer

export const EntityNameSchema = type(EntityIdWithTimeSchema).and(type({ 'name?': 'string' }))

export type EntityNameSchema = typeof EntityNameSchema.infer

export const FirewallDirectionSchema = type("'IN' | 'OUT' | 'INOUT'")

export type FirewallDirectionSchema = typeof FirewallDirectionSchema.infer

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

export type FlowTagSchema = typeof FlowTagSchema.infer

export const ProtocolSchema = type("'TCP' | 'UDP' | 'OTHER'")

export type ProtocolSchema = typeof ProtocolSchema.infer

export const FlowTrafficTypeSchema = type("'INTERNET_TRAFFIC' | 'EAST_WEST_TRAFFIC'")

export type FlowTrafficTypeSchema = typeof FlowTrafficTypeSchema.infer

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

export type FlowSchema = typeof FlowSchema.infer

export const FolderSchema = type(BaseEntitySchema).and(
  type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }),
)

export type FolderSchema = typeof FolderSchema.infer

export const IpAddressMembershipCriteriaSchema = type({ 'ip_addresses?': 'string[]' }).describe(
  'Ip Address membership definition',
)

export type IpAddressMembershipCriteriaSchema = typeof IpAddressMembershipCriteriaSchema.infer

export const SearchMembershipCriteriaSchema = type({
  'entity_type?': AllEntityTypeSchema,
  'filter?': type('string').describe('As defined in search end point'),
})

export type SearchMembershipCriteriaSchema = typeof SearchMembershipCriteriaSchema.infer

export const GroupMembershipCriteriaSchema = type({
  'ip_address_membership_criteria?': IpAddressMembershipCriteriaSchema,
  'membership_type?': "'SearchMembershipCriteria' | 'IPAddressMembershipCriteria'",
  'search_membership_criteria?': SearchMembershipCriteriaSchema,
}).describe('EntityType currently restricted to VirtualMachine')

export type GroupMembershipCriteriaSchema = typeof GroupMembershipCriteriaSchema.infer

export const HPOneViewManagerDataSourceSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceSchema = typeof HPOneViewManagerDataSourceSchema.infer

export const HPOneViewManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceRequestSchema =
  typeof HPOneViewManagerDataSourceRequestSchema.infer

export const HPVCManagerDataSourceSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceSchema = typeof HPVCManagerDataSourceSchema.infer

export const HPVCManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceRequestSchema = typeof HPVCManagerDataSourceRequestSchema.infer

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

export type HostSchema = typeof HostSchema.infer

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export type JuniperSwitchDataSourceSchema = typeof JuniperSwitchDataSourceSchema.infer

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type JuniperSwitchDataSourceRequestSchema = typeof JuniperSwitchDataSourceRequestSchema.infer

export const MetaEntityTypeSchema = type(
  "'Group' | 'BaseSecurityGroup' | 'BaseEvent' | 'BaseVirtualMachine' | 'BaseFirewallRule' | 'BaseIPSet' | 'BaseL2Network' | 'BaseManager' | 'BaseNSXManager' | 'BaseFirewall' | 'BaseService' | 'BaseServiceGroup' | 'BaseVnic'",
)

export type MetaEntityTypeSchema = typeof MetaEntityTypeSchema.infer

export const MicroSecGroupSchema = type({ 'entity?': ReferenceSchema })

export type MicroSecGroupSchema = typeof MicroSecGroupSchema.infer

export const NSXControllerDataCollectionSchema = type({
  'controller_password?': 'string',
  'enabled?': 'boolean',
})

export type NSXControllerDataCollectionSchema = typeof NSXControllerDataCollectionSchema.infer

export const NSXDistributedFirewallSchema = type(BaseFirewallSchema).and(
  type({ 'vendor_id?': 'string' }),
)

export type NSXDistributedFirewallSchema = typeof NSXDistributedFirewallSchema.infer

export const ScopeEnumSchema = type("'UNIVERSAL' | 'GLOBAL'")

export type ScopeEnumSchema = typeof ScopeEnumSchema.infer

export const NSXFirewallRuleSchema = type(BaseFirewallRuleSchema).and(
  type({
    'direction?': FirewallDirectionSchema,
    'logging_enabled?': 'boolean',
    'nsx_managers?': type(ReferenceSchema).array(),
    'scope?': ScopeEnumSchema,
  }),
)

export type NSXFirewallRuleSchema = typeof NSXFirewallRuleSchema.infer

export const NSXIPSetSchema = type(BaseIPSetSchema).and(
  type({ 'nsx_managers?': type(ReferenceSchema).array(), 'scope?': ScopeEnumSchema }),
)

export type NSXIPSetSchema = typeof NSXIPSetSchema.infer

export const NSXRedirectRuleSchema = type(BaseFirewallRuleSchema).and(
  type({
    'direction?': FirewallDirectionSchema,
    'logging_enabled?': 'boolean',
    'service_profile?': 'string',
  }),
)

export type NSXRedirectRuleSchema = typeof NSXRedirectRuleSchema.infer

export const NSXSecurityGroupSchema = type(BaseSecurityGroupSchema).and(
  type({
    'ip_sets?': type(ReferenceSchema).array(),
    'nsx_managers?': type(ReferenceSchema).array(),
    'scope?': ScopeEnumSchema,
    'security_tags?': type(ReferenceSchema).array(),
  }),
)

export type NSXSecurityGroupSchema = typeof NSXSecurityGroupSchema.infer

export const NSXServiceSchema = type(BaseServiceSchema).and(
  type({
    'nsx_managers?': type(ReferenceSchema).array(),
    'scope?': ScopeEnumSchema,
    'vendor_id?': 'string',
  }),
)

export type NSXServiceSchema = typeof NSXServiceSchema.infer

export const NSXServiceGroupSchema = type(BaseServiceGroupSchema).and(
  type({
    'nsx_managers?': type(ReferenceSchema).array(),
    'scope?': ScopeEnumSchema,
    'vendor_id?': 'string',
  }),
)

export type NSXServiceGroupSchema = typeof NSXServiceGroupSchema.infer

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

export type NSXVManagerSchema = typeof NSXVManagerSchema.infer

export const NSXVManagerDataSourceSchema = type(BaseDataSourceSchema).and(
  type({
    'central_cli_enabled?': 'boolean',
    'credentials?': PasswordCredentialsSchema,
    'ipfix_enabled?': 'boolean',
    'vcenter_id?': type('string').describe('Associated vcenter data source entity Id'),
  }),
)

export type NSXVManagerDataSourceSchema = typeof NSXVManagerDataSourceSchema.infer

export const NSXVManagerDataSourceRequestSchema = type(BaseDataSourceRequestSchema).and(
  type({
    'central_cli_enabled?': 'boolean',
    credentials: PasswordCredentialsSchema,
    'ipfix_enabled?': 'boolean',
    vcenter_id: type('string').describe('Associated vcenter data source entity Id'),
  }),
)

export type NSXVManagerDataSourceRequestSchema = typeof NSXVManagerDataSourceRequestSchema.infer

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

export type NameRequestParamSchema = typeof NameRequestParamSchema.infer

export const NamesRequestSchema = type({ 'entities?': type(NameRequestParamSchema).array() })

export type NamesRequestSchema = typeof NamesRequestSchema.infer

export const NamesResponseSchema = type({ 'entities?': type(EntityNameSchema).array() })

export type NamesResponseSchema = typeof NamesResponseSchema.infer

export const NodeTypeSchema = type("'Node'")

export type NodeTypeSchema = typeof NodeTypeSchema.infer

export const NodeSchema = type({
  'entity_type?': NodeTypeSchema,
  'id?': 'string',
  'ip_address?': 'string',
  'name?': 'string',
  'node_id?': 'string',
  'node_type?': "'PROXY_VM' | 'PLATFORM_VM'",
})

export type NodeSchema = typeof NodeSchema.infer

export const NodeIdSchema = type({
  'entity_type?': NodeTypeSchema,
  'id?': type('string').describe('Entity Identifier'),
})

export type NodeIdSchema = typeof NodeIdSchema.infer

export const NodeListResultSchema = type({
  'results?': type(NodeIdSchema).array(),
  'total_count?': 'number.integer',
})

export type NodeListResultSchema = typeof NodeListResultSchema.infer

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

export type PagedListResponseSchema = typeof PagedListResponseSchema.infer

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

export type PagedListResponseWithTimeSchema = typeof PagedListResponseWithTimeSchema.infer

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export type PanFirewallDataSourceSchema = typeof PanFirewallDataSourceSchema.infer

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type PanFirewallDataSourceRequestSchema = typeof PanFirewallDataSourceRequestSchema.infer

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

export type ProblemEventSchema = typeof ProblemEventSchema.infer

export const SimplePortRangeSchema = type({
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SimplePortRangeSchema = typeof SimplePortRangeSchema.infer

export const RecommendedRuleSchema = type({
  'action?': "'ALLOW' | 'DROP'",
  'destinations?': type(ReferenceSchema).array(),
  'port_ranges?': type(SimplePortRangeSchema).array(),
  'protocols?': 'string[]',
  'sources?': type(ReferenceSchema).array(),
})

export type RecommendedRuleSchema = typeof RecommendedRuleSchema.infer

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

export type TimeRangeSchema = typeof TimeRangeSchema.infer

export const RecommendedRulesSchema = type({
  'results?': type(RecommendedRuleSchema).array(),
  'time_range?': TimeRangeSchema,
})

export type RecommendedRulesSchema = typeof RecommendedRulesSchema.infer

export const RecommendedRulesRequestSchema = type({
  'group_1?': MicroSecGroupSchema,
  'group_2?': MicroSecGroupSchema,
  'time_range?': TimeRangeSchema,
})

export type RecommendedRulesRequestSchema = typeof RecommendedRulesRequestSchema.infer

export const ResourcePoolSchema = type(BaseEntitySchema).and(
  type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }),
)

export type ResourcePoolSchema = typeof ResourcePoolSchema.infer

export const SNMP2cConfigSchema = type({ 'community_string?': 'string' })

export type SNMP2cConfigSchema = typeof SNMP2cConfigSchema.infer

export const SNMP3ConfigSchema = type({
  'authentication_password?': 'string',
  'authentication_type?': "'NO_AUTH' | 'MD5' | 'SHA'",
  'context_name?': 'string',
  'privacy_password?': 'string',
  'privacy_type?': "'AES' | 'DES' | 'AES128' | 'AES192' | 'AES256' | '3DES' | 'NO_PRIV'",
  'username?': 'string',
})

export type SNMP3ConfigSchema = typeof SNMP3ConfigSchema.infer

export const SNMPConfigSchema = type({
  'config_snmp_2c?': SNMP2cConfigSchema,
  'config_snmp_3?': SNMP3ConfigSchema,
  'snmp_enabled?': 'boolean',
  'snmp_version?': "'v2c' | 'v3'",
})

export type SNMPConfigSchema = typeof SNMPConfigSchema.infer

export const SortByClauseSchema = type({ 'field?': 'string', 'order?': "'ASC' | 'DESC'" })

export type SortByClauseSchema = typeof SortByClauseSchema.infer

export const SearchRequestSchema = type({
  'cursor?': 'string',
  'entity_type?': AllEntityTypeSchema,
  'filter?': type('string').describe('query filter'),
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort_by?': SortByClauseSchema,
  'time_range?': TimeRangeSchema,
})

export type SearchRequestSchema = typeof SearchRequestSchema.infer

export const SecurityTagSchema = type(BaseEntitySchema).and(
  type({
    'description?': 'string',
    'direct_security_groups?': type(ReferenceSchema).array(),
    'nsx_manager?': ReferenceSchema,
    'security_groups?': type(ReferenceSchema).array(),
    'vendor_id?': 'string',
  }),
)

export type SecurityTagSchema = typeof SecurityTagSchema.infer

export const SimpleListResponseSchema = type({
  'results?': type(EntityIdSchema).array(),
  'total_count?': 'number.integer',
})

export type SimpleListResponseSchema = typeof SimpleListResponseSchema.infer

export const TierSchema = type(BaseEntitySchema).and(
  type({
    'application?': ReferenceSchema,
    'group_membership_criteria?': type(GroupMembershipCriteriaSchema).array(),
  }),
)

export type TierSchema = typeof TierSchema.infer

export const TierListResponseSchema = type({ 'results?': type(TierSchema).array() })

export type TierListResponseSchema = typeof TierListResponseSchema.infer

export const TierRequestSchema = type({
  'group_membership_criteria?': type(GroupMembershipCriteriaSchema).array(),
  'name?': 'string',
})

export type TierRequestSchema = typeof TierRequestSchema.infer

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

export type TokenSchema = typeof TokenSchema.infer

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceSchema = typeof UCSManagerDataSourceSchema.infer

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceRequestSchema = typeof UCSManagerDataSourceRequestSchema.infer

export const UserCredentialSchema = type({
  'domain?': DomainSchema,
  'password?': 'string',
  'username?': 'string',
})

export type UserCredentialSchema = typeof UserCredentialSchema.infer

export const VCDatacenterSchema = type(BaseEntitySchema).and(
  type({ 'vcenter_manager?': ReferenceSchema, 'vendor_id?': 'string' }),
)

export type VCDatacenterSchema = typeof VCDatacenterSchema.infer

export const VCenterDataSourceSchema = type(BaseDataSourceSchema).and(
  type({ 'credentials?': PasswordCredentialsSchema }),
)

export type VCenterDataSourceSchema = typeof VCenterDataSourceSchema.infer

export const VCenterDataSourceRequestSchema = type(BaseDataSourceRequestSchema).and(
  type({ 'credentials?': PasswordCredentialsSchema }),
)

export type VCenterDataSourceRequestSchema = typeof VCenterDataSourceRequestSchema.infer

export const VCenterManagerSchema = type(BaseManagerSchema).and(
  type({
    'fqdn?': 'string',
    'ip_address?': IpV4AddressSchema,
    'nsx_manager?': ReferenceSchema,
    'vm?': ReferenceSchema,
  }),
)

export type VCenterManagerSchema = typeof VCenterManagerSchema.infer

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

export type VPCSchema = typeof VPCSchema.infer

export const VersionResponseSchema = type({ 'api_version?': 'string' })

export type VersionResponseSchema = typeof VersionResponseSchema.infer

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

export type VirtualMachineSchema = typeof VirtualMachineSchema.infer

export const VlanL2NetworkSchema = type(BaseL2NetworkSchema).and(
  type({
    'distributed_virtual_portgroups?': type(ReferenceSchema).array(),
    'distributed_virtual_switches?': type(ReferenceSchema).array(),
    'vlan_id?': 'string',
  }),
)

export type VlanL2NetworkSchema = typeof VlanL2NetworkSchema.infer

export const VmknicSchema = type(BaseEntitySchema).and(
  type({
    'host?': ReferenceSchema,
    'ip_addresses?': type(IpV4AddressSchema).array(),
    'layer2_network?': ReferenceSchema,
    'vlan?': VlanSchema,
  }),
)

export type VmknicSchema = typeof VmknicSchema.infer

export const VnicSchema = BaseVnicSchema

export type VnicSchema = typeof VnicSchema.infer

export const VxlanLayer2NetworkSchema = type(BaseL2NetworkSchema).and(
  type({
    'nsx_managers?': type(ReferenceSchema).array(),
    'scope?': ScopeEnumSchema,
    'segment_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'vteps?': type(ReferenceSchema).array(),
  }),
)

export type VxlanLayer2NetworkSchema = typeof VxlanLayer2NetworkSchema.infer
