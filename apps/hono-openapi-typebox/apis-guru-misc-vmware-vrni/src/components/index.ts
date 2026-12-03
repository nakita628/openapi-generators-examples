import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AllEntityTypeSchema = Type.Union(
  [
    Type.Literal('Group'),
    Type.Literal('BaseSecurityGroup'),
    Type.Literal('BaseEvent'),
    Type.Literal('BaseVirtualMachine'),
    Type.Literal('BaseFirewallRule'),
    Type.Literal('BaseIPSet'),
    Type.Literal('BaseL2Network'),
    Type.Literal('BaseFirewall'),
    Type.Literal('BaseService'),
    Type.Literal('BaseServiceGroup'),
    Type.Literal('BaseVnic'),
    Type.Literal('VirtualMachine'),
    Type.Literal('EC2Instance'),
    Type.Literal('Host'),
    Type.Literal('Vnic'),
    Type.Literal('Vmknic'),
    Type.Literal('VxlanLayer2Network'),
    Type.Literal('VlanL2Network'),
    Type.Literal('Cluster'),
    Type.Literal('SecurityTag'),
    Type.Literal('ResourcePool'),
    Type.Literal('NSXIPSet'),
    Type.Literal('EC2IPSet'),
    Type.Literal('NSXSecurityGroup'),
    Type.Literal('EC2SecurityGroup'),
    Type.Literal('Flow'),
    Type.Literal('ProblemEvent'),
    Type.Literal('Application'),
    Type.Literal('Tier'),
    Type.Literal('NSXFirewallRule'),
    Type.Literal('EC2SGFirewallRule'),
    Type.Literal('NSXRedirectRule'),
    Type.Literal('VCenterManager'),
    Type.Literal('NSXVManager'),
    Type.Literal('BaseManager'),
    Type.Literal('BaseNSXManager'),
    Type.Literal('NSXService'),
    Type.Literal('EC2Service'),
    Type.Literal('VPC'),
    Type.Literal('NSXDistributedFirewall'),
    Type.Literal('EC2Firewall'),
    Type.Literal('NSXServiceGroup'),
    Type.Literal('DistributedVirtualSwitch'),
    Type.Literal('DistributedVirtualPortgroup'),
    Type.Literal('VCDatacenter'),
    Type.Literal('Datastore'),
    Type.Literal('Folder'),
  ],
  { ref: 'AllEntityType' },
)

export type AllEntityType = Static<typeof AllEntityTypeSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.String()),
    target: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ErrorDetail' },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ApiErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    details: Type.Optional(Type.Array(ErrorDetailSchema)),
    message: Type.Optional(Type.String()),
  },
  { ref: 'ApiError' },
)

export type ApiError = Static<typeof ApiErrorSchema>

export const EntityTypeSchema = Type.Union(
  [
    Type.Literal('VirtualMachine'),
    Type.Literal('EC2Instance'),
    Type.Literal('Host'),
    Type.Literal('Vnic'),
    Type.Literal('Vmknic'),
    Type.Literal('VxlanLayer2Network'),
    Type.Literal('VlanL2Network'),
    Type.Literal('Cluster'),
    Type.Literal('SecurityTag'),
    Type.Literal('ResourcePool'),
    Type.Literal('NSXIPSet'),
    Type.Literal('EC2IPSet'),
    Type.Literal('NSXSecurityGroup'),
    Type.Literal('EC2SecurityGroup'),
    Type.Literal('Flow'),
    Type.Literal('ProblemEvent'),
    Type.Literal('Application'),
    Type.Literal('Tier'),
    Type.Literal('NSXFirewallRule'),
    Type.Literal('EC2SGFirewallRule'),
    Type.Literal('NSXRedirectRule'),
    Type.Literal('VCenterManager'),
    Type.Literal('NSXVManager'),
    Type.Literal('NSXService'),
    Type.Literal('EC2Service'),
    Type.Literal('VPC'),
    Type.Literal('NSXDistributedFirewall'),
    Type.Literal('EC2Firewall'),
    Type.Literal('NSXServiceGroup'),
    Type.Literal('DistributedVirtualSwitch'),
    Type.Literal('DistributedVirtualPortgroup'),
    Type.Literal('VCDatacenter'),
    Type.Literal('Datastore'),
    Type.Literal('Folder'),
  ],
  { ref: 'EntityType' },
)

export type EntityType = Static<typeof EntityTypeSchema>

export const BaseEntitySchema = Type.Object(
  {
    entity_id: Type.Optional(Type.String()),
    entity_type: Type.Optional(EntityTypeSchema),
    name: Type.Optional(Type.String()),
  },
  { ref: 'BaseEntity' },
)

export type BaseEntity = Static<typeof BaseEntitySchema>

export const ApplicationSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      create_time: Type.Optional(Type.Integer()),
      created_by: Type.Optional(Type.String()),
      last_modified_by: Type.Optional(Type.String()),
      last_modified_time: Type.Optional(Type.Integer()),
    }),
  ],
  { ref: 'Application' },
)

export type Application = Static<typeof ApplicationSchema>

export const ApplicationRequestSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'ApplicationRequest' },
)

export type ApplicationRequest = Static<typeof ApplicationRequestSchema>

export const DataSourceTypeSchema = Type.Union(
  [
    Type.Literal('CiscoSwitchDataSource'),
    Type.Literal('DellSwitchDataSource'),
    Type.Literal('AristaSwitchDataSource'),
    Type.Literal('BrocadeSwitchDataSource'),
    Type.Literal('JuniperSwitchDataSource'),
    Type.Literal('VCenterDataSource'),
    Type.Literal('NSXVManagerDataSource'),
    Type.Literal('UCSManagerDataSource'),
    Type.Literal('HPVCManagerDataSource'),
    Type.Literal('HPOneViewDataSource'),
    Type.Literal('PanFirewallDataSource'),
    Type.Literal('CheckpointFirewallDataSource'),
  ],
  { ref: 'DataSourceType' },
)

export type DataSourceType = Static<typeof DataSourceTypeSchema>

export const BaseDataSourceSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ default: true })),
    entity_id: Type.Optional(Type.String()),
    entity_type: Type.Optional(DataSourceTypeSchema),
    fqdn: Type.Optional(Type.String({ examples: ['your.domain.com'] })),
    ip: Type.Optional(Type.String({ examples: ['192.168.10.1'] })),
    nickname: Type.Optional(Type.String({ examples: ['vc1'] })),
    notes: Type.Optional(Type.String()),
    proxy_id: Type.Optional(
      Type.String({
        description: 'proxy vm which should register this vcenter',
        examples: ['1000:104:12313412'],
      }),
    ),
  },
  { ref: 'BaseDataSource' },
)

export type BaseDataSource = Static<typeof BaseDataSourceSchema>

export const PasswordCredentialsSchema = Type.Object(
  { password: Type.String(), username: Type.String() },
  { ref: 'PasswordCredentials' },
)

export type PasswordCredentials = Static<typeof PasswordCredentialsSchema>

export const SwitchDataSourceSchema = Type.Intersect(
  [BaseDataSourceSchema, Type.Object({ credentials: Type.Optional(PasswordCredentialsSchema) })],
  { ref: 'SwitchDataSource' },
)

export type SwitchDataSource = Static<typeof SwitchDataSourceSchema>

export const AristaSwitchDataSourceSchema = SwitchDataSourceSchema

export type AristaSwitchDataSource = Static<typeof AristaSwitchDataSourceSchema>

export const BaseDataSourceRequestSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ default: true })),
    fqdn: Type.Optional(Type.String({ examples: ['your.domain.com'] })),
    ip: Type.Optional(Type.String({ examples: ['192.168.10.1'] })),
    nickname: Type.String({ examples: ['vc1'] }),
    notes: Type.Optional(Type.String()),
    proxy_id: Type.String({
      description: 'proxy vm which should register this vcenter',
      examples: ['1000:104:12313412'],
    }),
  },
  { ref: 'BaseDataSourceRequest' },
)

export type BaseDataSourceRequest = Static<typeof BaseDataSourceRequestSchema>

export const SwitchDataSourceRequestSchema = Type.Intersect(
  [
    BaseDataSourceRequestSchema,
    Type.Object({ credentials: Type.Optional(PasswordCredentialsSchema) }),
  ],
  { ref: 'SwitchDataSourceRequest' },
)

export type SwitchDataSourceRequest = Static<typeof SwitchDataSourceRequestSchema>

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type AristaSwitchDataSourceRequest = Static<typeof AristaSwitchDataSourceRequestSchema>

export const ReferenceSchema = Type.Object(
  { entity_id: Type.Optional(Type.String()), entity_type: Type.Optional(EntityTypeSchema) },
  { ref: 'Reference' },
)

export type Reference = Static<typeof ReferenceSchema>

export const BaseEventSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      admin_state: Type.Optional(Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])),
      anchor_entities: Type.Optional(Type.Array(ReferenceSchema)),
      archived: Type.Optional(Type.Boolean()),
      event_tags: Type.Optional(Type.Array(Type.String())),
      event_time_epoch_ms: Type.Optional(Type.Integer()),
      message: Type.Optional(Type.String()),
      related_entities: Type.Optional(Type.Array(ReferenceSchema)),
    }),
  ],
  { ref: 'BaseEvent' },
)

export type BaseEvent = Static<typeof BaseEventSchema>

export const RuleSetSchema = Type.Object(
  {
    firewall: Type.Optional(ReferenceSchema),
    rule_set_type: Type.Optional(
      Type.Union([
        Type.Literal('NSX_STANDARD'),
        Type.Literal('NSX_REDIRECT'),
        Type.Literal('AWS_STANDARD'),
      ]),
    ),
    rules: Type.Optional(Type.Array(ReferenceSchema)),
  },
  { ref: 'RuleSet' },
)

export type RuleSet = Static<typeof RuleSetSchema>

export const BaseFirewallSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      exclusions: Type.Optional(Type.Array(ReferenceSchema)),
      firewall_rules: Type.Optional(Type.Array(RuleSetSchema)),
    }),
  ],
  { ref: 'BaseFirewall' },
)

export type BaseFirewall = Static<typeof BaseFirewallSchema>

export const FirewallActionSchema = Type.Union(
  [
    Type.Literal('ALLOW'),
    Type.Literal('ACCEPT'),
    Type.Literal('DENY'),
    Type.Literal('DROP'),
    Type.Literal('REJECT'),
    Type.Literal('REDIRECT'),
    Type.Literal('DO_NOT_REDIRECT'),
  ],
  { ref: 'FirewallAction' },
)

export type FirewallAction = Static<typeof FirewallActionSchema>

export const PortRangeSchema = Type.Object(
  {
    display: Type.Optional(Type.String()),
    end: Type.Optional(Type.Integer()),
    iana_name: Type.Optional(Type.String()),
    iana_port_display: Type.Optional(Type.String()),
    start: Type.Optional(Type.Integer()),
  },
  { ref: 'PortRange' },
)

export type PortRange = Static<typeof PortRangeSchema>

export const BaseFirewallRuleSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      action: Type.Optional(FirewallActionSchema),
      destination_any: Type.Optional(Type.Boolean()),
      destination_inversion: Type.Optional(Type.Boolean()),
      destinations: Type.Optional(Type.Array(ReferenceSchema)),
      disabled: Type.Optional(Type.Boolean()),
      port_ranges: Type.Optional(Type.Array(PortRangeSchema)),
      rule_id: Type.Optional(Type.String()),
      section_id: Type.Optional(Type.String()),
      section_name: Type.Optional(Type.String()),
      sequence_number: Type.Optional(Type.Integer()),
      service_any: Type.Optional(Type.Boolean()),
      services: Type.Optional(Type.Array(ReferenceSchema)),
      source_any: Type.Optional(Type.Boolean()),
      source_inversion: Type.Optional(Type.Boolean()),
      sources: Type.Optional(Type.Array(ReferenceSchema)),
    }),
  ],
  { ref: 'BaseFirewallRule' },
)

export type BaseFirewallRule = Static<typeof BaseFirewallRuleSchema>

export const IpV4AddressSchema = Type.Object(
  {
    ip_address: Type.Optional(Type.String()),
    netmask: Type.Optional(Type.String()),
    network_address: Type.Optional(Type.String()),
  },
  { ref: 'IpV4Address' },
)

export type IpV4Address = Static<typeof IpV4AddressSchema>

export const IpNumericRangeSchema = Type.Object(
  { end: Type.Optional(Type.Integer()), start: Type.Optional(Type.Integer()) },
  { ref: 'IpNumericRange' },
)

export type IpNumericRange = Static<typeof IpNumericRangeSchema>

export const IpAddressRangeSchema = Type.Object(
  { end_ip: Type.Optional(Type.String()), start_ip: Type.Optional(Type.String()) },
  { ref: 'IpAddressRange' },
)

export type IpAddressRange = Static<typeof IpAddressRangeSchema>

export const BaseIPSetSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      direct_destination_rules: Type.Optional(Type.Array(RuleSetSchema)),
      direct_source_rules: Type.Optional(Type.Array(RuleSetSchema)),
      indirect_destination_rules: Type.Optional(Type.Array(RuleSetSchema)),
      indirect_source_rules: Type.Optional(Type.Array(RuleSetSchema)),
      ip_addresses: Type.Optional(Type.Array(IpV4AddressSchema)),
      ip_numeric_ranges: Type.Optional(Type.Array(IpNumericRangeSchema)),
      ip_ranges: Type.Optional(Type.Array(IpAddressRangeSchema)),
      parent_security_groups: Type.Optional(Type.Array(ReferenceSchema)),
      translated_vm_count: Type.Optional(Type.Integer()),
      vendor: Type.Optional(Type.String()),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'BaseIPSet' },
)

export type BaseIPSet = Static<typeof BaseIPSetSchema>

export const BaseL2NetworkSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      gateways: Type.Optional(Type.Array(Type.String())),
      network_addresses: Type.Optional(Type.Array(Type.String())),
    }),
  ],
  { ref: 'BaseL2Network' },
)

export type BaseL2Network = Static<typeof BaseL2NetworkSchema>

export const BaseManagerSchema = BaseEntitySchema

export type BaseManager = Static<typeof BaseManagerSchema>

export const BaseNSXManagerSchema = BaseManagerSchema

export type BaseNSXManager = Static<typeof BaseNSXManagerSchema>

export const GroupSchema = Type.Intersect(
  [BaseEntitySchema, Type.Object({ members: Type.Optional(Type.Array(ReferenceSchema)) })],
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const BaseSecurityGroupSchema = Type.Intersect(
  [
    GroupSchema,
    Type.Object({
      direct_destination_rules: Type.Optional(Type.Array(RuleSetSchema)),
      direct_members: Type.Optional(Type.Array(ReferenceSchema)),
      direct_source_rules: Type.Optional(Type.Array(RuleSetSchema)),
      excluded_members: Type.Optional(Type.Array(ReferenceSchema)),
      indirect_destination_rules: Type.Optional(Type.Array(RuleSetSchema)),
      indirect_source_rules: Type.Optional(Type.Array(RuleSetSchema)),
      members: Type.Optional(Type.Array(ReferenceSchema)),
      parents: Type.Optional(Type.Array(ReferenceSchema)),
      translated_vm_count: Type.Optional(Type.Integer()),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'BaseSecurityGroup' },
)

export type BaseSecurityGroup = Static<typeof BaseSecurityGroupSchema>

export const BaseServiceSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      port_ranges: Type.Optional(Type.Array(PortRangeSchema)),
      protocol: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'BaseService' },
)

export type BaseService = Static<typeof BaseServiceSchema>

export const BaseServiceGroupSchema = GroupSchema

export type BaseServiceGroup = Static<typeof BaseServiceGroupSchema>

export const BaseVirtualMachineSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      default_gateway: Type.Optional(Type.String()),
      destination_firewall_rules: Type.Optional(Type.Array(RuleSetSchema)),
      ip_addresses: Type.Optional(Type.Array(IpV4AddressSchema)),
      ip_sets: Type.Optional(Type.Array(ReferenceSchema)),
      security_groups: Type.Optional(Type.Array(ReferenceSchema)),
      source_firewall_rules: Type.Optional(Type.Array(RuleSetSchema)),
      vnics: Type.Optional(Type.Array(ReferenceSchema)),
    }),
  ],
  { ref: 'BaseVirtualMachine' },
)

export type BaseVirtualMachine = Static<typeof BaseVirtualMachineSchema>

export const VlanSchema = Type.Object(
  { begin: Type.Optional(Type.Integer()), end: Type.Optional(Type.Integer()) },
  { ref: 'Vlan' },
)

export type Vlan = Static<typeof VlanSchema>

export const BaseVnicSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      ip_addresses: Type.Optional(Type.Array(IpV4AddressSchema)),
      layer2_network: Type.Optional(ReferenceSchema),
      vlan: Type.Optional(VlanSchema),
      vm: Type.Optional(ReferenceSchema),
    }),
  ],
  { ref: 'BaseVnic' },
)

export type BaseVnic = Static<typeof BaseVnicSchema>

export const BrocadeSwitchDataSourceSchema = SwitchDataSourceSchema

export type BrocadeSwitchDataSource = Static<typeof BrocadeSwitchDataSourceSchema>

export const BrocadeSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type BrocadeSwitchDataSourceRequest = Static<typeof BrocadeSwitchDataSourceRequestSchema>

export const CheckpointFirewallDataSourceSchema = SwitchDataSourceSchema

export type CheckpointFirewallDataSource = Static<typeof CheckpointFirewallDataSourceSchema>

export const CheckpointFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type CheckpointFirewallDataSourceRequest = Static<
  typeof CheckpointFirewallDataSourceRequestSchema
>

export const CiscoSwitchTypeSchema = Type.Union(
  [
    Type.Literal('CATALYST_3000'),
    Type.Literal('CATALYST_4500'),
    Type.Literal('CATALYST_6500'),
    Type.Literal('NEXUS_5K'),
    Type.Literal('NEXUS_7K'),
    Type.Literal('NEXUS_9K'),
  ],
  { ref: 'CiscoSwitchType' },
)

export type CiscoSwitchType = Static<typeof CiscoSwitchTypeSchema>

export const CiscoSwitchDataSourceSchema = Type.Intersect(
  [SwitchDataSourceSchema, Type.Object({ switch_type: Type.Optional(CiscoSwitchTypeSchema) })],
  { ref: 'CiscoSwitchDataSource' },
)

export type CiscoSwitchDataSource = Static<typeof CiscoSwitchDataSourceSchema>

export const CiscoSwitchDataSourceRequestSchema = Type.Intersect(
  [
    SwitchDataSourceRequestSchema,
    Type.Object({ switch_type: Type.Optional(CiscoSwitchTypeSchema) }),
  ],
  { ref: 'CiscoSwitchDataSourceRequest' },
)

export type CiscoSwitchDataSourceRequest = Static<typeof CiscoSwitchDataSourceRequestSchema>

export const ClusterSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      nsx_manager: Type.Optional(ReferenceSchema),
      num_cpu_cores: Type.Optional(Type.Integer()),
      num_datastores: Type.Optional(Type.Integer()),
      num_hosts: Type.Optional(Type.Integer()),
      total_cpus: Type.Optional(Type.Integer()),
      total_memory: Type.Optional(Type.Integer()),
      vcenter_manager: Type.Optional(ReferenceSchema),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'Cluster' },
)

export type Cluster = Static<typeof ClusterSchema>

export const DataSourceEntityIdSchema = Type.Object(
  {
    entity_id: Type.Optional(
      Type.String({ description: 'Entity Identifier', examples: ['1000:104:12213212'] }),
    ),
    entity_type: Type.Optional(DataSourceTypeSchema),
  },
  { ref: 'DataSourceEntityId' },
)

export type DataSourceEntityId = Static<typeof DataSourceEntityIdSchema>

export const DataSourceListResponseSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(DataSourceEntityIdSchema)),
    total_count: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'DataSourceListResponse' },
)

export type DataSourceListResponse = Static<typeof DataSourceListResponseSchema>

export const DatasourceHealthSchema = Type.Object(
  {
    health_error_code: Type.Optional(Type.String()),
    health_message: Type.Optional(Type.String()),
    health_status: Type.Optional(
      Type.Union([
        Type.Literal('HEALTHY'),
        Type.Literal('HEALTHY_WITH_WARNINGS'),
        Type.Literal('UNHEALTHY'),
      ]),
    ),
  },
  { ref: 'DatasourceHealth', description: 'Datasource Health state' },
)

export type DatasourceHealth = Static<typeof DatasourceHealthSchema>

export const DatastoreSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      vcenter_manager: Type.Optional(ReferenceSchema),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'Datastore' },
)

export type Datastore = Static<typeof DatastoreSchema>

export const DellSwitchTypeSchema = Type.Union(
  [
    Type.Literal('FORCE_10_MXL_10'),
    Type.Literal('POWERCONNECT_8024'),
    Type.Literal('S4048'),
    Type.Literal('Z9100'),
    Type.Literal('S6000'),
  ],
  { ref: 'DellSwitchType' },
)

export type DellSwitchType = Static<typeof DellSwitchTypeSchema>

export const DellSwitchDataSourceSchema = Type.Intersect(
  [SwitchDataSourceSchema, Type.Object({ switch_type: Type.Optional(DellSwitchTypeSchema) })],
  { ref: 'DellSwitchDataSource' },
)

export type DellSwitchDataSource = Static<typeof DellSwitchDataSourceSchema>

export const DellSwitchDataSourceRequestSchema = Type.Intersect(
  [
    SwitchDataSourceRequestSchema,
    Type.Object({ switch_type: Type.Optional(DellSwitchTypeSchema) }),
  ],
  { ref: 'DellSwitchDataSourceRequest' },
)

export type DellSwitchDataSourceRequest = Static<typeof DellSwitchDataSourceRequestSchema>

export const DistributedVirtualPortgroupSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      distributed_virtual_switch: Type.Optional(ReferenceSchema),
      vcenter_manager: Type.Optional(ReferenceSchema),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'DistributedVirtualPortgroup' },
)

export type DistributedVirtualPortgroup = Static<typeof DistributedVirtualPortgroupSchema>

export const DistributedVirtualSwitchSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      hosts: Type.Optional(Type.Array(ReferenceSchema)),
      vcenter_manager: Type.Optional(ReferenceSchema),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'DistributedVirtualSwitch' },
)

export type DistributedVirtualSwitch = Static<typeof DistributedVirtualSwitchSchema>

export const DomainSchema = Type.Object(
  {
    domain_type: Type.Optional(
      Type.Union([Type.Literal('LDAP'), Type.Literal('LOCAL')], { examples: ['LDAP'] }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'domain value, not required for LOCAL domain',
        examples: ['example.com'],
      }),
    ),
  },
  { ref: 'Domain' },
)

export type Domain = Static<typeof DomainSchema>

export const EC2FirewallSchema = BaseFirewallSchema

export type EC2Firewall = Static<typeof EC2FirewallSchema>

export const EC2FirewallDirectionSchema = Type.Union(
  [Type.Literal('INBOUND'), Type.Literal('OUTBOUND')],
  { ref: 'EC2FirewallDirection' },
)

export type EC2FirewallDirection = Static<typeof EC2FirewallDirectionSchema>

export const EC2IPSetSchema = BaseIPSetSchema

export type EC2IPSet = Static<typeof EC2IPSetSchema>

export const EC2InstanceSchema = Type.Intersect(
  [
    BaseVirtualMachineSchema,
    Type.Object({ region: Type.Optional(Type.String()), vpc: Type.Optional(ReferenceSchema) }),
  ],
  { ref: 'EC2Instance' },
)

export type EC2Instance = Static<typeof EC2InstanceSchema>

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export type EC2NetworkInterface = Static<typeof EC2NetworkInterfaceSchema>

export const EC2SGFirewallRuleSchema = Type.Intersect(
  [
    BaseFirewallRuleSchema,
    Type.Object({
      direction: Type.Optional(EC2FirewallDirectionSchema),
      owner_security_group: Type.Optional(ReferenceSchema),
      vpc: Type.Optional(ReferenceSchema),
    }),
  ],
  { ref: 'EC2SGFirewallRule' },
)

export type EC2SGFirewallRule = Static<typeof EC2SGFirewallRuleSchema>

export const EC2SecurityGroupSchema = Type.Intersect(
  [
    BaseSecurityGroupSchema,
    Type.Object({ region: Type.Optional(Type.String()), vpc: Type.Optional(ReferenceSchema) }),
  ],
  { ref: 'EC2SecurityGroup' },
)

export type EC2SecurityGroup = Static<typeof EC2SecurityGroupSchema>

export const EC2ServiceSchema = BaseServiceSchema

export type EC2Service = Static<typeof EC2ServiceSchema>

export const EntityIdSchema = Type.Object(
  {
    entity_id: Type.Optional(
      Type.String({ description: 'Entity Identifier', examples: ['1000:104:12213212'] }),
    ),
    entity_type: Type.Optional(EntityTypeSchema),
  },
  { ref: 'EntityId' },
)

export type EntityId = Static<typeof EntityIdSchema>

export const EntityIdWithTimeSchema = Type.Object(
  {
    entity_id: Type.Optional(Type.String({ description: 'Entity Identifier' })),
    entity_type: Type.Optional(EntityTypeSchema),
    time: Type.Optional(Type.Integer()),
  },
  { ref: 'EntityIdWithTime' },
)

export type EntityIdWithTime = Static<typeof EntityIdWithTimeSchema>

export const EntityNameSchema = Type.Intersect(
  [EntityIdWithTimeSchema, Type.Object({ name: Type.Optional(Type.String()) })],
  { ref: 'EntityName' },
)

export type EntityName = Static<typeof EntityNameSchema>

export const FirewallDirectionSchema = Type.Union(
  [Type.Literal('IN'), Type.Literal('OUT'), Type.Literal('INOUT')],
  { ref: 'FirewallDirection' },
)

export type FirewallDirection = Static<typeof FirewallDirectionSchema>

export const FlowTagSchema = Type.Union(
  [
    Type.Literal('TAG_TRAFFIC_TYPE_UNKNOWN'),
    Type.Literal('TAG_INTERNET_TRAFFIC'),
    Type.Literal('TAG_EAST_WEST_TRAFFIC'),
    Type.Literal('TAG_VM_VM_TRAFFIC'),
    Type.Literal('TAG_VM_PHY_TRAFFIC'),
    Type.Literal('TAG_PHY_PHY_TRAFFIC'),
    Type.Literal('TAG_SRC_IP_VMKNIC'),
    Type.Literal('TAG_DST_IP_VMKNIC'),
    Type.Literal('TAG_SRC_IP_VM'),
    Type.Literal('TAG_DST_IP_VM'),
    Type.Literal('TAG_SRC_IP_INTERNET'),
    Type.Literal('TAG_DST_IP_INTERNET'),
    Type.Literal('TAG_SRC_IP_PHYSICAL'),
    Type.Literal('TAG_DST_IP_PHYSICAL'),
    Type.Literal('TAG_SAME_HOST'),
    Type.Literal('TAG_DIFF_HOST'),
    Type.Literal('TAG_SHARED_SERVICE'),
    Type.Literal('TAG_NOT_SHARED_SERVICE'),
    Type.Literal('TAG_NETWORK_SWITCHED'),
    Type.Literal('TAG_NETWORK_ROUTED'),
    Type.Literal('TAG_NETWORK_UNKNOWN'),
    Type.Literal('TAG_SRC_IP_VTEP'),
    Type.Literal('TAG_DST_IP_VTEP'),
    Type.Literal('TAG_UNICAST'),
    Type.Literal('TAG_BROADCAST'),
    Type.Literal('TAG_MULTICAST'),
    Type.Literal('TAG_SRC_IP_LINK_LOCAL'),
    Type.Literal('TAG_DST_IP_LINK_LOCAL'),
    Type.Literal('TAG_SRC_IP_CLASS_E'),
    Type.Literal('TAG_DST_IP_CLASS_E'),
    Type.Literal('TAG_SRC_IP_CLASS_A_RESERVED'),
    Type.Literal('TAG_DST_IP_CLASS_A_RESERVED'),
    Type.Literal('TAG_INVALID_IP_PACKETS'),
    Type.Literal('TAG_NOT_ANALYZED'),
    Type.Literal('TAG_GENERIC_INTERNET_SRC_IP'),
    Type.Literal('TAG_SNAT_DNAT_FLOW'),
    Type.Literal('TAG_MULTINICS'),
    Type.Literal('TAG_SRC_VC'),
    Type.Literal('TAG_DST_VC'),
    Type.Literal('TAG_SRC_AWS'),
    Type.Literal('TAG_DST_AWS'),
    Type.Literal('TAG_WITHIN_DC'),
    Type.Literal('TAG_DIFF_DC'),
    Type.Literal('TAG_WITHIN_VPC'),
    Type.Literal('TAG_DIFF_VPC'),
  ],
  { ref: 'FlowTag' },
)

export type FlowTag = Static<typeof FlowTagSchema>

export const ProtocolSchema = Type.Union(
  [Type.Literal('TCP'), Type.Literal('UDP'), Type.Literal('OTHER')],
  { ref: 'Protocol' },
)

export type Protocol = Static<typeof ProtocolSchema>

export const FlowTrafficTypeSchema = Type.Union(
  [Type.Literal('INTERNET_TRAFFIC'), Type.Literal('EAST_WEST_TRAFFIC')],
  { ref: 'FlowTrafficType' },
)

export type FlowTrafficType = Static<typeof FlowTrafficTypeSchema>

export const FlowSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      destination_cluster: Type.Optional(ReferenceSchema),
      destination_datacenter: Type.Optional(ReferenceSchema),
      destination_folders: Type.Optional(Type.Array(ReferenceSchema)),
      destination_host: Type.Optional(ReferenceSchema),
      destination_ip: Type.Optional(IpV4AddressSchema),
      destination_ip_sets: Type.Optional(Type.Array(ReferenceSchema)),
      destination_l2_network: Type.Optional(ReferenceSchema),
      destination_resource_pool: Type.Optional(ReferenceSchema),
      destination_security_groups: Type.Optional(Type.Array(ReferenceSchema)),
      destination_security_tags: Type.Optional(Type.Array(ReferenceSchema)),
      destination_vm: Type.Optional(ReferenceSchema),
      destination_vm_tags: Type.Optional(Type.Array(Type.String())),
      destination_vnic: Type.Optional(ReferenceSchema),
      destination_vpc: Type.Optional(ReferenceSchema),
      firewall_action: Type.Optional(FirewallActionSchema),
      flow_tag: Type.Optional(Type.Array(FlowTagSchema)),
      port: Type.Optional(PortRangeSchema),
      protocol: Type.Optional(ProtocolSchema),
      source_cluster: Type.Optional(ReferenceSchema),
      source_datacenter: Type.Optional(ReferenceSchema),
      source_folders: Type.Optional(Type.Array(ReferenceSchema)),
      source_host: Type.Optional(ReferenceSchema),
      source_ip: Type.Optional(IpV4AddressSchema),
      source_ip_sets: Type.Optional(Type.Array(ReferenceSchema)),
      source_l2_network: Type.Optional(ReferenceSchema),
      source_resource_pool: Type.Optional(ReferenceSchema),
      source_security_groups: Type.Optional(Type.Array(ReferenceSchema)),
      source_security_tags: Type.Optional(Type.Array(ReferenceSchema)),
      source_vm: Type.Optional(ReferenceSchema),
      source_vm_tags: Type.Optional(Type.Array(Type.String())),
      source_vnic: Type.Optional(ReferenceSchema),
      source_vpc: Type.Optional(ReferenceSchema),
      traffic_type: Type.Optional(FlowTrafficTypeSchema),
      within_host: Type.Optional(Type.Boolean()),
    }),
  ],
  { ref: 'Flow' },
)

export type Flow = Static<typeof FlowSchema>

export const FolderSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      vcenter_manager: Type.Optional(ReferenceSchema),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'Folder' },
)

export type Folder = Static<typeof FolderSchema>

export const IpAddressMembershipCriteriaSchema = Type.Object(
  { ip_addresses: Type.Optional(Type.Array(Type.String())) },
  { ref: 'IpAddressMembershipCriteria', description: 'Ip Address membership definition' },
)

export type IpAddressMembershipCriteria = Static<typeof IpAddressMembershipCriteriaSchema>

export const SearchMembershipCriteriaSchema = Type.Object(
  {
    entity_type: Type.Optional(AllEntityTypeSchema),
    filter: Type.Optional(Type.String({ description: 'As defined in search end point' })),
  },
  { ref: 'SearchMembershipCriteria' },
)

export type SearchMembershipCriteria = Static<typeof SearchMembershipCriteriaSchema>

export const GroupMembershipCriteriaSchema = Type.Object(
  {
    ip_address_membership_criteria: Type.Optional(IpAddressMembershipCriteriaSchema),
    membership_type: Type.Optional(
      Type.Union([
        Type.Literal('SearchMembershipCriteria'),
        Type.Literal('IPAddressMembershipCriteria'),
      ]),
    ),
    search_membership_criteria: Type.Optional(SearchMembershipCriteriaSchema),
  },
  {
    ref: 'GroupMembershipCriteria',
    description: 'EntityType currently restricted to VirtualMachine',
  },
)

export type GroupMembershipCriteria = Static<typeof GroupMembershipCriteriaSchema>

export const HPOneViewManagerDataSourceSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSource = Static<typeof HPOneViewManagerDataSourceSchema>

export const HPOneViewManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceRequest = Static<
  typeof HPOneViewManagerDataSourceRequestSchema
>

export const HPVCManagerDataSourceSchema = SwitchDataSourceSchema

export type HPVCManagerDataSource = Static<typeof HPVCManagerDataSourceSchema>

export const HPVCManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceRequest = Static<typeof HPVCManagerDataSourceRequestSchema>

export const HostSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      cluster: Type.Optional(ReferenceSchema),
      connection_state: Type.Optional(Type.String()),
      datastores: Type.Optional(Type.Array(ReferenceSchema)),
      maintenance_mode: Type.Optional(Type.String()),
      nsx_manager: Type.Optional(ReferenceSchema),
      service_tag: Type.Optional(Type.String()),
      vcenter_manager: Type.Optional(ReferenceSchema),
      vendor_id: Type.Optional(Type.String()),
      vm_count: Type.Optional(Type.Integer()),
      vmknics: Type.Optional(Type.Array(ReferenceSchema)),
    }),
  ],
  { ref: 'Host' },
)

export type Host = Static<typeof HostSchema>

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export type JuniperSwitchDataSource = Static<typeof JuniperSwitchDataSourceSchema>

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type JuniperSwitchDataSourceRequest = Static<typeof JuniperSwitchDataSourceRequestSchema>

export const MetaEntityTypeSchema = Type.Union(
  [
    Type.Literal('Group'),
    Type.Literal('BaseSecurityGroup'),
    Type.Literal('BaseEvent'),
    Type.Literal('BaseVirtualMachine'),
    Type.Literal('BaseFirewallRule'),
    Type.Literal('BaseIPSet'),
    Type.Literal('BaseL2Network'),
    Type.Literal('BaseManager'),
    Type.Literal('BaseNSXManager'),
    Type.Literal('BaseFirewall'),
    Type.Literal('BaseService'),
    Type.Literal('BaseServiceGroup'),
    Type.Literal('BaseVnic'),
  ],
  { ref: 'MetaEntityType' },
)

export type MetaEntityType = Static<typeof MetaEntityTypeSchema>

export const MicroSecGroupSchema = Type.Object(
  { entity: Type.Optional(ReferenceSchema) },
  { ref: 'MicroSecGroup' },
)

export type MicroSecGroup = Static<typeof MicroSecGroupSchema>

export const NSXControllerDataCollectionSchema = Type.Object(
  {
    controller_password: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'NSXControllerDataCollection' },
)

export type NSXControllerDataCollection = Static<typeof NSXControllerDataCollectionSchema>

export const NSXDistributedFirewallSchema = Type.Intersect(
  [BaseFirewallSchema, Type.Object({ vendor_id: Type.Optional(Type.String()) })],
  { ref: 'NSXDistributedFirewall' },
)

export type NSXDistributedFirewall = Static<typeof NSXDistributedFirewallSchema>

export const ScopeEnumSchema = Type.Union([Type.Literal('UNIVERSAL'), Type.Literal('GLOBAL')], {
  ref: 'ScopeEnum',
})

export type ScopeEnum = Static<typeof ScopeEnumSchema>

export const NSXFirewallRuleSchema = Type.Intersect(
  [
    BaseFirewallRuleSchema,
    Type.Object({
      direction: Type.Optional(FirewallDirectionSchema),
      logging_enabled: Type.Optional(Type.Boolean()),
      nsx_managers: Type.Optional(Type.Array(ReferenceSchema)),
      scope: Type.Optional(ScopeEnumSchema),
    }),
  ],
  { ref: 'NSXFirewallRule' },
)

export type NSXFirewallRule = Static<typeof NSXFirewallRuleSchema>

export const NSXIPSetSchema = Type.Intersect(
  [
    BaseIPSetSchema,
    Type.Object({
      nsx_managers: Type.Optional(Type.Array(ReferenceSchema)),
      scope: Type.Optional(ScopeEnumSchema),
    }),
  ],
  { ref: 'NSXIPSet' },
)

export type NSXIPSet = Static<typeof NSXIPSetSchema>

export const NSXRedirectRuleSchema = Type.Intersect(
  [
    BaseFirewallRuleSchema,
    Type.Object({
      direction: Type.Optional(FirewallDirectionSchema),
      logging_enabled: Type.Optional(Type.Boolean()),
      service_profile: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'NSXRedirectRule' },
)

export type NSXRedirectRule = Static<typeof NSXRedirectRuleSchema>

export const NSXSecurityGroupSchema = Type.Intersect(
  [
    BaseSecurityGroupSchema,
    Type.Object({
      ip_sets: Type.Optional(Type.Array(ReferenceSchema)),
      nsx_managers: Type.Optional(Type.Array(ReferenceSchema)),
      scope: Type.Optional(ScopeEnumSchema),
      security_tags: Type.Optional(Type.Array(ReferenceSchema)),
    }),
  ],
  { ref: 'NSXSecurityGroup' },
)

export type NSXSecurityGroup = Static<typeof NSXSecurityGroupSchema>

export const NSXServiceSchema = Type.Intersect(
  [
    BaseServiceSchema,
    Type.Object({
      nsx_managers: Type.Optional(Type.Array(ReferenceSchema)),
      scope: Type.Optional(ScopeEnumSchema),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'NSXService' },
)

export type NSXService = Static<typeof NSXServiceSchema>

export const NSXServiceGroupSchema = Type.Intersect(
  [
    BaseServiceGroupSchema,
    Type.Object({
      nsx_managers: Type.Optional(Type.Array(ReferenceSchema)),
      scope: Type.Optional(ScopeEnumSchema),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'NSXServiceGroup' },
)

export type NSXServiceGroup = Static<typeof NSXServiceGroupSchema>

export const NSXVManagerSchema = Type.Intersect(
  [
    BaseNSXManagerSchema,
    Type.Object({
      fqdn: Type.Optional(Type.String()),
      ip_address: Type.Optional(IpV4AddressSchema),
      primary_nsx_manager: Type.Optional(ReferenceSchema),
      role: Type.Optional(Type.String()),
      version: Type.Optional(Type.String()),
      vm: Type.Optional(ReferenceSchema),
    }),
  ],
  { ref: 'NSXVManager' },
)

export type NSXVManager = Static<typeof NSXVManagerSchema>

export const NSXVManagerDataSourceSchema = Type.Intersect(
  [
    BaseDataSourceSchema,
    Type.Object({
      central_cli_enabled: Type.Optional(Type.Boolean({ default: false })),
      credentials: Type.Optional(PasswordCredentialsSchema),
      ipfix_enabled: Type.Optional(Type.Boolean({ default: false })),
      vcenter_id: Type.Optional(
        Type.String({ description: 'Associated vcenter data source entity Id' }),
      ),
    }),
  ],
  { ref: 'NSXVManagerDataSource' },
)

export type NSXVManagerDataSource = Static<typeof NSXVManagerDataSourceSchema>

export const NSXVManagerDataSourceRequestSchema = Type.Intersect(
  [
    BaseDataSourceRequestSchema,
    Type.Object({
      central_cli_enabled: Type.Optional(Type.Boolean({ default: false })),
      credentials: PasswordCredentialsSchema,
      ipfix_enabled: Type.Optional(Type.Boolean({ default: false })),
      vcenter_id: Type.String({ description: 'Associated vcenter data source entity Id' }),
    }),
  ],
  { ref: 'NSXVManagerDataSourceRequest' },
)

export type NSXVManagerDataSourceRequest = Static<typeof NSXVManagerDataSourceRequestSchema>

export const NameRequestParamSchema = Type.Object(
  { entity_id: Type.Optional(Type.String()), time: Type.Optional(Type.Integer()) },
  { ref: 'NameRequestParam' },
)

export type NameRequestParam = Static<typeof NameRequestParamSchema>

export const NamesRequestSchema = Type.Object(
  { entities: Type.Optional(Type.Array(NameRequestParamSchema)) },
  { ref: 'NamesRequest' },
)

export type NamesRequest = Static<typeof NamesRequestSchema>

export const NamesResponseSchema = Type.Object(
  { entities: Type.Optional(Type.Array(EntityNameSchema)) },
  { ref: 'NamesResponse' },
)

export type NamesResponse = Static<typeof NamesResponseSchema>

export const NodeTypeSchema = Type.Literal('Node', { ref: 'NodeType' })

export type NodeType = Static<typeof NodeTypeSchema>

export const NodeSchema = Type.Object(
  {
    entity_type: Type.Optional(NodeTypeSchema),
    id: Type.Optional(Type.String()),
    ip_address: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    node_id: Type.Optional(Type.String()),
    node_type: Type.Optional(Type.Union([Type.Literal('PROXY_VM'), Type.Literal('PLATFORM_VM')])),
  },
  { ref: 'Node' },
)

export type Node = Static<typeof NodeSchema>

export const NodeIdSchema = Type.Object(
  {
    entity_type: Type.Optional(NodeTypeSchema),
    id: Type.Optional(
      Type.String({ description: 'Entity Identifier', examples: ['1000:104:12213212'] }),
    ),
  },
  { ref: 'NodeId' },
)

export type NodeId = Static<typeof NodeIdSchema>

export const NodeListResultSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(NodeIdSchema)),
    total_count: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'NodeListResult' },
)

export type NodeListResult = Static<typeof NodeListResultSchema>

export const PagedListResponseSchema = Type.Object(
  {
    cursor: Type.Optional(Type.String()),
    end_time: Type.Optional(Type.Integer()),
    results: Type.Optional(Type.Array(EntityIdSchema)),
    start_time: Type.Optional(Type.Integer()),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'PagedListResponse' },
)

export type PagedListResponse = Static<typeof PagedListResponseSchema>

export const PagedListResponseWithTimeSchema = Type.Object(
  {
    cursor: Type.Optional(Type.String({ examples: ['ML12eu02=='] })),
    end_time: Type.Optional(Type.Integer({ examples: [1504739809] })),
    results: Type.Optional(Type.Array(EntityIdWithTimeSchema)),
    start_time: Type.Optional(Type.Integer({ examples: [1504739809] })),
    total_count: Type.Optional(Type.Integer({ examples: [100] })),
  },
  { ref: 'PagedListResponseWithTime' },
)

export type PagedListResponseWithTime = Static<typeof PagedListResponseWithTimeSchema>

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export type PanFirewallDataSource = Static<typeof PanFirewallDataSourceSchema>

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type PanFirewallDataSourceRequest = Static<typeof PanFirewallDataSourceRequestSchema>

export const ProblemEventSchema = Type.Intersect(
  [
    BaseEventSchema,
    Type.Object({
      event_close_time_epoch_ms: Type.Optional(Type.Integer()),
      severity: Type.Optional(
        Type.Union([
          Type.Literal('CRITICAL'),
          Type.Literal('MODERATE'),
          Type.Literal('WARNING'),
          Type.Literal('INFO'),
        ]),
      ),
    }),
  ],
  { ref: 'ProblemEvent' },
)

export type ProblemEvent = Static<typeof ProblemEventSchema>

export const SimplePortRangeSchema = Type.Object(
  { end: Type.Optional(Type.Integer()), start: Type.Optional(Type.Integer()) },
  { ref: 'SimplePortRange' },
)

export type SimplePortRange = Static<typeof SimplePortRangeSchema>

export const RecommendedRuleSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.Literal('ALLOW'), Type.Literal('DROP')])),
    destinations: Type.Optional(Type.Array(ReferenceSchema)),
    port_ranges: Type.Optional(Type.Array(SimplePortRangeSchema)),
    protocols: Type.Optional(Type.Array(Type.String())),
    sources: Type.Optional(Type.Array(ReferenceSchema)),
  },
  { ref: 'RecommendedRule' },
)

export type RecommendedRule = Static<typeof RecommendedRuleSchema>

export const TimeRangeSchema = Type.Object(
  { end_time: Type.Optional(Type.Integer()), start_time: Type.Optional(Type.Integer()) },
  { ref: 'TimeRange' },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const RecommendedRulesSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(RecommendedRuleSchema)),
    time_range: Type.Optional(TimeRangeSchema),
  },
  { ref: 'RecommendedRules' },
)

export type RecommendedRules = Static<typeof RecommendedRulesSchema>

export const RecommendedRulesRequestSchema = Type.Object(
  {
    group_1: Type.Optional(MicroSecGroupSchema),
    group_2: Type.Optional(MicroSecGroupSchema),
    time_range: Type.Optional(TimeRangeSchema),
  },
  {
    ref: 'RecommendedRulesRequest',
    examples: [
      {
        group_1: { entity: { entity_id: '10000:562:1904698621', entity_type: 'Tier' } },
        group_2: { entity: { entity_id: '10000:562:1780351215', entity_type: 'Tier' } },
      },
    ],
  },
)

export type RecommendedRulesRequest = Static<typeof RecommendedRulesRequestSchema>

export const ResourcePoolSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      vcenter_manager: Type.Optional(ReferenceSchema),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'ResourcePool' },
)

export type ResourcePool = Static<typeof ResourcePoolSchema>

export const SNMP2cConfigSchema = Type.Object(
  { community_string: Type.Optional(Type.String()) },
  { ref: 'SNMP2cConfig' },
)

export type SNMP2cConfig = Static<typeof SNMP2cConfigSchema>

export const SNMP3ConfigSchema = Type.Object(
  {
    authentication_password: Type.Optional(Type.String()),
    authentication_type: Type.Optional(
      Type.Union([Type.Literal('NO_AUTH'), Type.Literal('MD5'), Type.Literal('SHA')]),
    ),
    context_name: Type.Optional(Type.String()),
    privacy_password: Type.Optional(Type.String()),
    privacy_type: Type.Optional(
      Type.Union([
        Type.Literal('AES'),
        Type.Literal('DES'),
        Type.Literal('AES128'),
        Type.Literal('AES192'),
        Type.Literal('AES256'),
        Type.Literal('3DES'),
        Type.Literal('NO_PRIV'),
      ]),
    ),
    username: Type.Optional(Type.String()),
  },
  { ref: 'SNMP3Config' },
)

export type SNMP3Config = Static<typeof SNMP3ConfigSchema>

export const SNMPConfigSchema = Type.Object(
  {
    config_snmp_2c: Type.Optional(SNMP2cConfigSchema),
    config_snmp_3: Type.Optional(SNMP3ConfigSchema),
    snmp_enabled: Type.Optional(Type.Boolean({ default: false })),
    snmp_version: Type.Optional(Type.Union([Type.Literal('v2c'), Type.Literal('v3')])),
  },
  { ref: 'SNMPConfig' },
)

export type SNMPConfig = Static<typeof SNMPConfigSchema>

export const SortByClauseSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    order: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
  },
  { ref: 'SortByClause' },
)

export type SortByClause = Static<typeof SortByClauseSchema>

export const SearchRequestSchema = Type.Object(
  {
    cursor: Type.Optional(Type.String()),
    entity_type: Type.Optional(AllEntityTypeSchema),
    filter: Type.Optional(Type.String({ description: 'query filter' })),
    size: Type.Optional(Type.Integer()),
    sort_by: Type.Optional(SortByClauseSchema),
    time_range: Type.Optional(TimeRangeSchema),
  },
  { ref: 'SearchRequest' },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const SecurityTagSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      description: Type.Optional(Type.String()),
      direct_security_groups: Type.Optional(Type.Array(ReferenceSchema)),
      nsx_manager: Type.Optional(ReferenceSchema),
      security_groups: Type.Optional(Type.Array(ReferenceSchema)),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'SecurityTag' },
)

export type SecurityTag = Static<typeof SecurityTagSchema>

export const SimpleListResponseSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(EntityIdSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'SimpleListResponse' },
)

export type SimpleListResponse = Static<typeof SimpleListResponseSchema>

export const TierSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      application: Type.Optional(ReferenceSchema),
      group_membership_criteria: Type.Optional(Type.Array(GroupMembershipCriteriaSchema)),
    }),
  ],
  { ref: 'Tier' },
)

export type Tier = Static<typeof TierSchema>

export const TierListResponseSchema = Type.Object(
  { results: Type.Optional(Type.Array(TierSchema)) },
  { ref: 'TierListResponse' },
)

export type TierListResponse = Static<typeof TierListResponseSchema>

export const TierRequestSchema = Type.Object(
  {
    group_membership_criteria: Type.Optional(Type.Array(GroupMembershipCriteriaSchema)),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'TierRequest',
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
  },
)

export type TierRequest = Static<typeof TierRequestSchema>

export const TokenSchema = Type.Object(
  {
    expiry: Type.Optional(Type.Integer({ description: 'expiry epoch time in secs.' })),
    token: Type.Optional(Type.String()),
  },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export type UCSManagerDataSource = Static<typeof UCSManagerDataSourceSchema>

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceRequest = Static<typeof UCSManagerDataSourceRequestSchema>

export const UserCredentialSchema = Type.Object(
  {
    domain: Type.Optional(DomainSchema),
    password: Type.Optional(Type.String({ examples: ['password'] })),
    username: Type.Optional(Type.String({ examples: ['admin@vrni.com'] })),
  },
  { ref: 'UserCredential' },
)

export type UserCredential = Static<typeof UserCredentialSchema>

export const VCDatacenterSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      vcenter_manager: Type.Optional(ReferenceSchema),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'VCDatacenter' },
)

export type VCDatacenter = Static<typeof VCDatacenterSchema>

export const VCenterDataSourceSchema = Type.Intersect(
  [BaseDataSourceSchema, Type.Object({ credentials: Type.Optional(PasswordCredentialsSchema) })],
  {
    ref: 'VCenterDataSource',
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
  },
)

export type VCenterDataSource = Static<typeof VCenterDataSourceSchema>

export const VCenterDataSourceRequestSchema = Type.Intersect(
  [
    BaseDataSourceRequestSchema,
    Type.Object({ credentials: Type.Optional(PasswordCredentialsSchema) }),
  ],
  { ref: 'VCenterDataSourceRequest' },
)

export type VCenterDataSourceRequest = Static<typeof VCenterDataSourceRequestSchema>

export const VCenterManagerSchema = Type.Intersect(
  [
    BaseManagerSchema,
    Type.Object({
      fqdn: Type.Optional(Type.String()),
      ip_address: Type.Optional(IpV4AddressSchema),
      nsx_manager: Type.Optional(ReferenceSchema),
      vm: Type.Optional(ReferenceSchema),
    }),
  ],
  { ref: 'VCenterManager' },
)

export type VCenterManager = Static<typeof VCenterManagerSchema>

export const VPCSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      cidr_block: Type.Optional(IpV4AddressSchema),
      default_vpc: Type.Optional(Type.Boolean()),
      last_synched_time: Type.Optional(Type.Integer()),
      region: Type.Optional(Type.String()),
      state: Type.Optional(Type.String()),
      vendor_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'VPC' },
)

export type VPC = Static<typeof VPCSchema>

export const VersionResponseSchema = Type.Object(
  { api_version: Type.Optional(Type.String()) },
  { ref: 'VersionResponse' },
)

export type VersionResponse = Static<typeof VersionResponseSchema>

export const VirtualMachineSchema = Type.Intersect(
  [
    BaseVirtualMachineSchema,
    Type.Object({
      applied_to_destination_rules: Type.Optional(Type.Array(RuleSetSchema)),
      applied_to_source_rules: Type.Optional(Type.Array(RuleSetSchema)),
      cluster: Type.Optional(ReferenceSchema),
      datacenter: Type.Optional(ReferenceSchema),
      datastores: Type.Optional(Type.Array(ReferenceSchema)),
      destination_inversion_rules: Type.Optional(Type.Array(RuleSetSchema)),
      folders: Type.Optional(Type.Array(ReferenceSchema)),
      host: Type.Optional(ReferenceSchema),
      layer2_networks: Type.Optional(Type.Array(ReferenceSchema)),
      nsx_manager: Type.Optional(ReferenceSchema),
      resource_pool: Type.Optional(ReferenceSchema),
      security_tags: Type.Optional(Type.Array(ReferenceSchema)),
      source_inversion_rules: Type.Optional(Type.Array(RuleSetSchema)),
      vcenter_manager: Type.Optional(ReferenceSchema),
      vendor_id: Type.Optional(Type.String()),
      vlans: Type.Optional(Type.Array(VlanSchema)),
    }),
  ],
  { ref: 'VirtualMachine' },
)

export type VirtualMachine = Static<typeof VirtualMachineSchema>

export const VlanL2NetworkSchema = Type.Intersect(
  [
    BaseL2NetworkSchema,
    Type.Object({
      distributed_virtual_portgroups: Type.Optional(Type.Array(ReferenceSchema)),
      distributed_virtual_switches: Type.Optional(Type.Array(ReferenceSchema)),
      vlan_id: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'VlanL2Network' },
)

export type VlanL2Network = Static<typeof VlanL2NetworkSchema>

export const VmknicSchema = Type.Intersect(
  [
    BaseEntitySchema,
    Type.Object({
      host: Type.Optional(ReferenceSchema),
      ip_addresses: Type.Optional(Type.Array(IpV4AddressSchema)),
      layer2_network: Type.Optional(ReferenceSchema),
      vlan: Type.Optional(VlanSchema),
    }),
  ],
  { ref: 'Vmknic' },
)

export type Vmknic = Static<typeof VmknicSchema>

export const VnicSchema = BaseVnicSchema

export type Vnic = Static<typeof VnicSchema>

export const VxlanLayer2NetworkSchema = Type.Intersect(
  [
    BaseL2NetworkSchema,
    Type.Object({
      nsx_managers: Type.Optional(Type.Array(ReferenceSchema)),
      scope: Type.Optional(ScopeEnumSchema),
      segment_id: Type.Optional(Type.Integer()),
      vteps: Type.Optional(Type.Array(ReferenceSchema)),
    }),
  ],
  { ref: 'VxlanLayer2Network' },
)

export type VxlanLayer2Network = Static<typeof VxlanLayer2NetworkSchema>

export const CursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EndTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const IdentifierParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '10',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const StartTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TimeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)

export const ApiKeyAuthSecurityScheme = {
  description: 'API Key - NetworkInsight {token}',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const SNMPConfigRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SNMPConfigSchema)) } },
}
