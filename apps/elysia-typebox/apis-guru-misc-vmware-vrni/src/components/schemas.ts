import { t } from 'elysia'

export const AllEntityTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ErrorDetailSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  message: t.Optional(t.String()),
  target: t.Optional(t.Array(t.String())),
})

export const ApiErrorSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  details: t.Optional(t.Array(ErrorDetailSchema)),
  message: t.Optional(t.String()),
})

export const EntityTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BaseEntitySchema = t.Object({
  entity_id: t.Optional(t.String()),
  entity_type: t.Optional(EntityTypeSchema),
  name: t.Optional(t.String()),
})

export const ApplicationSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    create_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    created_by: t.Optional(t.String()),
    last_modified_by: t.Optional(t.String()),
    last_modified_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
])

export const ApplicationRequestSchema = t.Object({ name: t.Optional(t.String()) })

export const DataSourceTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BaseDataSourceSchema = t.Object({
  enabled: t.Optional(t.Boolean({ default: true })),
  entity_id: t.Optional(t.String()),
  entity_type: t.Optional(DataSourceTypeSchema),
  fqdn: t.Optional(t.String({ example: 'your.domain.com' })),
  ip: t.Optional(t.String({ example: '192.168.10.1' })),
  nickname: t.Optional(t.String({ example: 'vc1' })),
  notes: t.Optional(t.String()),
  proxy_id: t.Optional(
    t.String({
      example: '1000:104:12313412',
      description: 'proxy vm which should register this vcenter',
    }),
  ),
})

export const PasswordCredentialsSchema = t.Object({ password: t.String(), username: t.String() })

export const SwitchDataSourceSchema = t.Intersect([
  BaseDataSourceSchema,
  t.Object({ credentials: t.Optional(PasswordCredentialsSchema) }),
])

export const AristaSwitchDataSourceSchema = SwitchDataSourceSchema

export const BaseDataSourceRequestSchema = t.Object({
  enabled: t.Optional(t.Boolean({ default: true })),
  fqdn: t.Optional(t.String({ example: 'your.domain.com' })),
  ip: t.Optional(t.String({ example: '192.168.10.1' })),
  nickname: t.String({ example: 'vc1' }),
  notes: t.Optional(t.String()),
  proxy_id: t.String({
    example: '1000:104:12313412',
    description: 'proxy vm which should register this vcenter',
  }),
})

export const SwitchDataSourceRequestSchema = t.Intersect([
  BaseDataSourceRequestSchema,
  t.Object({ credentials: t.Optional(PasswordCredentialsSchema) }),
])

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export const ReferenceSchema = t.Object({
  entity_id: t.Optional(t.String()),
  entity_type: t.Optional(EntityTypeSchema),
})

export const BaseEventSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    admin_state: t.Optional(t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })),
    anchor_entities: t.Optional(t.Array(ReferenceSchema)),
    archived: t.Optional(t.Boolean()),
    event_tags: t.Optional(t.Array(t.String())),
    event_time_epoch_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    message: t.Optional(t.String()),
    related_entities: t.Optional(t.Array(ReferenceSchema)),
  }),
])

export const RuleSetSchema = t.Object({
  firewall: t.Optional(ReferenceSchema),
  rule_set_type: t.Optional(
    t.UnionEnum(['NSX_STANDARD', 'NSX_REDIRECT', 'AWS_STANDARD'], { default: undefined }),
  ),
  rules: t.Optional(t.Array(ReferenceSchema)),
})

export const BaseFirewallSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    exclusions: t.Optional(t.Array(ReferenceSchema)),
    firewall_rules: t.Optional(t.Array(RuleSetSchema)),
  }),
])

export const FirewallActionSchema = t.UnionEnum(
  ['ALLOW', 'ACCEPT', 'DENY', 'DROP', 'REJECT', 'REDIRECT', 'DO_NOT_REDIRECT'],
  { default: undefined },
)

export const PortRangeSchema = t.Object({
  display: t.Optional(t.String()),
  end: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  iana_name: t.Optional(t.String()),
  iana_port_display: t.Optional(t.String()),
  start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const BaseFirewallRuleSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    action: t.Optional(FirewallActionSchema),
    destination_any: t.Optional(t.Boolean()),
    destination_inversion: t.Optional(t.Boolean()),
    destinations: t.Optional(t.Array(ReferenceSchema)),
    disabled: t.Optional(t.Boolean()),
    port_ranges: t.Optional(t.Array(PortRangeSchema)),
    rule_id: t.Optional(t.String()),
    section_id: t.Optional(t.String()),
    section_name: t.Optional(t.String()),
    sequence_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    service_any: t.Optional(t.Boolean()),
    services: t.Optional(t.Array(ReferenceSchema)),
    source_any: t.Optional(t.Boolean()),
    source_inversion: t.Optional(t.Boolean()),
    sources: t.Optional(t.Array(ReferenceSchema)),
  }),
])

export const IpV4AddressSchema = t.Object({
  ip_address: t.Optional(t.String()),
  netmask: t.Optional(t.String()),
  network_address: t.Optional(t.String()),
})

export const IpNumericRangeSchema = t.Object({
  end: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  start: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const IpAddressRangeSchema = t.Object({
  end_ip: t.Optional(t.String()),
  start_ip: t.Optional(t.String()),
})

export const BaseIPSetSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    direct_destination_rules: t.Optional(t.Array(RuleSetSchema)),
    direct_source_rules: t.Optional(t.Array(RuleSetSchema)),
    indirect_destination_rules: t.Optional(t.Array(RuleSetSchema)),
    indirect_source_rules: t.Optional(t.Array(RuleSetSchema)),
    ip_addresses: t.Optional(t.Array(IpV4AddressSchema)),
    ip_numeric_ranges: t.Optional(t.Array(IpNumericRangeSchema)),
    ip_ranges: t.Optional(t.Array(IpAddressRangeSchema)),
    parent_security_groups: t.Optional(t.Array(ReferenceSchema)),
    translated_vm_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    vendor: t.Optional(t.String()),
    vendor_id: t.Optional(t.String()),
  }),
])

export const BaseL2NetworkSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    gateways: t.Optional(t.Array(t.String())),
    network_addresses: t.Optional(t.Array(t.String())),
  }),
])

export const BaseManagerSchema = BaseEntitySchema

export const BaseNSXManagerSchema = BaseManagerSchema

export const GroupSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({ members: t.Optional(t.Array(ReferenceSchema)) }),
])

export const BaseSecurityGroupSchema = t.Intersect([
  GroupSchema,
  t.Object({
    direct_destination_rules: t.Optional(t.Array(RuleSetSchema)),
    direct_members: t.Optional(t.Array(ReferenceSchema)),
    direct_source_rules: t.Optional(t.Array(RuleSetSchema)),
    excluded_members: t.Optional(t.Array(ReferenceSchema)),
    indirect_destination_rules: t.Optional(t.Array(RuleSetSchema)),
    indirect_source_rules: t.Optional(t.Array(RuleSetSchema)),
    members: t.Optional(t.Array(ReferenceSchema)),
    parents: t.Optional(t.Array(ReferenceSchema)),
    translated_vm_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vendor_id: t.Optional(t.String()),
  }),
])

export const BaseServiceSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({ port_ranges: t.Optional(t.Array(PortRangeSchema)), protocol: t.Optional(t.String()) }),
])

export const BaseServiceGroupSchema = GroupSchema

export const BaseVirtualMachineSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    default_gateway: t.Optional(t.String()),
    destination_firewall_rules: t.Optional(t.Array(RuleSetSchema)),
    ip_addresses: t.Optional(t.Array(IpV4AddressSchema)),
    ip_sets: t.Optional(t.Array(ReferenceSchema)),
    security_groups: t.Optional(t.Array(ReferenceSchema)),
    source_firewall_rules: t.Optional(t.Array(RuleSetSchema)),
    vnics: t.Optional(t.Array(ReferenceSchema)),
  }),
])

export const VlanSchema = t.Object({
  begin: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const BaseVnicSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    ip_addresses: t.Optional(t.Array(IpV4AddressSchema)),
    layer2_network: t.Optional(ReferenceSchema),
    vlan: t.Optional(VlanSchema),
    vm: t.Optional(ReferenceSchema),
  }),
])

export const BrocadeSwitchDataSourceSchema = SwitchDataSourceSchema

export const BrocadeSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export const CheckpointFirewallDataSourceSchema = SwitchDataSourceSchema

export const CheckpointFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export const CiscoSwitchTypeSchema = t.UnionEnum(
  ['CATALYST_3000', 'CATALYST_4500', 'CATALYST_6500', 'NEXUS_5K', 'NEXUS_7K', 'NEXUS_9K'],
  { default: undefined },
)

export const CiscoSwitchDataSourceSchema = t.Intersect([
  SwitchDataSourceSchema,
  t.Object({ switch_type: t.Optional(CiscoSwitchTypeSchema) }),
])

export const CiscoSwitchDataSourceRequestSchema = t.Intersect([
  SwitchDataSourceRequestSchema,
  t.Object({ switch_type: t.Optional(CiscoSwitchTypeSchema) }),
])

export const ClusterSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    nsx_manager: t.Optional(ReferenceSchema),
    num_cpu_cores: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    num_datastores: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    num_hosts: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    total_cpus: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    total_memory: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    vcenter_manager: t.Optional(ReferenceSchema),
    vendor_id: t.Optional(t.String()),
  }),
])

export const DataSourceEntityIdSchema = t.Object({
  entity_id: t.Optional(
    t.String({ example: '1000:104:12213212', description: 'Entity Identifier' }),
  ),
  entity_type: t.Optional(DataSourceTypeSchema),
})

export const DataSourceListResponseSchema = t.Object({
  results: t.Optional(t.Array(DataSourceEntityIdSchema)),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const DatasourceHealthSchema = t.Object(
  {
    health_error_code: t.Optional(t.String()),
    health_message: t.Optional(t.String()),
    health_status: t.Optional(
      t.UnionEnum(['HEALTHY', 'HEALTHY_WITH_WARNINGS', 'UNHEALTHY'], { default: undefined }),
    ),
  },
  { description: 'Datasource Health state' },
)

export const DatastoreSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({ vcenter_manager: t.Optional(ReferenceSchema), vendor_id: t.Optional(t.String()) }),
])

export const DellSwitchTypeSchema = t.UnionEnum(
  ['FORCE_10_MXL_10', 'POWERCONNECT_8024', 'S4048', 'Z9100', 'S6000'],
  { default: undefined },
)

export const DellSwitchDataSourceSchema = t.Intersect([
  SwitchDataSourceSchema,
  t.Object({ switch_type: t.Optional(DellSwitchTypeSchema) }),
])

export const DellSwitchDataSourceRequestSchema = t.Intersect([
  SwitchDataSourceRequestSchema,
  t.Object({ switch_type: t.Optional(DellSwitchTypeSchema) }),
])

export const DistributedVirtualPortgroupSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    distributed_virtual_switch: t.Optional(ReferenceSchema),
    vcenter_manager: t.Optional(ReferenceSchema),
    vendor_id: t.Optional(t.String()),
  }),
])

export const DistributedVirtualSwitchSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    hosts: t.Optional(t.Array(ReferenceSchema)),
    vcenter_manager: t.Optional(ReferenceSchema),
    vendor_id: t.Optional(t.String()),
  }),
])

export const DomainSchema = t.Object({
  domain_type: t.Optional(t.UnionEnum(['LDAP', 'LOCAL'], { example: 'LDAP', default: undefined })),
  value: t.Optional(
    t.String({
      example: 'example.com',
      description: 'domain value, not required for LOCAL domain',
    }),
  ),
})

export const EC2FirewallSchema = BaseFirewallSchema

export const EC2FirewallDirectionSchema = t.UnionEnum(['INBOUND', 'OUTBOUND'], {
  default: undefined,
})

export const EC2IPSetSchema = BaseIPSetSchema

export const EC2InstanceSchema = t.Intersect([
  BaseVirtualMachineSchema,
  t.Object({ region: t.Optional(t.String()), vpc: t.Optional(ReferenceSchema) }),
])

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export const EC2SGFirewallRuleSchema = t.Intersect([
  BaseFirewallRuleSchema,
  t.Object({
    direction: t.Optional(EC2FirewallDirectionSchema),
    owner_security_group: t.Optional(ReferenceSchema),
    vpc: t.Optional(ReferenceSchema),
  }),
])

export const EC2SecurityGroupSchema = t.Intersect([
  BaseSecurityGroupSchema,
  t.Object({ region: t.Optional(t.String()), vpc: t.Optional(ReferenceSchema) }),
])

export const EC2ServiceSchema = BaseServiceSchema

export const EntityIdSchema = t.Object({
  entity_id: t.Optional(
    t.String({ example: '1000:104:12213212', description: 'Entity Identifier' }),
  ),
  entity_type: t.Optional(EntityTypeSchema),
})

export const EntityIdWithTimeSchema = t.Object({
  entity_id: t.Optional(t.String({ description: 'Entity Identifier' })),
  entity_type: t.Optional(EntityTypeSchema),
  time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const EntityNameSchema = t.Intersect([
  EntityIdWithTimeSchema,
  t.Object({ name: t.Optional(t.String()) }),
])

export const FirewallDirectionSchema = t.UnionEnum(['IN', 'OUT', 'INOUT'], { default: undefined })

export const FlowTagSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ProtocolSchema = t.UnionEnum(['TCP', 'UDP', 'OTHER'], { default: undefined })

export const FlowTrafficTypeSchema = t.UnionEnum(['INTERNET_TRAFFIC', 'EAST_WEST_TRAFFIC'], {
  default: undefined,
})

export const FlowSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    destination_cluster: t.Optional(ReferenceSchema),
    destination_datacenter: t.Optional(ReferenceSchema),
    destination_folders: t.Optional(t.Array(ReferenceSchema)),
    destination_host: t.Optional(ReferenceSchema),
    destination_ip: t.Optional(IpV4AddressSchema),
    destination_ip_sets: t.Optional(t.Array(ReferenceSchema)),
    destination_l2_network: t.Optional(ReferenceSchema),
    destination_resource_pool: t.Optional(ReferenceSchema),
    destination_security_groups: t.Optional(t.Array(ReferenceSchema)),
    destination_security_tags: t.Optional(t.Array(ReferenceSchema)),
    destination_vm: t.Optional(ReferenceSchema),
    destination_vm_tags: t.Optional(t.Array(t.String())),
    destination_vnic: t.Optional(ReferenceSchema),
    destination_vpc: t.Optional(ReferenceSchema),
    firewall_action: t.Optional(FirewallActionSchema),
    flow_tag: t.Optional(t.Array(FlowTagSchema)),
    port: t.Optional(PortRangeSchema),
    protocol: t.Optional(ProtocolSchema),
    source_cluster: t.Optional(ReferenceSchema),
    source_datacenter: t.Optional(ReferenceSchema),
    source_folders: t.Optional(t.Array(ReferenceSchema)),
    source_host: t.Optional(ReferenceSchema),
    source_ip: t.Optional(IpV4AddressSchema),
    source_ip_sets: t.Optional(t.Array(ReferenceSchema)),
    source_l2_network: t.Optional(ReferenceSchema),
    source_resource_pool: t.Optional(ReferenceSchema),
    source_security_groups: t.Optional(t.Array(ReferenceSchema)),
    source_security_tags: t.Optional(t.Array(ReferenceSchema)),
    source_vm: t.Optional(ReferenceSchema),
    source_vm_tags: t.Optional(t.Array(t.String())),
    source_vnic: t.Optional(ReferenceSchema),
    source_vpc: t.Optional(ReferenceSchema),
    traffic_type: t.Optional(FlowTrafficTypeSchema),
    within_host: t.Optional(t.Boolean()),
  }),
])

export const FolderSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({ vcenter_manager: t.Optional(ReferenceSchema), vendor_id: t.Optional(t.String()) }),
])

export const IpAddressMembershipCriteriaSchema = t.Object(
  { ip_addresses: t.Optional(t.Array(t.String())) },
  { description: 'Ip Address membership definition' },
)

export const SearchMembershipCriteriaSchema = t.Object({
  entity_type: t.Optional(AllEntityTypeSchema),
  filter: t.Optional(t.String({ description: 'As defined in search end point' })),
})

export const GroupMembershipCriteriaSchema = t.Object(
  {
    ip_address_membership_criteria: t.Optional(IpAddressMembershipCriteriaSchema),
    membership_type: t.Optional(
      t.UnionEnum(['SearchMembershipCriteria', 'IPAddressMembershipCriteria'], {
        default: undefined,
      }),
    ),
    search_membership_criteria: t.Optional(SearchMembershipCriteriaSchema),
  },
  { description: 'EntityType currently restricted to VirtualMachine' },
)

export const HPOneViewManagerDataSourceSchema = SwitchDataSourceSchema

export const HPOneViewManagerDataSourceRequestSchema = SwitchDataSourceSchema

export const HPVCManagerDataSourceSchema = SwitchDataSourceSchema

export const HPVCManagerDataSourceRequestSchema = SwitchDataSourceSchema

export const HostSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    cluster: t.Optional(ReferenceSchema),
    connection_state: t.Optional(t.String()),
    datastores: t.Optional(t.Array(ReferenceSchema)),
    maintenance_mode: t.Optional(t.String()),
    nsx_manager: t.Optional(ReferenceSchema),
    service_tag: t.Optional(t.String()),
    vcenter_manager: t.Optional(ReferenceSchema),
    vendor_id: t.Optional(t.String()),
    vm_count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    vmknics: t.Optional(t.Array(ReferenceSchema)),
  }),
])

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export const MetaEntityTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const MicroSecGroupSchema = t.Object({ entity: t.Optional(ReferenceSchema) })

export const NSXControllerDataCollectionSchema = t.Object({
  controller_password: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean({ default: false })),
})

export const NSXDistributedFirewallSchema = t.Intersect([
  BaseFirewallSchema,
  t.Object({ vendor_id: t.Optional(t.String()) }),
])

export const ScopeEnumSchema = t.UnionEnum(['UNIVERSAL', 'GLOBAL'], { default: undefined })

export const NSXFirewallRuleSchema = t.Intersect([
  BaseFirewallRuleSchema,
  t.Object({
    direction: t.Optional(FirewallDirectionSchema),
    logging_enabled: t.Optional(t.Boolean()),
    nsx_managers: t.Optional(t.Array(ReferenceSchema)),
    scope: t.Optional(ScopeEnumSchema),
  }),
])

export const NSXIPSetSchema = t.Intersect([
  BaseIPSetSchema,
  t.Object({
    nsx_managers: t.Optional(t.Array(ReferenceSchema)),
    scope: t.Optional(ScopeEnumSchema),
  }),
])

export const NSXRedirectRuleSchema = t.Intersect([
  BaseFirewallRuleSchema,
  t.Object({
    direction: t.Optional(FirewallDirectionSchema),
    logging_enabled: t.Optional(t.Boolean()),
    service_profile: t.Optional(t.String()),
  }),
])

export const NSXSecurityGroupSchema = t.Intersect([
  BaseSecurityGroupSchema,
  t.Object({
    ip_sets: t.Optional(t.Array(ReferenceSchema)),
    nsx_managers: t.Optional(t.Array(ReferenceSchema)),
    scope: t.Optional(ScopeEnumSchema),
    security_tags: t.Optional(t.Array(ReferenceSchema)),
  }),
])

export const NSXServiceSchema = t.Intersect([
  BaseServiceSchema,
  t.Object({
    nsx_managers: t.Optional(t.Array(ReferenceSchema)),
    scope: t.Optional(ScopeEnumSchema),
    vendor_id: t.Optional(t.String()),
  }),
])

export const NSXServiceGroupSchema = t.Intersect([
  BaseServiceGroupSchema,
  t.Object({
    nsx_managers: t.Optional(t.Array(ReferenceSchema)),
    scope: t.Optional(ScopeEnumSchema),
    vendor_id: t.Optional(t.String()),
  }),
])

export const NSXVManagerSchema = t.Intersect([
  BaseNSXManagerSchema,
  t.Object({
    fqdn: t.Optional(t.String()),
    ip_address: t.Optional(IpV4AddressSchema),
    primary_nsx_manager: t.Optional(ReferenceSchema),
    role: t.Optional(t.String()),
    version: t.Optional(t.String()),
    vm: t.Optional(ReferenceSchema),
  }),
])

export const NSXVManagerDataSourceSchema = t.Intersect([
  BaseDataSourceSchema,
  t.Object({
    central_cli_enabled: t.Optional(t.Boolean({ default: false })),
    credentials: t.Optional(PasswordCredentialsSchema),
    ipfix_enabled: t.Optional(t.Boolean({ default: false })),
    vcenter_id: t.Optional(t.String({ description: 'Associated vcenter data source entity Id' })),
  }),
])

export const NSXVManagerDataSourceRequestSchema = t.Intersect([
  BaseDataSourceRequestSchema,
  t.Object({
    central_cli_enabled: t.Optional(t.Boolean({ default: false })),
    credentials: PasswordCredentialsSchema,
    ipfix_enabled: t.Optional(t.Boolean({ default: false })),
    vcenter_id: t.String({ description: 'Associated vcenter data source entity Id' }),
  }),
])

export const NameRequestParamSchema = t.Object({
  entity_id: t.Optional(t.String()),
  time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NamesRequestSchema = t.Object({
  entities: t.Optional(t.Array(NameRequestParamSchema)),
})

export const NamesResponseSchema = t.Object({ entities: t.Optional(t.Array(EntityNameSchema)) })

export const NodeTypeSchema = t.Literal('Node')

export const NodeSchema = t.Object({
  entity_type: t.Optional(NodeTypeSchema),
  id: t.Optional(t.String()),
  ip_address: t.Optional(t.String()),
  name: t.Optional(t.String()),
  node_id: t.Optional(t.String()),
  node_type: t.Optional(t.UnionEnum(['PROXY_VM', 'PLATFORM_VM'], { default: undefined })),
})

export const NodeIdSchema = t.Object({
  entity_type: t.Optional(NodeTypeSchema),
  id: t.Optional(t.String({ example: '1000:104:12213212', description: 'Entity Identifier' })),
})

export const NodeListResultSchema = t.Object({
  results: t.Optional(t.Array(NodeIdSchema)),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const PagedListResponseSchema = t.Object({
  cursor: t.Optional(t.String()),
  end_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  results: t.Optional(t.Array(EntityIdSchema)),
  start_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PagedListResponseWithTimeSchema = t.Object({
  cursor: t.Optional(t.String({ example: 'ML12eu02==' })),
  end_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1504739809 }),
  ),
  results: t.Optional(t.Array(EntityIdWithTimeSchema)),
  start_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1504739809 }),
  ),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 100 })),
})

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export const ProblemEventSchema = t.Intersect([
  BaseEventSchema,
  t.Object({
    event_close_time_epoch_ms: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    severity: t.Optional(
      t.UnionEnum(['CRITICAL', 'MODERATE', 'WARNING', 'INFO'], { default: undefined }),
    ),
  }),
])

export const SimplePortRangeSchema = t.Object({
  end: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const RecommendedRuleSchema = t.Object({
  action: t.Optional(t.UnionEnum(['ALLOW', 'DROP'], { default: undefined })),
  destinations: t.Optional(t.Array(ReferenceSchema)),
  port_ranges: t.Optional(t.Array(SimplePortRangeSchema)),
  protocols: t.Optional(t.Array(t.String())),
  sources: t.Optional(t.Array(ReferenceSchema)),
})

export const TimeRangeSchema = t.Object({
  end_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  start_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const RecommendedRulesSchema = t.Object({
  results: t.Optional(t.Array(RecommendedRuleSchema)),
  time_range: t.Optional(TimeRangeSchema),
})

export const RecommendedRulesRequestSchema = t.Object(
  {
    group_1: t.Optional(MicroSecGroupSchema),
    group_2: t.Optional(MicroSecGroupSchema),
    time_range: t.Optional(TimeRangeSchema),
  },
  {
    example: {
      group_1: { entity: { entity_id: '10000:562:1904698621', entity_type: 'Tier' } },
      group_2: { entity: { entity_id: '10000:562:1780351215', entity_type: 'Tier' } },
    },
  },
)

export const ResourcePoolSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({ vcenter_manager: t.Optional(ReferenceSchema), vendor_id: t.Optional(t.String()) }),
])

export const SNMP2cConfigSchema = t.Object({ community_string: t.Optional(t.String()) })

export const SNMP3ConfigSchema = t.Object({
  authentication_password: t.Optional(t.String()),
  authentication_type: t.Optional(t.UnionEnum(['NO_AUTH', 'MD5', 'SHA'], { default: undefined })),
  context_name: t.Optional(t.String()),
  privacy_password: t.Optional(t.String()),
  privacy_type: t.Optional(
    t.UnionEnum(['AES', 'DES', 'AES128', 'AES192', 'AES256', '3DES', 'NO_PRIV'], {
      default: undefined,
    }),
  ),
  username: t.Optional(t.String()),
})

export const SNMPConfigSchema = t.Object({
  config_snmp_2c: t.Optional(SNMP2cConfigSchema),
  config_snmp_3: t.Optional(SNMP3ConfigSchema),
  snmp_enabled: t.Optional(t.Boolean({ default: false })),
  snmp_version: t.Optional(t.UnionEnum(['v2c', 'v3'], { default: undefined })),
})

export const SortByClauseSchema = t.Object({
  field: t.Optional(t.String()),
  order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
})

export const SearchRequestSchema = t.Object({
  cursor: t.Optional(t.String()),
  entity_type: t.Optional(AllEntityTypeSchema),
  filter: t.Optional(t.String({ description: 'query filter' })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort_by: t.Optional(SortByClauseSchema),
  time_range: t.Optional(TimeRangeSchema),
})

export const SecurityTagSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    description: t.Optional(t.String()),
    direct_security_groups: t.Optional(t.Array(ReferenceSchema)),
    nsx_manager: t.Optional(ReferenceSchema),
    security_groups: t.Optional(t.Array(ReferenceSchema)),
    vendor_id: t.Optional(t.String()),
  }),
])

export const SimpleListResponseSchema = t.Object({
  results: t.Optional(t.Array(EntityIdSchema)),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TierSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    application: t.Optional(ReferenceSchema),
    group_membership_criteria: t.Optional(t.Array(GroupMembershipCriteriaSchema)),
  }),
])

export const TierListResponseSchema = t.Object({ results: t.Optional(t.Array(TierSchema)) })

export const TierRequestSchema = t.Object(
  {
    group_membership_criteria: t.Optional(t.Array(GroupMembershipCriteriaSchema)),
    name: t.Optional(t.String()),
  },
  {
    example: {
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
  },
)

export const TokenSchema = t.Object({
  expiry: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'expiry epoch time in secs.',
    }),
  ),
  token: t.Optional(t.String()),
})

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export const UserCredentialSchema = t.Object({
  domain: t.Optional(DomainSchema),
  password: t.Optional(t.String({ example: 'password' })),
  username: t.Optional(t.String({ example: 'admin@vrni.com' })),
})

export const VCDatacenterSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({ vcenter_manager: t.Optional(ReferenceSchema), vendor_id: t.Optional(t.String()) }),
])

export const VCenterDataSourceSchema = t.Intersect(
  [BaseDataSourceSchema, t.Object({ credentials: t.Optional(PasswordCredentialsSchema) })],
  {
    example: {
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
  },
)

export const VCenterDataSourceRequestSchema = t.Intersect([
  BaseDataSourceRequestSchema,
  t.Object({ credentials: t.Optional(PasswordCredentialsSchema) }),
])

export const VCenterManagerSchema = t.Intersect([
  BaseManagerSchema,
  t.Object({
    fqdn: t.Optional(t.String()),
    ip_address: t.Optional(IpV4AddressSchema),
    nsx_manager: t.Optional(ReferenceSchema),
    vm: t.Optional(ReferenceSchema),
  }),
])

export const VPCSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    cidr_block: t.Optional(IpV4AddressSchema),
    default_vpc: t.Optional(t.Boolean()),
    last_synched_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    region: t.Optional(t.String()),
    state: t.Optional(t.String()),
    vendor_id: t.Optional(t.String()),
  }),
])

export const VersionResponseSchema = t.Object({ api_version: t.Optional(t.String()) })

export const VirtualMachineSchema = t.Intersect([
  BaseVirtualMachineSchema,
  t.Object({
    applied_to_destination_rules: t.Optional(t.Array(RuleSetSchema)),
    applied_to_source_rules: t.Optional(t.Array(RuleSetSchema)),
    cluster: t.Optional(ReferenceSchema),
    datacenter: t.Optional(ReferenceSchema),
    datastores: t.Optional(t.Array(ReferenceSchema)),
    destination_inversion_rules: t.Optional(t.Array(RuleSetSchema)),
    folders: t.Optional(t.Array(ReferenceSchema)),
    host: t.Optional(ReferenceSchema),
    layer2_networks: t.Optional(t.Array(ReferenceSchema)),
    nsx_manager: t.Optional(ReferenceSchema),
    resource_pool: t.Optional(ReferenceSchema),
    security_tags: t.Optional(t.Array(ReferenceSchema)),
    source_inversion_rules: t.Optional(t.Array(RuleSetSchema)),
    vcenter_manager: t.Optional(ReferenceSchema),
    vendor_id: t.Optional(t.String()),
    vlans: t.Optional(t.Array(VlanSchema)),
  }),
])

export const VlanL2NetworkSchema = t.Intersect([
  BaseL2NetworkSchema,
  t.Object({
    distributed_virtual_portgroups: t.Optional(t.Array(ReferenceSchema)),
    distributed_virtual_switches: t.Optional(t.Array(ReferenceSchema)),
    vlan_id: t.Optional(t.String()),
  }),
])

export const VmknicSchema = t.Intersect([
  BaseEntitySchema,
  t.Object({
    host: t.Optional(ReferenceSchema),
    ip_addresses: t.Optional(t.Array(IpV4AddressSchema)),
    layer2_network: t.Optional(ReferenceSchema),
    vlan: t.Optional(VlanSchema),
  }),
])

export const VnicSchema = BaseVnicSchema

export const VxlanLayer2NetworkSchema = t.Intersect([
  BaseL2NetworkSchema,
  t.Object({
    nsx_managers: t.Optional(t.Array(ReferenceSchema)),
    scope: t.Optional(ScopeEnumSchema),
    segment_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    vteps: t.Optional(t.Array(ReferenceSchema)),
  }),
])
