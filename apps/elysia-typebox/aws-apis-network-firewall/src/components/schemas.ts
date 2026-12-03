import { t } from 'elysia'

export const ResourceArnSchema = t.String({ pattern: '^arn:aws.*', minLength: 1, maxLength: 256 })

export const ResourceNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateTokenSchema = t.String({
  pattern: '^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$',
  minLength: 1,
  maxLength: 1024,
})

export const AssociateFirewallPolicyResponseSchema = t.Object({
  FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  FirewallPolicyArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
})

export const AssociateFirewallPolicyRequestSchema = t.Object(
  {
    UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    FirewallPolicyArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
  },
  { title: 'AssociateFirewallPolicyRequest' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InvalidTokenExceptionSchema = t.Unknown()

export const InvalidOperationExceptionSchema = t.Unknown()

export const CollectionMemberStringSchema = t.String()

export const IPAddressTypeSchema = t.UnionEnum(['DUALSTACK', 'IPV4', 'IPV6'], {
  default: undefined,
})

export const SubnetMappingSchema = t.Object(
  {
    SubnetId: t.Intersect([CollectionMemberStringSchema, t.Unknown()]),
    IPAddressType: t.Optional(t.Intersect([IPAddressTypeSchema, t.Unknown()])),
  },
  {
    description:
      "The ID for a subnet that you want to associate with the firewall. This is used with <a>CreateFirewall</a> and <a>AssociateSubnets</a>. Network Firewall creates an instance of the associated firewall in each subnet that you specify, to filter traffic in the subnet's Availability Zone.",
  },
)

export const SubnetMappingsSchema = t.Array(SubnetMappingSchema)

export const AssociateSubnetsResponseSchema = t.Object({
  FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  SubnetMappings: t.Optional(t.Intersect([SubnetMappingsSchema, t.Unknown()])),
  UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
})

export const AssociateSubnetsRequestSchema = t.Object(
  {
    UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    SubnetMappings: t.Intersect([SubnetMappingsSchema, t.Unknown()]),
  },
  { title: 'AssociateSubnetsRequest' },
)

export const InsufficientCapacityExceptionSchema = t.Unknown()

export const VpcIdSchema = t.String({ pattern: '^vpc-[0-9a-f]+$', minLength: 1, maxLength: 128 })

export const BooleanSchema = t.Boolean()

export const DescriptionSchema = t.String({ pattern: '^.*$', maxLength: 512 })

export const ResourceIdSchema = t.String({
  pattern: '^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$',
  minLength: 36,
  maxLength: 36,
})

export const TagKeySchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ pattern: '^.*$', minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A key:value pair associated with an Amazon Web Services resource. The key:value pair can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each Amazon Web Services resource. ',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 200 })

export const KeyIdSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 2048 })

export const EncryptionTypeSchema = t.UnionEnum(['CUSTOMER_KMS', 'AWS_OWNED_KMS_KEY'], {
  default: undefined,
})

export const EncryptionConfigurationSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdSchema, t.Unknown()])),
    Type: t.Intersect([EncryptionTypeSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains optional Amazon Web Services Key Management Service (KMS) encryption settings for your Network Firewall resources. Your data is encrypted by default with an Amazon Web Services owned key that Amazon Web Services owns and manages for you. You can use either the Amazon Web Services owned key, or provide your own customer managed key. To learn more about KMS encryption of your Network Firewall resources, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-encryption-at-rest.html">Encryption at rest with Amazon Web Services Key Managment Service</a> in the <i>Network Firewall Developer Guide</i>.',
  },
)

export const FirewallSchema = t.Object(
  {
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallPolicyArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    SubnetMappings: t.Intersect([SubnetMappingsSchema, t.Unknown()]),
    DeleteProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SubnetChangeProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FirewallPolicyChangeProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    FirewallId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The firewall defines the configuration settings for an Network Firewall firewall. These settings include the firewall policy, the subnets in your VPC to use for the firewall endpoints, and any tags that are attached to the firewall Amazon Web Services resource. </p> <p>The status of the firewall, for example whether it's ready to filter network traffic, is provided in the corresponding <a>FirewallStatus</a>. You can retrieve both objects by calling <a>DescribeFirewall</a>.</p>",
  },
)

export const FirewallStatusValueSchema = t.UnionEnum(['PROVISIONING', 'DELETING', 'READY'], {
  default: undefined,
})

export const ConfigurationSyncStateSchema = t.UnionEnum(
  ['PENDING', 'IN_SYNC', 'CAPACITY_CONSTRAINED'],
  { default: undefined },
)

export const AzSubnetSchema = t.String({
  pattern: '^subnet-[0-9a-f]+$',
  minLength: 1,
  maxLength: 128,
})

export const EndpointIdSchema = t.String()

export const AttachmentStatusSchema = t.UnionEnum(['CREATING', 'DELETING', 'SCALING', 'READY'], {
  default: undefined,
})

export const StatusMessageSchema = t.String()

export const AttachmentSchema = t.Object(
  {
    SubnetId: t.Optional(t.Intersect([AzSubnetSchema, t.Unknown()])),
    EndpointId: t.Optional(t.Intersect([EndpointIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AttachmentStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  },
  {
    description:
      "The configuration and status for a single subnet that you've specified for use by the Network Firewall firewall. This is part of the <a>FirewallStatus</a>.",
  },
)

export const PerObjectSyncStatusSchema = t.UnionEnum(
  ['PENDING', 'IN_SYNC', 'CAPACITY_CONSTRAINED'],
  { default: undefined },
)

export const PerObjectStatusSchema = t.Object(
  {
    SyncStatus: t.Optional(t.Intersect([PerObjectSyncStatusSchema, t.Unknown()])),
    UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Provides configuration status for a single policy or rule group that is used for a firewall endpoint. Network Firewall provides each endpoint with the rules that are configured in the firewall policy. Each time you add a subnet or modify the associated firewall policy, Network Firewall synchronizes the rules in the endpoint, so it can properly filter network traffic. This is part of a <a>SyncState</a> for a firewall.',
  },
)

export const SyncStateConfigSchema = t.Record(t.String(), PerObjectStatusSchema)

export const SyncStateSchema = t.Object(
  {
    Attachment: t.Optional(t.Intersect([AttachmentSchema, t.Unknown()])),
    Config: t.Optional(t.Intersect([SyncStateConfigSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The status of the firewall endpoint and firewall policy configuration for a single VPC subnet. </p> <p>For each VPC subnet that you associate with a firewall, Network Firewall does the following: </p> <ul> <li> <p>Instantiates a firewall endpoint in the subnet, ready to take traffic.</p> </li> <li> <p>Configures the endpoint with the current firewall policy settings, to provide the filtering behavior for the endpoint.</p> </li> </ul> <p>When you update a firewall, for example to add a subnet association or change a rule group in the firewall policy, the affected sync states reflect out-of-sync or not ready status until the changes are complete. </p>',
  },
)

export const SyncStatesSchema = t.Record(t.String(), SyncStateSchema)

export const CIDRCountSchema = t.Integer({ minimum: 0, maximum: 1000000 })

export const IPSetMetadataSchema = t.Object(
  { ResolvedCIDRCount: t.Optional(t.Intersect([CIDRCountSchema, t.Unknown()])) },
  { description: 'General information about the IP set.' },
)

export const IPSetMetadataMapSchema = t.Record(t.String(), IPSetMetadataSchema)

export const CIDRSummarySchema = t.Object(
  {
    AvailableCIDRCount: t.Optional(t.Intersect([CIDRCountSchema, t.Unknown()])),
    UtilizedCIDRCount: t.Optional(t.Intersect([CIDRCountSchema, t.Unknown()])),
    IPSetReferences: t.Optional(t.Intersect([IPSetMetadataMapSchema, t.Unknown()])),
  },
  {
    description:
      'Summarizes the CIDR blocks used by the IP set references in a firewall. Network Firewall calculates the number of CIDRs by taking an aggregated count of all CIDRs used by the IP sets you are referencing.',
  },
)

export const CapacityUsageSummarySchema = t.Object(
  { CIDRs: t.Optional(t.Intersect([CIDRSummarySchema, t.Unknown()])) },
  {
    description:
      'The capacity usage summary of the resources used by the <a>ReferenceSets</a> in a firewall.',
  },
)

export const FirewallStatusSchema = t.Object(
  {
    Status: t.Intersect([FirewallStatusValueSchema, t.Unknown()]),
    ConfigurationSyncStateSummary: t.Intersect([ConfigurationSyncStateSchema, t.Unknown()]),
    SyncStates: t.Optional(t.Intersect([SyncStatesSchema, t.Unknown()])),
    CapacityUsageSummary: t.Optional(t.Intersect([CapacityUsageSummarySchema, t.Unknown()])),
  },
  {
    description:
      'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
  },
)

export const CreateFirewallResponseSchema = t.Object({
  Firewall: t.Optional(t.Intersect([FirewallSchema, t.Unknown()])),
  FirewallStatus: t.Optional(t.Intersect([FirewallStatusSchema, t.Unknown()])),
})

export const CreateFirewallRequestSchema = t.Object(
  {
    FirewallName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    FirewallPolicyArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    SubnetMappings: t.Intersect([SubnetMappingsSchema, t.Unknown()]),
    DeleteProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SubnetChangeProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FirewallPolicyChangeProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
  },
  { title: 'CreateFirewallRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const ResourceStatusSchema = t.UnionEnum(['ACTIVE', 'DELETING'], { default: undefined })

export const RuleCapacitySchema = t.Integer({ maximum: 9007199254740991 })

export const NumberOfAssociationsSchema = t.Integer({ maximum: 9007199254740991 })

export const LastUpdateTimeSchema = t.Date()

export const FirewallPolicyResponseSchema = t.Object(
  {
    FirewallPolicyName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    FirewallPolicyArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    FirewallPolicyId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    FirewallPolicyStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ConsumedStatelessRuleCapacity: t.Optional(t.Intersect([RuleCapacitySchema, t.Unknown()])),
    ConsumedStatefulRuleCapacity: t.Optional(t.Intersect([RuleCapacitySchema, t.Unknown()])),
    NumberOfAssociations: t.Optional(t.Intersect([NumberOfAssociationsSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([LastUpdateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
  },
)

export const CreateFirewallPolicyResponseSchema = t.Object({
  UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
  FirewallPolicyResponse: t.Intersect([FirewallPolicyResponseSchema, t.Unknown()]),
})

export const PrioritySchema = t.Integer({ minimum: 1, maximum: 65535 })

export const StatelessRuleGroupReferenceSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Priority: t.Intersect([PrioritySchema, t.Unknown()]),
  },
  {
    description:
      'Identifier for a single stateless rule group, used in a firewall policy to refer to the rule group. ',
  },
)

export const StatelessRuleGroupReferencesSchema = t.Array(StatelessRuleGroupReferenceSchema)

export const StatelessActionsSchema = t.Array(CollectionMemberStringSchema)

export const ActionNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 128,
})

export const DimensionValueSchema = t.String({
  pattern: '^[a-zA-Z0-9-_ ]+$',
  minLength: 1,
  maxLength: 128,
})

export const DimensionSchema = t.Object(
  { Value: t.Intersect([DimensionValueSchema, t.Unknown()]) },
  {
    description:
      '<p>The value to use in an Amazon CloudWatch custom metric dimension. This is used in the <code>PublishMetrics</code> <a>CustomAction</a>. A CloudWatch custom metric dimension is a name/value pair that\'s part of the identity of a metric. </p> <p>Network Firewall sets the dimension name to <code>CustomAction</code> and you provide the dimension value. </p> <p>For more information about CloudWatch custom metric dimensions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#usingDimensions">Publishing Custom Metrics</a> in the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
  },
)

export const DimensionsSchema = t.Array(DimensionSchema, { minItems: 1, maxItems: 1 })

export const PublishMetricActionSchema = t.Object(
  { Dimensions: t.Intersect([DimensionsSchema, t.Unknown()]) },
  {
    description:
      'Stateless inspection criteria that publishes the specified metrics to Amazon CloudWatch for the matching packet. This setting defines a CloudWatch dimension value to be published.',
  },
)

export const ActionDefinitionSchema = t.Object(
  { PublishMetricAction: t.Optional(t.Intersect([PublishMetricActionSchema, t.Unknown()])) },
  {
    description:
      'A custom action to use in stateless rule actions settings. This is used in <a>CustomAction</a>.',
  },
)

export const CustomActionSchema = t.Object(
  {
    ActionName: t.Intersect([ActionNameSchema, t.Unknown()]),
    ActionDefinition: t.Intersect([ActionDefinitionSchema, t.Unknown()]),
  },
  {
    description:
      "<p>An optional, non-standard action to use for stateless packet handling. You can define this in addition to the standard action that you must specify. </p> <p>You define and name the custom actions that you want to be able to use, and then you reference them by name in your actions settings. </p> <p>You can use custom actions in the following places: </p> <ul> <li> <p>In a rule group's <a>StatelessRulesAndCustomActions</a> specification. The custom actions are available for use by name inside the <code>StatelessRulesAndCustomActions</code> where you define them. You can use them for your stateless rule actions to specify what to do with a packet that matches the rule's match attributes. </p> </li> <li> <p>In a <a>FirewallPolicy</a> specification, in <code>StatelessCustomActions</code>. The custom actions are available for use inside the policy where you define them. You can use them for the policy's default stateless actions settings to specify what to do with packets that don't match any of the policy's stateless rules. </p> </li> </ul>",
  },
)

export const CustomActionsSchema = t.Array(CustomActionSchema)

export const OverrideActionSchema = t.Literal('DROP_TO_ALERT')

export const StatefulRuleGroupOverrideSchema = t.Object(
  { Action: t.Optional(t.Intersect([OverrideActionSchema, t.Unknown()])) },
  {
    description:
      'The setting that allows the policy owner to change the behavior of the rule group within a policy. ',
  },
)

export const StatefulRuleGroupReferenceSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
    Override: t.Optional(t.Intersect([StatefulRuleGroupOverrideSchema, t.Unknown()])),
  },
  {
    description:
      'Identifier for a single stateful rule group, used in a firewall policy to refer to a rule group. ',
  },
)

export const StatefulRuleGroupReferencesSchema = t.Array(StatefulRuleGroupReferenceSchema)

export const StatefulActionsSchema = t.Array(CollectionMemberStringSchema)

export const RuleOrderSchema = t.UnionEnum(['DEFAULT_ACTION_ORDER', 'STRICT_ORDER'], {
  default: undefined,
})

export const StreamExceptionPolicySchema = t.UnionEnum(['DROP', 'CONTINUE'], { default: undefined })

export const StatefulEngineOptionsSchema = t.Object(
  {
    RuleOrder: t.Optional(t.Intersect([RuleOrderSchema, t.Unknown()])),
    StreamExceptionPolicy: t.Optional(t.Intersect([StreamExceptionPolicySchema, t.Unknown()])),
  },
  {
    description:
      'Configuration settings for the handling of the stateful rule groups in a firewall policy. ',
  },
)

export const FirewallPolicySchema = t.Object(
  {
    StatelessRuleGroupReferences: t.Optional(
      t.Intersect([StatelessRuleGroupReferencesSchema, t.Unknown()]),
    ),
    StatelessDefaultActions: t.Intersect([StatelessActionsSchema, t.Unknown()]),
    StatelessFragmentDefaultActions: t.Intersect([StatelessActionsSchema, t.Unknown()]),
    StatelessCustomActions: t.Optional(t.Intersect([CustomActionsSchema, t.Unknown()])),
    StatefulRuleGroupReferences: t.Optional(
      t.Intersect([StatefulRuleGroupReferencesSchema, t.Unknown()]),
    ),
    StatefulDefaultActions: t.Optional(t.Intersect([StatefulActionsSchema, t.Unknown()])),
    StatefulEngineOptions: t.Optional(t.Intersect([StatefulEngineOptionsSchema, t.Unknown()])),
    TLSInspectionConfigurationArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The firewall policy defines the behavior of a firewall using a collection of stateless and stateful rule groups and other settings. You can use one firewall policy for multiple firewalls. </p> <p>This, along with <a>FirewallPolicyResponse</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>.</p>',
  },
)

export const CreateFirewallPolicyRequestSchema = t.Object(
  {
    FirewallPolicyName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    FirewallPolicy: t.Intersect([FirewallPolicySchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
  },
  { title: 'CreateFirewallPolicyRequest' },
)

export const RuleGroupTypeSchema = t.UnionEnum(['STATELESS', 'STATEFUL'], { default: undefined })

export const SourceMetadataSchema = t.Object(
  {
    SourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    SourceUpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about the managed rule group that your own rule group is copied from. You can use the the metadata to track version updates made to the originating rule group. You can retrieve all objects for a rule group by calling <a href="https://docs.aws.amazon.com/network-firewall/latest/APIReference/API_DescribeRuleGroup.html">DescribeRuleGroup</a>.',
  },
)

export const RuleGroupResponseSchema = t.Object(
  {
    RuleGroupArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    RuleGroupName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    RuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RuleGroupTypeSchema, t.Unknown()])),
    Capacity: t.Optional(t.Intersect([RuleCapacitySchema, t.Unknown()])),
    RuleGroupStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ConsumedCapacity: t.Optional(t.Intersect([RuleCapacitySchema, t.Unknown()])),
    NumberOfAssociations: t.Optional(t.Intersect([NumberOfAssociationsSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    SourceMetadata: t.Optional(t.Intersect([SourceMetadataSchema, t.Unknown()])),
    SnsTopic: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([LastUpdateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
  },
)

export const CreateRuleGroupResponseSchema = t.Object({
  UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
  RuleGroupResponse: t.Intersect([RuleGroupResponseSchema, t.Unknown()]),
})

export const VariableDefinitionSchema = t.String({ pattern: '^.*$', minLength: 1 })

export const VariableDefinitionListSchema = t.Array(VariableDefinitionSchema)

export const IPSetSchema = t.Object(
  { Definition: t.Intersect([VariableDefinitionListSchema, t.Unknown()]) },
  {
    description:
      'A list of IP addresses and address ranges, in CIDR notation. This is part of a <a>RuleVariables</a>. ',
  },
)

export const IPSetsSchema = t.Record(t.String(), IPSetSchema)

export const PortSetSchema = t.Object(
  { Definition: t.Optional(t.Intersect([VariableDefinitionListSchema, t.Unknown()])) },
  { description: 'A set of port ranges for use in the rules in a rule group. ' },
)

export const PortSetsSchema = t.Record(t.String(), PortSetSchema)

export const RuleVariablesSchema = t.Object(
  {
    IPSets: t.Optional(t.Intersect([IPSetsSchema, t.Unknown()])),
    PortSets: t.Optional(t.Intersect([PortSetsSchema, t.Unknown()])),
  },
  {
    description:
      'Settings that are available for use in the rules in the <a>RuleGroup</a> where this is defined. ',
  },
)

export const IPSetReferenceSchema = t.Object(
  { ReferenceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])) },
  {
    description:
      '<p>Configures one or more IP set references for a Suricata-compatible rule group. This is used in <a>CreateRuleGroup</a> or <a>UpdateRuleGroup</a>. An IP set reference is a rule variable that references resources that you create and manage in another Amazon Web Services service, such as an Amazon VPC prefix list. Network Firewall IP set references enable you to dynamically update the contents of your rules. When you create, update, or delete the resource you are referencing in your rule, Network Firewall automatically updates the rule\'s content with the changes. For more information about IP set references in Network Firewall, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/rule-groups-ip-set-references">Using IP set references</a> in the <i>Network Firewall Developer Guide</i>.</p> <p> Network Firewall currently supports <a href="https://docs.aws.amazon.com/vpc/latest/userguide/managed-prefix-lists.html">Amazon VPC prefix lists</a> and <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/rule-groups-ip-set-references.html#rule-groups-referencing-resource-groups">resource groups</a> in IP set references. </p>',
  },
)

export const IPSetReferenceMapSchema = t.Record(t.String(), IPSetReferenceSchema)

export const ReferenceSetsSchema = t.Object(
  { IPSetReferences: t.Optional(t.Intersect([IPSetReferenceMapSchema, t.Unknown()])) },
  { description: 'Contains a set of IP set references.' },
)

export const RulesStringSchema = t.String({ minLength: 0, maxLength: 2000000 })

export const RuleTargetsSchema = t.Array(CollectionMemberStringSchema)

export const TargetTypeSchema = t.UnionEnum(['TLS_SNI', 'HTTP_HOST'], { default: undefined })

export const TargetTypesSchema = t.Array(TargetTypeSchema)

export const GeneratedRulesTypeSchema = t.UnionEnum(['ALLOWLIST', 'DENYLIST'], {
  default: undefined,
})

export const RulesSourceListSchema = t.Object(
  {
    Targets: t.Intersect([RuleTargetsSchema, t.Unknown()]),
    TargetTypes: t.Intersect([TargetTypesSchema, t.Unknown()]),
    GeneratedRulesType: t.Intersect([GeneratedRulesTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Stateful inspection criteria for a domain list rule group. </p> <p>For HTTPS traffic, domain filtering is SNI-based. It uses the server name indicator extension of the TLS handshake.</p> <p>By default, Network Firewall domain list inspection only includes traffic coming from the VPC where you deploy the firewall. To inspect traffic from IP addresses outside of the deployment VPC, you set the <code>HOME_NET</code> rule variable to include the CIDR range of the deployment VPC plus the other CIDR ranges. For more information, see <a>RuleVariables</a> in this guide and <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html">Stateful domain list rule groups in Network Firewall</a> in the <i>Network Firewall Developer Guide</i>.</p>',
  },
)

export const StatefulActionSchema = t.UnionEnum(['PASS', 'DROP', 'ALERT', 'REJECT'], {
  default: undefined,
})

export const StatefulRuleProtocolSchema = t.UnionEnum(
  [
    'IP',
    'TCP',
    'UDP',
    'ICMP',
    'HTTP',
    'FTP',
    'TLS',
    'SMB',
    'DNS',
    'DCERPC',
    'SSH',
    'SMTP',
    'IMAP',
    'MSN',
    'KRB5',
    'IKEV2',
    'TFTP',
    'NTP',
    'DHCP',
  ],
  { default: undefined },
)

export const SourceSchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 1024 })

export const PortSchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 1024 })

export const StatefulRuleDirectionSchema = t.UnionEnum(['FORWARD', 'ANY'], { default: undefined })

export const DestinationSchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 1024 })

export const HeaderSchema = t.Object(
  {
    Protocol: t.Intersect([StatefulRuleProtocolSchema, t.Unknown()]),
    Source: t.Intersect([SourceSchema, t.Unknown()]),
    SourcePort: t.Intersect([PortSchema, t.Unknown()]),
    Direction: t.Intersect([StatefulRuleDirectionSchema, t.Unknown()]),
    Destination: t.Intersect([DestinationSchema, t.Unknown()]),
    DestinationPort: t.Intersect([PortSchema, t.Unknown()]),
  },
  {
    description:
      'The basic rule criteria for Network Firewall to use to inspect packet headers in stateful traffic flow inspection. Traffic flows that match the criteria are a match for the corresponding <a>StatefulRule</a>. ',
  },
)

export const KeywordSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 128 })

export const SettingSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 8192 })

export const SettingsSchema = t.Array(SettingSchema)

export const RuleOptionSchema = t.Object(
  {
    Keyword: t.Intersect([KeywordSchema, t.Unknown()]),
    Settings: t.Optional(t.Intersect([SettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Additional settings for a stateful rule. This is part of the <a>StatefulRule</a> configuration.',
  },
)

export const RuleOptionsSchema = t.Array(RuleOptionSchema)

export const StatefulRuleSchema = t.Object(
  {
    Action: t.Intersect([StatefulActionSchema, t.Unknown()]),
    Header: t.Intersect([HeaderSchema, t.Unknown()]),
    RuleOptions: t.Intersect([RuleOptionsSchema, t.Unknown()]),
  },
  {
    description:
      'A single Suricata rules specification, for use in a stateful rule group. Use this option to specify a simple Suricata rule with protocol, source and destination, ports, direction, and rule options. For information about the Suricata <code>Rules</code> format, see <a href="https://suricata.readthedocs.iorules/intro.html#">Rules Format</a>. ',
  },
)

export const StatefulRulesSchema = t.Array(StatefulRuleSchema)

export const AddressDefinitionSchema = t.String({
  pattern: '^([a-fA-F\\d:\\.]+($|/\\d{1,3}))$',
  minLength: 1,
  maxLength: 255,
})

export const AddressSchema = t.Object(
  { AddressDefinition: t.Intersect([AddressDefinitionSchema, t.Unknown()]) },
  {
    description:
      'A single IP address specification. This is used in the <a>MatchAttributes</a> source and destination specifications.',
  },
)

export const AddressesSchema = t.Array(AddressSchema)

export const PortRangeBoundSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const PortRangeSchema = t.Object(
  {
    FromPort: t.Intersect([PortRangeBoundSchema, t.Unknown()]),
    ToPort: t.Intersect([PortRangeBoundSchema, t.Unknown()]),
  },
  {
    description:
      'A single port range specification. This is used for source and destination port ranges in the stateless rule <a>MatchAttributes</a>, <code>SourcePorts</code>, and <code>DestinationPorts</code> settings. ',
  },
)

export const PortRangesSchema = t.Array(PortRangeSchema)

export const ProtocolNumberSchema = t.Integer({ minimum: 0, maximum: 255 })

export const ProtocolNumbersSchema = t.Array(ProtocolNumberSchema)

export const TCPFlagSchema = t.UnionEnum(['FIN', 'SYN', 'RST', 'PSH', 'ACK', 'URG', 'ECE', 'CWR'], {
  default: undefined,
})

export const FlagsSchema = t.Array(TCPFlagSchema)

export const TCPFlagFieldSchema = t.Object(
  {
    Flags: t.Intersect([FlagsSchema, t.Unknown()]),
    Masks: t.Optional(t.Intersect([FlagsSchema, t.Unknown()])),
  },
  {
    description:
      'TCP flags and masks to inspect packets for, used in stateless rules <a>MatchAttributes</a> settings.',
  },
)

export const TCPFlagsSchema = t.Array(TCPFlagFieldSchema)

export const MatchAttributesSchema = t.Object(
  {
    Sources: t.Optional(t.Intersect([AddressesSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([AddressesSchema, t.Unknown()])),
    SourcePorts: t.Optional(t.Intersect([PortRangesSchema, t.Unknown()])),
    DestinationPorts: t.Optional(t.Intersect([PortRangesSchema, t.Unknown()])),
    Protocols: t.Optional(t.Intersect([ProtocolNumbersSchema, t.Unknown()])),
    TCPFlags: t.Optional(t.Intersect([TCPFlagsSchema, t.Unknown()])),
  },
  {
    description:
      'Criteria for Network Firewall to use to inspect an individual packet in stateless rule inspection. Each match attributes set can include one or more items such as IP address, CIDR range, port number, protocol, and TCP flags. ',
  },
)

export const RuleDefinitionSchema = t.Object(
  {
    MatchAttributes: t.Intersect([MatchAttributesSchema, t.Unknown()]),
    Actions: t.Intersect([StatelessActionsSchema, t.Unknown()]),
  },
  {
    description:
      "The inspection criteria and action for a single stateless rule. Network Firewall inspects each packet for the specified matching criteria. When a packet matches the criteria, Network Firewall performs the rule's actions on the packet.",
  },
)

export const StatelessRuleSchema = t.Object(
  {
    RuleDefinition: t.Intersect([RuleDefinitionSchema, t.Unknown()]),
    Priority: t.Intersect([PrioritySchema, t.Unknown()]),
  },
  {
    description: 'A single stateless rule. This is used in <a>StatelessRulesAndCustomActions</a>.',
  },
)

export const StatelessRulesSchema = t.Array(StatelessRuleSchema)

export const StatelessRulesAndCustomActionsSchema = t.Object(
  {
    StatelessRules: t.Intersect([StatelessRulesSchema, t.Unknown()]),
    CustomActions: t.Optional(t.Intersect([CustomActionsSchema, t.Unknown()])),
  },
  {
    description:
      'Stateless inspection criteria. Each stateless rule group uses exactly one of these data types to define its stateless rules. ',
  },
)

export const RulesSourceSchema = t.Object(
  {
    RulesString: t.Optional(t.Intersect([RulesStringSchema, t.Unknown()])),
    RulesSourceList: t.Optional(t.Intersect([RulesSourceListSchema, t.Unknown()])),
    StatefulRules: t.Optional(t.Intersect([StatefulRulesSchema, t.Unknown()])),
    StatelessRulesAndCustomActions: t.Optional(
      t.Intersect([StatelessRulesAndCustomActionsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The stateless or stateful rules definitions for use in a single rule group. Each rule group requires a single <code>RulesSource</code>. You can use an instance of this for either stateless rules or stateful rules. ',
  },
)

export const StatefulRuleOptionsSchema = t.Object(
  { RuleOrder: t.Optional(t.Intersect([RuleOrderSchema, t.Unknown()])) },
  {
    description:
      'Additional options governing how Network Firewall handles the rule group. You can only use these for stateful rule groups.',
  },
)

export const RuleGroupSchema = t.Object(
  {
    RuleVariables: t.Optional(t.Intersect([RuleVariablesSchema, t.Unknown()])),
    ReferenceSets: t.Optional(t.Intersect([ReferenceSetsSchema, t.Unknown()])),
    RulesSource: t.Intersect([RulesSourceSchema, t.Unknown()]),
    StatefulRuleOptions: t.Optional(t.Intersect([StatefulRuleOptionsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The object that defines the rules in a rule group. This, along with <a>RuleGroupResponse</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. </p> <p>Network Firewall uses a rule group to inspect and control network traffic. You define stateless rule groups to inspect individual packets and you define stateful rule groups to inspect packets in the context of their traffic flow. </p> <p>To use a rule group, you include it by reference in an Network Firewall firewall policy, then you use the policy in a firewall. You can reference a rule group from more than one firewall policy, and you can use a firewall policy in more than one firewall. </p>',
  },
)

export const CreateRuleGroupRequestSchema = t.Object(
  {
    RuleGroupName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    RuleGroup: t.Optional(t.Intersect([RuleGroupSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RulesStringSchema, t.Unknown()])),
    Type: t.Intersect([RuleGroupTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Capacity: t.Intersect([RuleCapacitySchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    SourceMetadata: t.Optional(t.Intersect([SourceMetadataSchema, t.Unknown()])),
  },
  { title: 'CreateRuleGroupRequest' },
)

export const StatusReasonSchema = t.String({
  pattern: '^[a-zA-Z0-9- ]+$',
  minLength: 1,
  maxLength: 256,
})

export const TlsCertificateDataSchema = t.Object(
  {
    CertificateArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    CertificateSerial: t.Optional(t.Intersect([CollectionMemberStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CollectionMemberStringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusReasonSchema, t.Unknown()])),
  },
  { description: 'Contains metadata about an Certificate Manager certificate.' },
)

export const CertificatesSchema = t.Array(TlsCertificateDataSchema)

export const TLSInspectionConfigurationResponseSchema = t.Object(
  {
    TLSInspectionConfigurationArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TLSInspectionConfigurationName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    TLSInspectionConfigurationId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    TLSInspectionConfigurationStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([LastUpdateTimeSchema, t.Unknown()])),
    NumberOfAssociations: t.Optional(t.Intersect([NumberOfAssociationsSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    Certificates: t.Optional(t.Intersect([CertificatesSchema, t.Unknown()])),
  },
  {
    description:
      'The high-level properties of a TLS inspection configuration. This, along with the <code>TLSInspectionConfiguration</code>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <code>DescribeTLSInspectionConfiguration</code>.',
  },
)

export const CreateTLSInspectionConfigurationResponseSchema = t.Object({
  UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
  TLSInspectionConfigurationResponse: t.Intersect([
    TLSInspectionConfigurationResponseSchema,
    t.Unknown(),
  ]),
})

export const ServerCertificateSchema = t.Object(
  { ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])) },
  {
    description:
      'Any Certificate Manager Secure Sockets Layer/Transport Layer Security (SSL/TLS) server certificate that\'s associated with a <a>ServerCertificateConfiguration</a> used in a <a>TLSInspectionConfiguration</a>. You must request or import a SSL/TLS certificate into ACM for each domain Network Firewall needs to decrypt and inspect. Network Firewall uses the SSL/TLS certificates to decrypt specified inbound SSL/TLS traffic going to your firewall. For information about working with certificates in Certificate Manager, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate </a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates</a> in the <i>Certificate Manager User Guide</i>.',
  },
)

export const ServerCertificatesSchema = t.Array(ServerCertificateSchema)

export const ServerCertificateScopeSchema = t.Object(
  {
    Sources: t.Optional(t.Intersect([AddressesSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([AddressesSchema, t.Unknown()])),
    SourcePorts: t.Optional(t.Intersect([PortRangesSchema, t.Unknown()])),
    DestinationPorts: t.Optional(t.Intersect([PortRangesSchema, t.Unknown()])),
    Protocols: t.Optional(t.Intersect([ProtocolNumbersSchema, t.Unknown()])),
  },
  {
    description:
      'Settings that define the Secure Sockets Layer/Transport Layer Security (SSL/TLS) traffic that Network Firewall should decrypt for inspection by the stateful rule engine.',
  },
)

export const ServerCertificateScopesSchema = t.Array(ServerCertificateScopeSchema)

export const ServerCertificateConfigurationSchema = t.Object(
  {
    ServerCertificates: t.Optional(t.Intersect([ServerCertificatesSchema, t.Unknown()])),
    Scopes: t.Optional(t.Intersect([ServerCertificateScopesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Configures the associated Certificate Manager Secure Sockets Layer/Transport Layer Security (SSL/TLS) server certificates and scope settings Network Firewall uses to decrypt traffic in a <a>TLSInspectionConfiguration</a>. For information about working with SSL/TLS certificates for TLS inspection, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-certificate-requirements.html"> Requirements for using SSL/TLS server certficiates with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p> <note> <p>If a server certificate that\'s associated with your <a>TLSInspectionConfiguration</a> is revoked, deleted, or expired it can result in client-side TLS errors.</p> </note>',
  },
)

export const ServerCertificateConfigurationsSchema = t.Array(ServerCertificateConfigurationSchema)

export const TLSInspectionConfigurationSchema = t.Object(
  {
    ServerCertificateConfigurations: t.Optional(
      t.Intersect([ServerCertificateConfigurationsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
  },
)

export const CreateTLSInspectionConfigurationRequestSchema = t.Object(
  {
    TLSInspectionConfigurationName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    TLSInspectionConfiguration: t.Intersect([TLSInspectionConfigurationSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(EncryptionConfigurationSchema),
  },
  { title: 'CreateTLSInspectionConfigurationRequest' },
)

export const DeleteFirewallResponseSchema = t.Object({
  Firewall: t.Optional(FirewallSchema),
  FirewallStatus: t.Optional(FirewallStatusSchema),
})

export const DeleteFirewallRequestSchema = t.Object(
  {
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  { title: 'DeleteFirewallRequest' },
)

export const UnsupportedOperationExceptionSchema = t.Unknown()

export const DeleteFirewallPolicyResponseSchema = t.Object({
  FirewallPolicyResponse: t.Intersect([FirewallPolicyResponseSchema, t.Unknown()]),
})

export const DeleteFirewallPolicyRequestSchema = t.Object(
  {
    FirewallPolicyName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    FirewallPolicyArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  { title: 'DeleteFirewallPolicyRequest' },
)

export const DeleteResourcePolicyResponseSchema = t.Object({})

export const DeleteResourcePolicyRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'DeleteResourcePolicyRequest' },
)

export const InvalidResourcePolicyExceptionSchema = t.Unknown()

export const DeleteRuleGroupResponseSchema = t.Object({
  RuleGroupResponse: t.Intersect([RuleGroupResponseSchema, t.Unknown()]),
})

export const DeleteRuleGroupRequestSchema = t.Object(
  {
    RuleGroupName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    RuleGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RuleGroupTypeSchema, t.Unknown()])),
  },
  { title: 'DeleteRuleGroupRequest' },
)

export const DeleteTLSInspectionConfigurationResponseSchema = t.Object({
  TLSInspectionConfigurationResponse: t.Intersect([
    TLSInspectionConfigurationResponseSchema,
    t.Unknown(),
  ]),
})

export const DeleteTLSInspectionConfigurationRequestSchema = t.Object(
  {
    TLSInspectionConfigurationArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    TLSInspectionConfigurationName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { title: 'DeleteTLSInspectionConfigurationRequest' },
)

export const DescribeFirewallResponseSchema = t.Object({
  UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
  Firewall: t.Optional(t.Intersect([FirewallSchema, t.Unknown()])),
  FirewallStatus: t.Optional(t.Intersect([FirewallStatusSchema, t.Unknown()])),
})

export const DescribeFirewallRequestSchema = t.Object(
  {
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  { title: 'DescribeFirewallRequest' },
)

export const DescribeFirewallPolicyResponseSchema = t.Object({
  UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
  FirewallPolicyResponse: t.Intersect([FirewallPolicyResponseSchema, t.Unknown()]),
  FirewallPolicy: t.Optional(t.Intersect([FirewallPolicySchema, t.Unknown()])),
})

export const DescribeFirewallPolicyRequestSchema = t.Object(
  {
    FirewallPolicyName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    FirewallPolicyArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  { title: 'DescribeFirewallPolicyRequest' },
)

export const LogTypeSchema = t.UnionEnum(['ALERT', 'FLOW'], { default: undefined })

export const LogDestinationTypeSchema = t.UnionEnum(
  ['S3', 'CloudWatchLogs', 'KinesisDataFirehose'],
  { default: undefined },
)

export const HashMapValueSchema = t.String({ pattern: '[\\s\\S]*$', minLength: 1, maxLength: 1024 })

export const LogDestinationMapSchema = t.Record(t.String(), HashMapValueSchema)

export const LogDestinationConfigSchema = t.Object(
  {
    LogType: t.Intersect([LogTypeSchema, t.Unknown()]),
    LogDestinationType: t.Intersect([LogDestinationTypeSchema, t.Unknown()]),
    LogDestination: t.Intersect([LogDestinationMapSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Defines where Network Firewall sends logs for the firewall for one log type. This is used in <a>LoggingConfiguration</a>. You can send each type of log to an Amazon S3 bucket, a CloudWatch log group, or a Kinesis Data Firehose delivery stream.</p> <p>Network Firewall generates logs for stateful rule groups. You can save alert and flow log types. The stateful rules engine records flow logs for all network traffic that it receives. It records alert logs for traffic that matches stateful rules that have the rule action set to <code>DROP</code> or <code>ALERT</code>. </p>',
  },
)

export const LogDestinationConfigsSchema = t.Array(LogDestinationConfigSchema)

export const LoggingConfigurationSchema = t.Object(
  { LogDestinationConfigs: t.Intersect([LogDestinationConfigsSchema, t.Unknown()]) },
  { description: 'Defines how Network Firewall performs logging for a <a>Firewall</a>. ' },
)

export const DescribeLoggingConfigurationResponseSchema = t.Object({
  FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  LoggingConfiguration: t.Optional(LoggingConfigurationSchema),
})

export const DescribeLoggingConfigurationRequestSchema = t.Object(
  {
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { title: 'DescribeLoggingConfigurationRequest' },
)

export const PolicyStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 395000 })

export const DescribeResourcePolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([PolicyStringSchema, t.Unknown()])),
})

export const DescribeResourcePolicyRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'DescribeResourcePolicyRequest' },
)

export const DescribeRuleGroupResponseSchema = t.Object({
  UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
  RuleGroup: t.Optional(t.Intersect([RuleGroupSchema, t.Unknown()])),
  RuleGroupResponse: t.Intersect([RuleGroupResponseSchema, t.Unknown()]),
})

export const DescribeRuleGroupRequestSchema = t.Object(
  {
    RuleGroupName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    RuleGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RuleGroupTypeSchema, t.Unknown()])),
  },
  { title: 'DescribeRuleGroupRequest' },
)

export const DescribeRuleGroupMetadataResponseSchema = t.Object({
  RuleGroupArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
  RuleGroupName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([RuleGroupTypeSchema, t.Unknown()])),
  Capacity: t.Optional(t.Intersect([RuleCapacitySchema, t.Unknown()])),
  StatefulRuleOptions: t.Optional(StatefulRuleOptionsSchema),
  LastModifiedTime: t.Optional(t.Intersect([LastUpdateTimeSchema, t.Unknown()])),
})

export const DescribeRuleGroupMetadataRequestSchema = t.Object(
  {
    RuleGroupName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    RuleGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RuleGroupTypeSchema, t.Unknown()])),
  },
  { title: 'DescribeRuleGroupMetadataRequest' },
)

export const DescribeTLSInspectionConfigurationResponseSchema = t.Object({
  UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
  TLSInspectionConfiguration: t.Optional(
    t.Intersect([TLSInspectionConfigurationSchema, t.Unknown()]),
  ),
  TLSInspectionConfigurationResponse: t.Intersect([
    TLSInspectionConfigurationResponseSchema,
    t.Unknown(),
  ]),
})

export const DescribeTLSInspectionConfigurationRequestSchema = t.Object(
  {
    TLSInspectionConfigurationArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    TLSInspectionConfigurationName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { title: 'DescribeTLSInspectionConfigurationRequest' },
)

export const DisassociateSubnetsResponseSchema = t.Object({
  FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  SubnetMappings: t.Optional(t.Intersect([SubnetMappingsSchema, t.Unknown()])),
  UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
})

export const AzSubnetsSchema = t.Array(AzSubnetSchema)

export const DisassociateSubnetsRequestSchema = t.Object(
  {
    UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    SubnetIds: t.Intersect([AzSubnetsSchema, t.Unknown()]),
  },
  { title: 'DisassociateSubnetsRequest' },
)

export const PaginationTokenSchema = t.String({
  pattern: '[0-9A-Za-z:\\/+=]+$',
  minLength: 1,
  maxLength: 2048,
})

export const FirewallPolicyMetadataSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about a firewall policy, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a firewall policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
  },
)

export const FirewallPoliciesSchema = t.Array(FirewallPolicyMetadataSchema)

export const ListFirewallPoliciesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  FirewallPolicies: t.Optional(t.Intersect([FirewallPoliciesSchema, t.Unknown()])),
})

export const PaginationMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListFirewallPoliciesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListFirewallPoliciesRequest' },
)

export const FirewallMetadataSchema = t.Object(
  {
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about a firewall, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a firewall.',
  },
)

export const FirewallsSchema = t.Array(FirewallMetadataSchema)

export const ListFirewallsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Firewalls: t.Optional(t.Intersect([FirewallsSchema, t.Unknown()])),
})

export const VpcIdsSchema = t.Array(VpcIdSchema)

export const ListFirewallsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    VpcIds: t.Optional(t.Intersect([VpcIdsSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListFirewallsRequest' },
)

export const RuleGroupMetadataSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about a rule group, returned by <a>ListRuleGroups</a>. You can use the information provided in the metadata to retrieve and manage a rule group.',
  },
)

export const RuleGroupsSchema = t.Array(RuleGroupMetadataSchema)

export const ListRuleGroupsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  RuleGroups: t.Optional(t.Intersect([RuleGroupsSchema, t.Unknown()])),
})

export const ResourceManagedStatusSchema = t.UnionEnum(['MANAGED', 'ACCOUNT'], {
  default: undefined,
})

export const ResourceManagedTypeSchema = t.UnionEnum(
  ['AWS_MANAGED_THREAT_SIGNATURES', 'AWS_MANAGED_DOMAIN_LISTS'],
  { default: undefined },
)

export const ListRuleGroupsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([ResourceManagedStatusSchema, t.Unknown()])),
    ManagedType: t.Optional(t.Intersect([ResourceManagedTypeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RuleGroupTypeSchema, t.Unknown()])),
  },
  { title: 'ListRuleGroupsRequest' },
)

export const TLSInspectionConfigurationMetadataSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about a TLS inspection configuration, returned by <code>ListTLSInspectionConfigurations</code>. You can use the information provided in the metadata to retrieve and manage a TLS configuration.',
  },
)

export const TLSInspectionConfigurationsSchema = t.Array(TLSInspectionConfigurationMetadataSchema)

export const ListTLSInspectionConfigurationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  TLSInspectionConfigurations: t.Optional(
    t.Intersect([TLSInspectionConfigurationsSchema, t.Unknown()]),
  ),
})

export const ListTLSInspectionConfigurationsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTLSInspectionConfigurationsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const TagsPaginationMaxResultsSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ListTagsForResourceRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TagsPaginationMaxResultsSchema, t.Unknown()])),
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const PutResourcePolicyResponseSchema = t.Object({})

export const PutResourcePolicyRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Policy: t.Intersect([PolicyStringSchema, t.Unknown()]),
  },
  { title: 'PutResourcePolicyRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateFirewallDeleteProtectionResponseSchema = t.Object({
  FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  DeleteProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
})

export const UpdateFirewallDeleteProtectionRequestSchema = t.Object(
  {
    UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    DeleteProtection: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'UpdateFirewallDeleteProtectionRequest' },
)

export const ResourceOwnerCheckExceptionSchema = t.Unknown()

export const UpdateFirewallDescriptionResponseSchema = t.Object({
  FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
})

export const UpdateFirewallDescriptionRequestSchema = t.Object(
  {
    UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateFirewallDescriptionRequest' },
)

export const UpdateFirewallEncryptionConfigurationResponseSchema = t.Object({
  FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
  EncryptionConfiguration: t.Optional(EncryptionConfigurationSchema),
})

export const UpdateFirewallEncryptionConfigurationRequestSchema = t.Object(
  {
    UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(EncryptionConfigurationSchema),
  },
  { title: 'UpdateFirewallEncryptionConfigurationRequest' },
)

export const UpdateFirewallPolicyResponseSchema = t.Object({
  UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
  FirewallPolicyResponse: t.Intersect([FirewallPolicyResponseSchema, t.Unknown()]),
})

export const UpdateFirewallPolicyRequestSchema = t.Object(
  {
    UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
    FirewallPolicyArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallPolicyName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    FirewallPolicy: t.Intersect([FirewallPolicySchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
  },
  { title: 'UpdateFirewallPolicyRequest' },
)

export const UpdateFirewallPolicyChangeProtectionResponseSchema = t.Object({
  UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
  FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  FirewallPolicyChangeProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const UpdateFirewallPolicyChangeProtectionRequestSchema = t.Object(
  {
    UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    FirewallPolicyChangeProtection: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'UpdateFirewallPolicyChangeProtectionRequest' },
)

export const UpdateLoggingConfigurationResponseSchema = t.Object({
  FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  LoggingConfiguration: t.Optional(LoggingConfigurationSchema),
})

export const UpdateLoggingConfigurationRequestSchema = t.Object(
  {
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
  },
  { title: 'UpdateLoggingConfigurationRequest' },
)

export const LogDestinationPermissionExceptionSchema = t.Unknown()

export const UpdateRuleGroupResponseSchema = t.Object({
  UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
  RuleGroupResponse: t.Intersect([RuleGroupResponseSchema, t.Unknown()]),
})

export const UpdateRuleGroupRequestSchema = t.Object(
  {
    UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
    RuleGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    RuleGroupName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    RuleGroup: t.Optional(t.Intersect([RuleGroupSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RulesStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RuleGroupTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    SourceMetadata: t.Optional(t.Intersect([SourceMetadataSchema, t.Unknown()])),
  },
  { title: 'UpdateRuleGroupRequest' },
)

export const UpdateSubnetChangeProtectionResponseSchema = t.Object({
  UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
  FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  SubnetChangeProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const UpdateSubnetChangeProtectionRequestSchema = t.Object(
  {
    UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    SubnetChangeProtection: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'UpdateSubnetChangeProtectionRequest' },
)

export const UpdateTLSInspectionConfigurationResponseSchema = t.Object({
  UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
  TLSInspectionConfigurationResponse: t.Intersect([
    TLSInspectionConfigurationResponseSchema,
    t.Unknown(),
  ]),
})

export const UpdateTLSInspectionConfigurationRequestSchema = t.Object(
  {
    TLSInspectionConfigurationArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    TLSInspectionConfigurationName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    TLSInspectionConfiguration: t.Intersect([TLSInspectionConfigurationSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    UpdateToken: t.Intersect([UpdateTokenSchema, t.Unknown()]),
  },
  { title: 'UpdateTLSInspectionConfigurationRequest' },
)

export const AvailabilityZoneSchema = t.String()

export const HashMapKeySchema = t.String({
  pattern: '^[0-9A-Za-z.\\-_@\\/]+$',
  minLength: 3,
  maxLength: 50,
})

export const IPSetArnSchema = t.String()

export const IPSetReferenceNameSchema = t.String({
  pattern: '^[A-Za-z][A-Za-z0-9_]*$',
  minLength: 1,
  maxLength: 32,
})

export const RuleVariableNameSchema = t.String({
  pattern: '^[A-Za-z][A-Za-z0-9_]*$',
  minLength: 1,
  maxLength: 32,
})
