import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AllEntityTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AllEntityType' }),
)

export type AllEntityType = v.InferOutput<typeof AllEntityTypeSchema>

export const ErrorDetailSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      message: v.string(),
      target: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ApiErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      details: v.array(ErrorDetailSchema),
      message: v.string(),
    }),
  ),
  v.metadata({ ref: 'ApiError' }),
)

export type ApiError = v.InferOutput<typeof ApiErrorSchema>

export const EntityTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EntityType' }),
)

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const BaseEntitySchema = v.pipe(
  v.partial(v.object({ entity_id: v.string(), entity_type: EntityTypeSchema, name: v.string() })),
  v.metadata({ ref: 'BaseEntity' }),
)

export type BaseEntity = v.InferOutput<typeof BaseEntitySchema>

export const ApplicationSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        create_time: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        created_by: v.string(),
        last_modified_by: v.string(),
        last_modified_time: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'Application' }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const ApplicationRequestSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.metadata({ ref: 'ApplicationRequest' }),
)

export type ApplicationRequest = v.InferOutput<typeof ApplicationRequestSchema>

export const DataSourceTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DataSourceType' }),
)

export type DataSourceType = v.InferOutput<typeof DataSourceTypeSchema>

export const BaseDataSourceSchema = v.pipe(
  v.object({
    enabled: v.optional(v.boolean(), true),
    entity_id: v.optional(v.string()),
    entity_type: v.optional(DataSourceTypeSchema),
    fqdn: v.optional(v.pipe(v.string(), v.metadata({ examples: ['your.domain.com'] }))),
    ip: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.10.1'] }))),
    nickname: v.optional(v.pipe(v.string(), v.metadata({ examples: ['vc1'] }))),
    notes: v.optional(v.string()),
    proxy_id: v.optional(
      v.pipe(
        v.string(),
        v.description('proxy vm which should register this vcenter'),
        v.metadata({ examples: ['1000:104:12313412'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'BaseDataSource' }),
)

export type BaseDataSource = v.InferOutput<typeof BaseDataSourceSchema>

export const PasswordCredentialsSchema = v.pipe(
  v.object({ password: v.string(), username: v.string() }),
  v.metadata({ ref: 'PasswordCredentials' }),
)

export type PasswordCredentials = v.InferOutput<typeof PasswordCredentialsSchema>

export const SwitchDataSourceSchema = v.pipe(
  v.intersect([
    BaseDataSourceSchema,
    v.partial(v.object({ credentials: PasswordCredentialsSchema })),
  ]),
  v.metadata({ ref: 'SwitchDataSource' }),
)

export type SwitchDataSource = v.InferOutput<typeof SwitchDataSourceSchema>

export const AristaSwitchDataSourceSchema = SwitchDataSourceSchema

export type AristaSwitchDataSource = v.InferOutput<typeof AristaSwitchDataSourceSchema>

export const BaseDataSourceRequestSchema = v.pipe(
  v.object({
    enabled: v.optional(v.boolean(), true),
    fqdn: v.optional(v.pipe(v.string(), v.metadata({ examples: ['your.domain.com'] }))),
    ip: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.10.1'] }))),
    nickname: v.pipe(v.string(), v.metadata({ examples: ['vc1'] })),
    notes: v.optional(v.string()),
    proxy_id: v.pipe(
      v.string(),
      v.description('proxy vm which should register this vcenter'),
      v.metadata({ examples: ['1000:104:12313412'] }),
    ),
  }),
  v.metadata({ ref: 'BaseDataSourceRequest' }),
)

export type BaseDataSourceRequest = v.InferOutput<typeof BaseDataSourceRequestSchema>

export const SwitchDataSourceRequestSchema = v.pipe(
  v.intersect([
    BaseDataSourceRequestSchema,
    v.partial(v.object({ credentials: PasswordCredentialsSchema })),
  ]),
  v.metadata({ ref: 'SwitchDataSourceRequest' }),
)

export type SwitchDataSourceRequest = v.InferOutput<typeof SwitchDataSourceRequestSchema>

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type AristaSwitchDataSourceRequest = v.InferOutput<
  typeof AristaSwitchDataSourceRequestSchema
>

export const ReferenceSchema = v.pipe(
  v.partial(v.object({ entity_id: v.string(), entity_type: EntityTypeSchema })),
  v.metadata({ ref: 'Reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const BaseEventSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        admin_state: v.picklist(['ENABLED', 'DISABLED']),
        anchor_entities: v.array(ReferenceSchema),
        archived: v.boolean(),
        event_tags: v.array(v.string()),
        event_time_epoch_ms: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        message: v.string(),
        related_entities: v.array(ReferenceSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'BaseEvent' }),
)

export type BaseEvent = v.InferOutput<typeof BaseEventSchema>

export const RuleSetSchema = v.pipe(
  v.partial(
    v.object({
      firewall: ReferenceSchema,
      rule_set_type: v.picklist(['NSX_STANDARD', 'NSX_REDIRECT', 'AWS_STANDARD']),
      rules: v.array(ReferenceSchema),
    }),
  ),
  v.metadata({ ref: 'RuleSet' }),
)

export type RuleSet = v.InferOutput<typeof RuleSetSchema>

export const BaseFirewallSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({ exclusions: v.array(ReferenceSchema), firewall_rules: v.array(RuleSetSchema) }),
    ),
  ]),
  v.metadata({ ref: 'BaseFirewall' }),
)

export type BaseFirewall = v.InferOutput<typeof BaseFirewallSchema>

export const FirewallActionSchema = v.pipe(
  v.picklist(['ALLOW', 'ACCEPT', 'DENY', 'DROP', 'REJECT', 'REDIRECT', 'DO_NOT_REDIRECT']),
  v.metadata({ ref: 'FirewallAction' }),
)

export type FirewallAction = v.InferOutput<typeof FirewallActionSchema>

export const PortRangeSchema = v.pipe(
  v.partial(
    v.object({
      display: v.string(),
      end: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      iana_name: v.string(),
      iana_port_display: v.string(),
      start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'PortRange' }),
)

export type PortRange = v.InferOutput<typeof PortRangeSchema>

export const BaseFirewallRuleSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        action: FirewallActionSchema,
        destination_any: v.boolean(),
        destination_inversion: v.boolean(),
        destinations: v.array(ReferenceSchema),
        disabled: v.boolean(),
        port_ranges: v.array(PortRangeSchema),
        rule_id: v.string(),
        section_id: v.string(),
        section_name: v.string(),
        sequence_number: v.pipe(v.number(), v.integer()),
        service_any: v.boolean(),
        services: v.array(ReferenceSchema),
        source_any: v.boolean(),
        source_inversion: v.boolean(),
        sources: v.array(ReferenceSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'BaseFirewallRule' }),
)

export type BaseFirewallRule = v.InferOutput<typeof BaseFirewallRuleSchema>

export const IpV4AddressSchema = v.pipe(
  v.partial(v.object({ ip_address: v.string(), netmask: v.string(), network_address: v.string() })),
  v.metadata({ ref: 'IpV4Address' }),
)

export type IpV4Address = v.InferOutput<typeof IpV4AddressSchema>

export const IpNumericRangeSchema = v.pipe(
  v.partial(
    v.object({
      end: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      start: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'IpNumericRange' }),
)

export type IpNumericRange = v.InferOutput<typeof IpNumericRangeSchema>

export const IpAddressRangeSchema = v.pipe(
  v.partial(v.object({ end_ip: v.string(), start_ip: v.string() })),
  v.metadata({ ref: 'IpAddressRange' }),
)

export type IpAddressRange = v.InferOutput<typeof IpAddressRangeSchema>

export const BaseIPSetSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        direct_destination_rules: v.array(RuleSetSchema),
        direct_source_rules: v.array(RuleSetSchema),
        indirect_destination_rules: v.array(RuleSetSchema),
        indirect_source_rules: v.array(RuleSetSchema),
        ip_addresses: v.array(IpV4AddressSchema),
        ip_numeric_ranges: v.array(IpNumericRangeSchema),
        ip_ranges: v.array(IpAddressRangeSchema),
        parent_security_groups: v.array(ReferenceSchema),
        translated_vm_count: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        vendor: v.string(),
        vendor_id: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'BaseIPSet' }),
)

export type BaseIPSet = v.InferOutput<typeof BaseIPSetSchema>

export const BaseL2NetworkSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(v.object({ gateways: v.array(v.string()), network_addresses: v.array(v.string()) })),
  ]),
  v.metadata({ ref: 'BaseL2Network' }),
)

export type BaseL2Network = v.InferOutput<typeof BaseL2NetworkSchema>

export const BaseManagerSchema = BaseEntitySchema

export type BaseManager = v.InferOutput<typeof BaseManagerSchema>

export const BaseNSXManagerSchema = BaseManagerSchema

export type BaseNSXManager = v.InferOutput<typeof BaseNSXManagerSchema>

export const GroupSchema = v.pipe(
  v.intersect([BaseEntitySchema, v.partial(v.object({ members: v.array(ReferenceSchema) }))]),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const BaseSecurityGroupSchema = v.pipe(
  v.intersect([
    GroupSchema,
    v.partial(
      v.object({
        direct_destination_rules: v.array(RuleSetSchema),
        direct_members: v.array(ReferenceSchema),
        direct_source_rules: v.array(RuleSetSchema),
        excluded_members: v.array(ReferenceSchema),
        indirect_destination_rules: v.array(RuleSetSchema),
        indirect_source_rules: v.array(RuleSetSchema),
        members: v.array(ReferenceSchema),
        parents: v.array(ReferenceSchema),
        translated_vm_count: v.pipe(v.number(), v.integer()),
        vendor_id: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'BaseSecurityGroup' }),
)

export type BaseSecurityGroup = v.InferOutput<typeof BaseSecurityGroupSchema>

export const BaseServiceSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(v.object({ port_ranges: v.array(PortRangeSchema), protocol: v.string() })),
  ]),
  v.metadata({ ref: 'BaseService' }),
)

export type BaseService = v.InferOutput<typeof BaseServiceSchema>

export const BaseServiceGroupSchema = GroupSchema

export type BaseServiceGroup = v.InferOutput<typeof BaseServiceGroupSchema>

export const BaseVirtualMachineSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        default_gateway: v.string(),
        destination_firewall_rules: v.array(RuleSetSchema),
        ip_addresses: v.array(IpV4AddressSchema),
        ip_sets: v.array(ReferenceSchema),
        security_groups: v.array(ReferenceSchema),
        source_firewall_rules: v.array(RuleSetSchema),
        vnics: v.array(ReferenceSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'BaseVirtualMachine' }),
)

export type BaseVirtualMachine = v.InferOutput<typeof BaseVirtualMachineSchema>

export const VlanSchema = v.pipe(
  v.partial(
    v.object({ begin: v.pipe(v.number(), v.integer()), end: v.pipe(v.number(), v.integer()) }),
  ),
  v.metadata({ ref: 'Vlan' }),
)

export type Vlan = v.InferOutput<typeof VlanSchema>

export const BaseVnicSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        ip_addresses: v.array(IpV4AddressSchema),
        layer2_network: ReferenceSchema,
        vlan: VlanSchema,
        vm: ReferenceSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'BaseVnic' }),
)

export type BaseVnic = v.InferOutput<typeof BaseVnicSchema>

export const BrocadeSwitchDataSourceSchema = SwitchDataSourceSchema

export type BrocadeSwitchDataSource = v.InferOutput<typeof BrocadeSwitchDataSourceSchema>

export const BrocadeSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type BrocadeSwitchDataSourceRequest = v.InferOutput<
  typeof BrocadeSwitchDataSourceRequestSchema
>

export const CheckpointFirewallDataSourceSchema = SwitchDataSourceSchema

export type CheckpointFirewallDataSource = v.InferOutput<typeof CheckpointFirewallDataSourceSchema>

export const CheckpointFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type CheckpointFirewallDataSourceRequest = v.InferOutput<
  typeof CheckpointFirewallDataSourceRequestSchema
>

export const CiscoSwitchTypeSchema = v.pipe(
  v.picklist([
    'CATALYST_3000',
    'CATALYST_4500',
    'CATALYST_6500',
    'NEXUS_5K',
    'NEXUS_7K',
    'NEXUS_9K',
  ]),
  v.metadata({ ref: 'CiscoSwitchType' }),
)

export type CiscoSwitchType = v.InferOutput<typeof CiscoSwitchTypeSchema>

export const CiscoSwitchDataSourceSchema = v.pipe(
  v.intersect([
    SwitchDataSourceSchema,
    v.partial(v.object({ switch_type: CiscoSwitchTypeSchema })),
  ]),
  v.metadata({ ref: 'CiscoSwitchDataSource' }),
)

export type CiscoSwitchDataSource = v.InferOutput<typeof CiscoSwitchDataSourceSchema>

export const CiscoSwitchDataSourceRequestSchema = v.pipe(
  v.intersect([
    SwitchDataSourceRequestSchema,
    v.partial(v.object({ switch_type: CiscoSwitchTypeSchema })),
  ]),
  v.metadata({ ref: 'CiscoSwitchDataSourceRequest' }),
)

export type CiscoSwitchDataSourceRequest = v.InferOutput<typeof CiscoSwitchDataSourceRequestSchema>

export const ClusterSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        nsx_manager: ReferenceSchema,
        num_cpu_cores: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        num_datastores: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        num_hosts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        total_cpus: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        total_memory: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        vcenter_manager: ReferenceSchema,
        vendor_id: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'Cluster' }),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const DataSourceEntityIdSchema = v.pipe(
  v.partial(
    v.object({
      entity_id: v.pipe(
        v.string(),
        v.description('Entity Identifier'),
        v.metadata({ examples: ['1000:104:12213212'] }),
      ),
      entity_type: DataSourceTypeSchema,
    }),
  ),
  v.metadata({ ref: 'DataSourceEntityId' }),
)

export type DataSourceEntityId = v.InferOutput<typeof DataSourceEntityIdSchema>

export const DataSourceListResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.array(DataSourceEntityIdSchema),
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'DataSourceListResponse' }),
)

export type DataSourceListResponse = v.InferOutput<typeof DataSourceListResponseSchema>

export const DatasourceHealthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        health_error_code: v.string(),
        health_message: v.string(),
        health_status: v.picklist(['HEALTHY', 'HEALTHY_WITH_WARNINGS', 'UNHEALTHY']),
      }),
    ),
    v.description('Datasource Health state'),
  ),
  v.metadata({ ref: 'DatasourceHealth' }),
)

export type DatasourceHealth = v.InferOutput<typeof DatasourceHealthSchema>

export const DatastoreSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(v.object({ vcenter_manager: ReferenceSchema, vendor_id: v.string() })),
  ]),
  v.metadata({ ref: 'Datastore' }),
)

export type Datastore = v.InferOutput<typeof DatastoreSchema>

export const DellSwitchTypeSchema = v.pipe(
  v.picklist(['FORCE_10_MXL_10', 'POWERCONNECT_8024', 'S4048', 'Z9100', 'S6000']),
  v.metadata({ ref: 'DellSwitchType' }),
)

export type DellSwitchType = v.InferOutput<typeof DellSwitchTypeSchema>

export const DellSwitchDataSourceSchema = v.pipe(
  v.intersect([SwitchDataSourceSchema, v.partial(v.object({ switch_type: DellSwitchTypeSchema }))]),
  v.metadata({ ref: 'DellSwitchDataSource' }),
)

export type DellSwitchDataSource = v.InferOutput<typeof DellSwitchDataSourceSchema>

export const DellSwitchDataSourceRequestSchema = v.pipe(
  v.intersect([
    SwitchDataSourceRequestSchema,
    v.partial(v.object({ switch_type: DellSwitchTypeSchema })),
  ]),
  v.metadata({ ref: 'DellSwitchDataSourceRequest' }),
)

export type DellSwitchDataSourceRequest = v.InferOutput<typeof DellSwitchDataSourceRequestSchema>

export const DistributedVirtualPortgroupSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        distributed_virtual_switch: ReferenceSchema,
        vcenter_manager: ReferenceSchema,
        vendor_id: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'DistributedVirtualPortgroup' }),
)

export type DistributedVirtualPortgroup = v.InferOutput<typeof DistributedVirtualPortgroupSchema>

export const DistributedVirtualSwitchSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        hosts: v.array(ReferenceSchema),
        vcenter_manager: ReferenceSchema,
        vendor_id: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'DistributedVirtualSwitch' }),
)

export type DistributedVirtualSwitch = v.InferOutput<typeof DistributedVirtualSwitchSchema>

export const DomainSchema = v.pipe(
  v.partial(
    v.object({
      domain_type: v.pipe(v.picklist(['LDAP', 'LOCAL']), v.metadata({ examples: ['LDAP'] })),
      value: v.pipe(
        v.string(),
        v.description('domain value, not required for LOCAL domain'),
        v.metadata({ examples: ['example.com'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Domain' }),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const EC2FirewallSchema = BaseFirewallSchema

export type EC2Firewall = v.InferOutput<typeof EC2FirewallSchema>

export const EC2FirewallDirectionSchema = v.pipe(
  v.picklist(['INBOUND', 'OUTBOUND']),
  v.metadata({ ref: 'EC2FirewallDirection' }),
)

export type EC2FirewallDirection = v.InferOutput<typeof EC2FirewallDirectionSchema>

export const EC2IPSetSchema = BaseIPSetSchema

export type EC2IPSet = v.InferOutput<typeof EC2IPSetSchema>

export const EC2InstanceSchema = v.pipe(
  v.intersect([
    BaseVirtualMachineSchema,
    v.partial(v.object({ region: v.string(), vpc: ReferenceSchema })),
  ]),
  v.metadata({ ref: 'EC2Instance' }),
)

export type EC2Instance = v.InferOutput<typeof EC2InstanceSchema>

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export type EC2NetworkInterface = v.InferOutput<typeof EC2NetworkInterfaceSchema>

export const EC2SGFirewallRuleSchema = v.pipe(
  v.intersect([
    BaseFirewallRuleSchema,
    v.partial(
      v.object({
        direction: EC2FirewallDirectionSchema,
        owner_security_group: ReferenceSchema,
        vpc: ReferenceSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'EC2SGFirewallRule' }),
)

export type EC2SGFirewallRule = v.InferOutput<typeof EC2SGFirewallRuleSchema>

export const EC2SecurityGroupSchema = v.pipe(
  v.intersect([
    BaseSecurityGroupSchema,
    v.partial(v.object({ region: v.string(), vpc: ReferenceSchema })),
  ]),
  v.metadata({ ref: 'EC2SecurityGroup' }),
)

export type EC2SecurityGroup = v.InferOutput<typeof EC2SecurityGroupSchema>

export const EC2ServiceSchema = BaseServiceSchema

export type EC2Service = v.InferOutput<typeof EC2ServiceSchema>

export const EntityIdSchema = v.pipe(
  v.partial(
    v.object({
      entity_id: v.pipe(
        v.string(),
        v.description('Entity Identifier'),
        v.metadata({ examples: ['1000:104:12213212'] }),
      ),
      entity_type: EntityTypeSchema,
    }),
  ),
  v.metadata({ ref: 'EntityId' }),
)

export type EntityId = v.InferOutput<typeof EntityIdSchema>

export const EntityIdWithTimeSchema = v.pipe(
  v.partial(
    v.object({
      entity_id: v.pipe(v.string(), v.description('Entity Identifier')),
      entity_type: EntityTypeSchema,
      time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'EntityIdWithTime' }),
)

export type EntityIdWithTime = v.InferOutput<typeof EntityIdWithTimeSchema>

export const EntityNameSchema = v.pipe(
  v.intersect([EntityIdWithTimeSchema, v.partial(v.object({ name: v.string() }))]),
  v.metadata({ ref: 'EntityName' }),
)

export type EntityName = v.InferOutput<typeof EntityNameSchema>

export const FirewallDirectionSchema = v.pipe(
  v.picklist(['IN', 'OUT', 'INOUT']),
  v.metadata({ ref: 'FirewallDirection' }),
)

export type FirewallDirection = v.InferOutput<typeof FirewallDirectionSchema>

export const FlowTagSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'FlowTag' }),
)

export type FlowTag = v.InferOutput<typeof FlowTagSchema>

export const ProtocolSchema = v.pipe(
  v.picklist(['TCP', 'UDP', 'OTHER']),
  v.metadata({ ref: 'Protocol' }),
)

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const FlowTrafficTypeSchema = v.pipe(
  v.picklist(['INTERNET_TRAFFIC', 'EAST_WEST_TRAFFIC']),
  v.metadata({ ref: 'FlowTrafficType' }),
)

export type FlowTrafficType = v.InferOutput<typeof FlowTrafficTypeSchema>

export const FlowSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        destination_cluster: ReferenceSchema,
        destination_datacenter: ReferenceSchema,
        destination_folders: v.array(ReferenceSchema),
        destination_host: ReferenceSchema,
        destination_ip: IpV4AddressSchema,
        destination_ip_sets: v.array(ReferenceSchema),
        destination_l2_network: ReferenceSchema,
        destination_resource_pool: ReferenceSchema,
        destination_security_groups: v.array(ReferenceSchema),
        destination_security_tags: v.array(ReferenceSchema),
        destination_vm: ReferenceSchema,
        destination_vm_tags: v.array(v.string()),
        destination_vnic: ReferenceSchema,
        destination_vpc: ReferenceSchema,
        firewall_action: FirewallActionSchema,
        flow_tag: v.array(FlowTagSchema),
        port: PortRangeSchema,
        protocol: ProtocolSchema,
        source_cluster: ReferenceSchema,
        source_datacenter: ReferenceSchema,
        source_folders: v.array(ReferenceSchema),
        source_host: ReferenceSchema,
        source_ip: IpV4AddressSchema,
        source_ip_sets: v.array(ReferenceSchema),
        source_l2_network: ReferenceSchema,
        source_resource_pool: ReferenceSchema,
        source_security_groups: v.array(ReferenceSchema),
        source_security_tags: v.array(ReferenceSchema),
        source_vm: ReferenceSchema,
        source_vm_tags: v.array(v.string()),
        source_vnic: ReferenceSchema,
        source_vpc: ReferenceSchema,
        traffic_type: FlowTrafficTypeSchema,
        within_host: v.boolean(),
      }),
    ),
  ]),
  v.metadata({ ref: 'Flow' }),
)

export type Flow = v.InferOutput<typeof FlowSchema>

export const FolderSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(v.object({ vcenter_manager: ReferenceSchema, vendor_id: v.string() })),
  ]),
  v.metadata({ ref: 'Folder' }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const IpAddressMembershipCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ ip_addresses: v.array(v.string()) })),
    v.description('Ip Address membership definition'),
  ),
  v.metadata({ ref: 'IpAddressMembershipCriteria' }),
)

export type IpAddressMembershipCriteria = v.InferOutput<typeof IpAddressMembershipCriteriaSchema>

export const SearchMembershipCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      entity_type: AllEntityTypeSchema,
      filter: v.pipe(v.string(), v.description('As defined in search end point')),
    }),
  ),
  v.metadata({ ref: 'SearchMembershipCriteria' }),
)

export type SearchMembershipCriteria = v.InferOutput<typeof SearchMembershipCriteriaSchema>

export const GroupMembershipCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ip_address_membership_criteria: IpAddressMembershipCriteriaSchema,
        membership_type: v.picklist(['SearchMembershipCriteria', 'IPAddressMembershipCriteria']),
        search_membership_criteria: SearchMembershipCriteriaSchema,
      }),
    ),
    v.description('EntityType currently restricted to VirtualMachine'),
  ),
  v.metadata({ ref: 'GroupMembershipCriteria' }),
)

export type GroupMembershipCriteria = v.InferOutput<typeof GroupMembershipCriteriaSchema>

export const HPOneViewManagerDataSourceSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSource = v.InferOutput<typeof HPOneViewManagerDataSourceSchema>

export const HPOneViewManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceRequest = v.InferOutput<
  typeof HPOneViewManagerDataSourceRequestSchema
>

export const HPVCManagerDataSourceSchema = SwitchDataSourceSchema

export type HPVCManagerDataSource = v.InferOutput<typeof HPVCManagerDataSourceSchema>

export const HPVCManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceRequest = v.InferOutput<typeof HPVCManagerDataSourceRequestSchema>

export const HostSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        cluster: ReferenceSchema,
        connection_state: v.string(),
        datastores: v.array(ReferenceSchema),
        maintenance_mode: v.string(),
        nsx_manager: ReferenceSchema,
        service_tag: v.string(),
        vcenter_manager: ReferenceSchema,
        vendor_id: v.string(),
        vm_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        vmknics: v.array(ReferenceSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'Host' }),
)

export type Host = v.InferOutput<typeof HostSchema>

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export type JuniperSwitchDataSource = v.InferOutput<typeof JuniperSwitchDataSourceSchema>

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type JuniperSwitchDataSourceRequest = v.InferOutput<
  typeof JuniperSwitchDataSourceRequestSchema
>

export const MetaEntityTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'MetaEntityType' }),
)

export type MetaEntityType = v.InferOutput<typeof MetaEntityTypeSchema>

export const MicroSecGroupSchema = v.pipe(
  v.partial(v.object({ entity: ReferenceSchema })),
  v.metadata({ ref: 'MicroSecGroup' }),
)

export type MicroSecGroup = v.InferOutput<typeof MicroSecGroupSchema>

export const NSXControllerDataCollectionSchema = v.pipe(
  v.object({
    controller_password: v.optional(v.string()),
    enabled: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'NSXControllerDataCollection' }),
)

export type NSXControllerDataCollection = v.InferOutput<typeof NSXControllerDataCollectionSchema>

export const NSXDistributedFirewallSchema = v.pipe(
  v.intersect([BaseFirewallSchema, v.partial(v.object({ vendor_id: v.string() }))]),
  v.metadata({ ref: 'NSXDistributedFirewall' }),
)

export type NSXDistributedFirewall = v.InferOutput<typeof NSXDistributedFirewallSchema>

export const ScopeEnumSchema = v.pipe(
  v.picklist(['UNIVERSAL', 'GLOBAL']),
  v.metadata({ ref: 'ScopeEnum' }),
)

export type ScopeEnum = v.InferOutput<typeof ScopeEnumSchema>

export const NSXFirewallRuleSchema = v.pipe(
  v.intersect([
    BaseFirewallRuleSchema,
    v.partial(
      v.object({
        direction: FirewallDirectionSchema,
        logging_enabled: v.boolean(),
        nsx_managers: v.array(ReferenceSchema),
        scope: ScopeEnumSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'NSXFirewallRule' }),
)

export type NSXFirewallRule = v.InferOutput<typeof NSXFirewallRuleSchema>

export const NSXIPSetSchema = v.pipe(
  v.intersect([
    BaseIPSetSchema,
    v.partial(v.object({ nsx_managers: v.array(ReferenceSchema), scope: ScopeEnumSchema })),
  ]),
  v.metadata({ ref: 'NSXIPSet' }),
)

export type NSXIPSet = v.InferOutput<typeof NSXIPSetSchema>

export const NSXRedirectRuleSchema = v.pipe(
  v.intersect([
    BaseFirewallRuleSchema,
    v.partial(
      v.object({
        direction: FirewallDirectionSchema,
        logging_enabled: v.boolean(),
        service_profile: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'NSXRedirectRule' }),
)

export type NSXRedirectRule = v.InferOutput<typeof NSXRedirectRuleSchema>

export const NSXSecurityGroupSchema = v.pipe(
  v.intersect([
    BaseSecurityGroupSchema,
    v.partial(
      v.object({
        ip_sets: v.array(ReferenceSchema),
        nsx_managers: v.array(ReferenceSchema),
        scope: ScopeEnumSchema,
        security_tags: v.array(ReferenceSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'NSXSecurityGroup' }),
)

export type NSXSecurityGroup = v.InferOutput<typeof NSXSecurityGroupSchema>

export const NSXServiceSchema = v.pipe(
  v.intersect([
    BaseServiceSchema,
    v.partial(
      v.object({
        nsx_managers: v.array(ReferenceSchema),
        scope: ScopeEnumSchema,
        vendor_id: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'NSXService' }),
)

export type NSXService = v.InferOutput<typeof NSXServiceSchema>

export const NSXServiceGroupSchema = v.pipe(
  v.intersect([
    BaseServiceGroupSchema,
    v.partial(
      v.object({
        nsx_managers: v.array(ReferenceSchema),
        scope: ScopeEnumSchema,
        vendor_id: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'NSXServiceGroup' }),
)

export type NSXServiceGroup = v.InferOutput<typeof NSXServiceGroupSchema>

export const NSXVManagerSchema = v.pipe(
  v.intersect([
    BaseNSXManagerSchema,
    v.partial(
      v.object({
        fqdn: v.string(),
        ip_address: IpV4AddressSchema,
        primary_nsx_manager: ReferenceSchema,
        role: v.string(),
        version: v.string(),
        vm: ReferenceSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'NSXVManager' }),
)

export type NSXVManager = v.InferOutput<typeof NSXVManagerSchema>

export const NSXVManagerDataSourceSchema = v.pipe(
  v.intersect([
    BaseDataSourceSchema,
    v.object({
      central_cli_enabled: v.optional(v.boolean(), false),
      credentials: v.optional(PasswordCredentialsSchema),
      ipfix_enabled: v.optional(v.boolean(), false),
      vcenter_id: v.optional(
        v.pipe(v.string(), v.description('Associated vcenter data source entity Id')),
      ),
    }),
  ]),
  v.metadata({ ref: 'NSXVManagerDataSource' }),
)

export type NSXVManagerDataSource = v.InferOutput<typeof NSXVManagerDataSourceSchema>

export const NSXVManagerDataSourceRequestSchema = v.pipe(
  v.intersect([
    BaseDataSourceRequestSchema,
    v.object({
      central_cli_enabled: v.optional(v.boolean(), false),
      credentials: PasswordCredentialsSchema,
      ipfix_enabled: v.optional(v.boolean(), false),
      vcenter_id: v.pipe(v.string(), v.description('Associated vcenter data source entity Id')),
    }),
  ]),
  v.metadata({ ref: 'NSXVManagerDataSourceRequest' }),
)

export type NSXVManagerDataSourceRequest = v.InferOutput<typeof NSXVManagerDataSourceRequestSchema>

export const NameRequestParamSchema = v.pipe(
  v.partial(
    v.object({
      entity_id: v.string(),
      time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'NameRequestParam' }),
)

export type NameRequestParam = v.InferOutput<typeof NameRequestParamSchema>

export const NamesRequestSchema = v.pipe(
  v.partial(v.object({ entities: v.array(NameRequestParamSchema) })),
  v.metadata({ ref: 'NamesRequest' }),
)

export type NamesRequest = v.InferOutput<typeof NamesRequestSchema>

export const NamesResponseSchema = v.pipe(
  v.partial(v.object({ entities: v.array(EntityNameSchema) })),
  v.metadata({ ref: 'NamesResponse' }),
)

export type NamesResponse = v.InferOutput<typeof NamesResponseSchema>

export const NodeTypeSchema = v.pipe(v.literal('Node'), v.metadata({ ref: 'NodeType' }))

export type NodeType = v.InferOutput<typeof NodeTypeSchema>

export const NodeSchema = v.pipe(
  v.partial(
    v.object({
      entity_type: NodeTypeSchema,
      id: v.string(),
      ip_address: v.string(),
      name: v.string(),
      node_id: v.string(),
      node_type: v.picklist(['PROXY_VM', 'PLATFORM_VM']),
    }),
  ),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeIdSchema = v.pipe(
  v.partial(
    v.object({
      entity_type: NodeTypeSchema,
      id: v.pipe(
        v.string(),
        v.description('Entity Identifier'),
        v.metadata({ examples: ['1000:104:12213212'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NodeId' }),
)

export type NodeId = v.InferOutput<typeof NodeIdSchema>

export const NodeListResultSchema = v.pipe(
  v.partial(
    v.object({
      results: v.array(NodeIdSchema),
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'NodeListResult' }),
)

export type NodeListResult = v.InferOutput<typeof NodeListResultSchema>

export const PagedListResponseSchema = v.pipe(
  v.partial(
    v.object({
      cursor: v.string(),
      end_time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      results: v.array(EntityIdSchema),
      start_time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'PagedListResponse' }),
)

export type PagedListResponse = v.InferOutput<typeof PagedListResponseSchema>

export const PagedListResponseWithTimeSchema = v.pipe(
  v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.metadata({ examples: ['ML12eu02=='] })),
      end_time: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1504739809] }),
      ),
      results: v.array(EntityIdWithTimeSchema),
      start_time: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1504739809] }),
      ),
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
    }),
  ),
  v.metadata({ ref: 'PagedListResponseWithTime' }),
)

export type PagedListResponseWithTime = v.InferOutput<typeof PagedListResponseWithTimeSchema>

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export type PanFirewallDataSource = v.InferOutput<typeof PanFirewallDataSourceSchema>

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type PanFirewallDataSourceRequest = v.InferOutput<typeof PanFirewallDataSourceRequestSchema>

export const ProblemEventSchema = v.pipe(
  v.intersect([
    BaseEventSchema,
    v.partial(
      v.object({
        event_close_time_epoch_ms: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        severity: v.picklist(['CRITICAL', 'MODERATE', 'WARNING', 'INFO']),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProblemEvent' }),
)

export type ProblemEvent = v.InferOutput<typeof ProblemEventSchema>

export const SimplePortRangeSchema = v.pipe(
  v.partial(
    v.object({
      end: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'SimplePortRange' }),
)

export type SimplePortRange = v.InferOutput<typeof SimplePortRangeSchema>

export const RecommendedRuleSchema = v.pipe(
  v.partial(
    v.object({
      action: v.picklist(['ALLOW', 'DROP']),
      destinations: v.array(ReferenceSchema),
      port_ranges: v.array(SimplePortRangeSchema),
      protocols: v.array(v.string()),
      sources: v.array(ReferenceSchema),
    }),
  ),
  v.metadata({ ref: 'RecommendedRule' }),
)

export type RecommendedRule = v.InferOutput<typeof RecommendedRuleSchema>

export const TimeRangeSchema = v.pipe(
  v.partial(
    v.object({
      end_time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      start_time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'TimeRange' }),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const RecommendedRulesSchema = v.pipe(
  v.partial(v.object({ results: v.array(RecommendedRuleSchema), time_range: TimeRangeSchema })),
  v.metadata({ ref: 'RecommendedRules' }),
)

export type RecommendedRules = v.InferOutput<typeof RecommendedRulesSchema>

export const RecommendedRulesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        group_1: MicroSecGroupSchema,
        group_2: MicroSecGroupSchema,
        time_range: TimeRangeSchema,
      }),
    ),
    v.metadata({
      examples: [
        {
          group_1: { entity: { entity_id: '10000:562:1904698621', entity_type: 'Tier' } },
          group_2: { entity: { entity_id: '10000:562:1780351215', entity_type: 'Tier' } },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RecommendedRulesRequest' }),
)

export type RecommendedRulesRequest = v.InferOutput<typeof RecommendedRulesRequestSchema>

export const ResourcePoolSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(v.object({ vcenter_manager: ReferenceSchema, vendor_id: v.string() })),
  ]),
  v.metadata({ ref: 'ResourcePool' }),
)

export type ResourcePool = v.InferOutput<typeof ResourcePoolSchema>

export const SNMP2cConfigSchema = v.pipe(
  v.partial(v.object({ community_string: v.string() })),
  v.metadata({ ref: 'SNMP2cConfig' }),
)

export type SNMP2cConfig = v.InferOutput<typeof SNMP2cConfigSchema>

export const SNMP3ConfigSchema = v.pipe(
  v.partial(
    v.object({
      authentication_password: v.string(),
      authentication_type: v.picklist(['NO_AUTH', 'MD5', 'SHA']),
      context_name: v.string(),
      privacy_password: v.string(),
      privacy_type: v.picklist(['AES', 'DES', 'AES128', 'AES192', 'AES256', '3DES', 'NO_PRIV']),
      username: v.string(),
    }),
  ),
  v.metadata({ ref: 'SNMP3Config' }),
)

export type SNMP3Config = v.InferOutput<typeof SNMP3ConfigSchema>

export const SNMPConfigSchema = v.pipe(
  v.object({
    config_snmp_2c: v.optional(SNMP2cConfigSchema),
    config_snmp_3: v.optional(SNMP3ConfigSchema),
    snmp_enabled: v.optional(v.boolean(), false),
    snmp_version: v.optional(v.picklist(['v2c', 'v3'])),
  }),
  v.metadata({ ref: 'SNMPConfig' }),
)

export type SNMPConfig = v.InferOutput<typeof SNMPConfigSchema>

export const SortByClauseSchema = v.pipe(
  v.partial(v.object({ field: v.string(), order: v.picklist(['ASC', 'DESC']) })),
  v.metadata({ ref: 'SortByClause' }),
)

export type SortByClause = v.InferOutput<typeof SortByClauseSchema>

export const SearchRequestSchema = v.pipe(
  v.partial(
    v.object({
      cursor: v.string(),
      entity_type: AllEntityTypeSchema,
      filter: v.pipe(v.string(), v.description('query filter')),
      size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sort_by: SortByClauseSchema,
      time_range: TimeRangeSchema,
    }),
  ),
  v.metadata({ ref: 'SearchRequest' }),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const SecurityTagSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        description: v.string(),
        direct_security_groups: v.array(ReferenceSchema),
        nsx_manager: ReferenceSchema,
        security_groups: v.array(ReferenceSchema),
        vendor_id: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'SecurityTag' }),
)

export type SecurityTag = v.InferOutput<typeof SecurityTagSchema>

export const SimpleListResponseSchema = v.pipe(
  v.partial(
    v.object({ results: v.array(EntityIdSchema), total_count: v.pipe(v.number(), v.integer()) }),
  ),
  v.metadata({ ref: 'SimpleListResponse' }),
)

export type SimpleListResponse = v.InferOutput<typeof SimpleListResponseSchema>

export const TierSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        application: ReferenceSchema,
        group_membership_criteria: v.array(GroupMembershipCriteriaSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'Tier' }),
)

export type Tier = v.InferOutput<typeof TierSchema>

export const TierListResponseSchema = v.pipe(
  v.partial(v.object({ results: v.array(TierSchema) })),
  v.metadata({ ref: 'TierListResponse' }),
)

export type TierListResponse = v.InferOutput<typeof TierListResponseSchema>

export const TierRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        group_membership_criteria: v.array(GroupMembershipCriteriaSchema),
        name: v.string(),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'TierRequest' }),
)

export type TierRequest = v.InferOutput<typeof TierRequestSchema>

export const TokenSchema = v.pipe(
  v.partial(
    v.object({
      expiry: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('expiry epoch time in secs.'),
      ),
      token: v.string(),
    }),
  ),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export type UCSManagerDataSource = v.InferOutput<typeof UCSManagerDataSourceSchema>

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceRequest = v.InferOutput<typeof UCSManagerDataSourceRequestSchema>

export const UserCredentialSchema = v.pipe(
  v.partial(
    v.object({
      domain: DomainSchema,
      password: v.pipe(v.string(), v.metadata({ examples: ['password'] })),
      username: v.pipe(v.string(), v.metadata({ examples: ['admin@vrni.com'] })),
    }),
  ),
  v.metadata({ ref: 'UserCredential' }),
)

export type UserCredential = v.InferOutput<typeof UserCredentialSchema>

export const VCDatacenterSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(v.object({ vcenter_manager: ReferenceSchema, vendor_id: v.string() })),
  ]),
  v.metadata({ ref: 'VCDatacenter' }),
)

export type VCDatacenter = v.InferOutput<typeof VCDatacenterSchema>

export const VCenterDataSourceSchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseDataSourceSchema,
      v.partial(v.object({ credentials: PasswordCredentialsSchema })),
    ]),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'VCenterDataSource' }),
)

export type VCenterDataSource = v.InferOutput<typeof VCenterDataSourceSchema>

export const VCenterDataSourceRequestSchema = v.pipe(
  v.intersect([
    BaseDataSourceRequestSchema,
    v.partial(v.object({ credentials: PasswordCredentialsSchema })),
  ]),
  v.metadata({ ref: 'VCenterDataSourceRequest' }),
)

export type VCenterDataSourceRequest = v.InferOutput<typeof VCenterDataSourceRequestSchema>

export const VCenterManagerSchema = v.pipe(
  v.intersect([
    BaseManagerSchema,
    v.partial(
      v.object({
        fqdn: v.string(),
        ip_address: IpV4AddressSchema,
        nsx_manager: ReferenceSchema,
        vm: ReferenceSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'VCenterManager' }),
)

export type VCenterManager = v.InferOutput<typeof VCenterManagerSchema>

export const VPCSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        cidr_block: IpV4AddressSchema,
        default_vpc: v.boolean(),
        last_synched_time: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        region: v.string(),
        state: v.string(),
        vendor_id: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'VPC' }),
)

export type VPC = v.InferOutput<typeof VPCSchema>

export const VersionResponseSchema = v.pipe(
  v.partial(v.object({ api_version: v.string() })),
  v.metadata({ ref: 'VersionResponse' }),
)

export type VersionResponse = v.InferOutput<typeof VersionResponseSchema>

export const VirtualMachineSchema = v.pipe(
  v.intersect([
    BaseVirtualMachineSchema,
    v.partial(
      v.object({
        applied_to_destination_rules: v.array(RuleSetSchema),
        applied_to_source_rules: v.array(RuleSetSchema),
        cluster: ReferenceSchema,
        datacenter: ReferenceSchema,
        datastores: v.array(ReferenceSchema),
        destination_inversion_rules: v.array(RuleSetSchema),
        folders: v.array(ReferenceSchema),
        host: ReferenceSchema,
        layer2_networks: v.array(ReferenceSchema),
        nsx_manager: ReferenceSchema,
        resource_pool: ReferenceSchema,
        security_tags: v.array(ReferenceSchema),
        source_inversion_rules: v.array(RuleSetSchema),
        vcenter_manager: ReferenceSchema,
        vendor_id: v.string(),
        vlans: v.array(VlanSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'VirtualMachine' }),
)

export type VirtualMachine = v.InferOutput<typeof VirtualMachineSchema>

export const VlanL2NetworkSchema = v.pipe(
  v.intersect([
    BaseL2NetworkSchema,
    v.partial(
      v.object({
        distributed_virtual_portgroups: v.array(ReferenceSchema),
        distributed_virtual_switches: v.array(ReferenceSchema),
        vlan_id: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'VlanL2Network' }),
)

export type VlanL2Network = v.InferOutput<typeof VlanL2NetworkSchema>

export const VmknicSchema = v.pipe(
  v.intersect([
    BaseEntitySchema,
    v.partial(
      v.object({
        host: ReferenceSchema,
        ip_addresses: v.array(IpV4AddressSchema),
        layer2_network: ReferenceSchema,
        vlan: VlanSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'Vmknic' }),
)

export type Vmknic = v.InferOutput<typeof VmknicSchema>

export const VnicSchema = BaseVnicSchema

export type Vnic = v.InferOutput<typeof VnicSchema>

export const VxlanLayer2NetworkSchema = v.pipe(
  v.intersect([
    BaseL2NetworkSchema,
    v.partial(
      v.object({
        nsx_managers: v.array(ReferenceSchema),
        scope: ScopeEnumSchema,
        segment_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        vteps: v.array(ReferenceSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'VxlanLayer2Network' }),
)

export type VxlanLayer2Network = v.InferOutput<typeof VxlanLayer2NetworkSchema>

export const CursorParamsSchema = resolver(v.string())
export const EndTimeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const IdentifierParamsSchema = resolver(v.string())
export const SizeParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      '10',
    ),
    v.metadata({ default: 10 }),
  ),
)
export const StartTimeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const TimeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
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
