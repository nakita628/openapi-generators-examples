import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceArnSchema = type('string')
  .and(/^arn:aws.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const ResourceNameSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceName = typeof ResourceNameSchema.infer

export const UpdateTokenSchema = type('string')
  .and(/^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type UpdateToken = typeof UpdateTokenSchema.infer

export const AssociateFirewallPolicyResponseSchema = type({
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'FirewallPolicyArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall policy.'),
  ),
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
})

export type AssociateFirewallPolicyResponse = typeof AssociateFirewallPolicyResponseSchema.infer

export const AssociateFirewallPolicyRequestSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  FirewallPolicyArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall policy.'),
  ),
})

export type AssociateFirewallPolicyRequest = typeof AssociateFirewallPolicyRequestSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InvalidTokenExceptionSchema = type('unknown')

export type InvalidTokenException = typeof InvalidTokenExceptionSchema.infer

export const InvalidOperationExceptionSchema = type('unknown')

export type InvalidOperationException = typeof InvalidOperationExceptionSchema.infer

export const CollectionMemberStringSchema = type('string')

export type CollectionMemberString = typeof CollectionMemberStringSchema.infer

export const IPAddressTypeSchema = type("'DUALSTACK' | 'IPV4' | 'IPV6'")

export type IPAddressType = typeof IPAddressTypeSchema.infer

export const SubnetMappingSchema = type({
  SubnetId: type(CollectionMemberStringSchema).and(
    type('unknown').describe('The unique identifier for the subnet. '),
  ),
  'IPAddressType?': type(IPAddressTypeSchema).and(
    type('unknown').describe(
      "The subnet's IP address type. You can't change the IP address type after you create the subnet.",
    ),
  ),
}).describe(
  "The ID for a subnet that you want to associate with the firewall. This is used with <a>CreateFirewall</a> and <a>AssociateSubnets</a>. Network Firewall creates an instance of the associated firewall in each subnet that you specify, to filter traffic in the subnet's Availability Zone.",
)

export type SubnetMapping = typeof SubnetMappingSchema.infer

export const SubnetMappingsSchema = type(SubnetMappingSchema).array()

export type SubnetMappings = typeof SubnetMappingsSchema.infer

export const AssociateSubnetsResponseSchema = type({
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'SubnetMappings?': type(SubnetMappingsSchema).and(
    type('unknown').describe('The IDs of the subnets that are associated with the firewall. '),
  ),
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
})

export type AssociateSubnetsResponse = typeof AssociateSubnetsResponseSchema.infer

export const AssociateSubnetsRequestSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  SubnetMappings: type(SubnetMappingsSchema).and(
    type('unknown').describe(
      'The IDs of the subnets that you want to associate with the firewall. ',
    ),
  ),
})

export type AssociateSubnetsRequest = typeof AssociateSubnetsRequestSchema.infer

export const InsufficientCapacityExceptionSchema = type('unknown')

export type InsufficientCapacityException = typeof InsufficientCapacityExceptionSchema.infer

export const VpcIdSchema = type('string')
  .and(/^vpc-[0-9a-f]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type VpcId = typeof VpcIdSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const DescriptionSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Description = typeof DescriptionSchema.infer

export const ResourceIdSchema = type('string')
  .and(/^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const TagKeySchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'The part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'The part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
    ),
  ),
}).describe(
  'A key:value pair associated with an Amazon Web Services resource. The key:value pair can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each Amazon Web Services resource. ',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const KeyIdSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KeyId = typeof KeyIdSchema.infer

export const EncryptionTypeSchema = type("'CUSTOMER_KMS' | 'AWS_OWNED_KMS_KEY'")

export type EncryptionType = typeof EncryptionTypeSchema.infer

export const EncryptionConfigurationSchema = type({
  'KeyId?': type(KeyIdSchema).and(
    type('unknown').describe(
      "The ID of the Amazon Web Services Key Management Service (KMS) customer managed key. You can use any of the key identifiers that KMS supports, unless you're using a key that's managed by another account. If you're using a key managed by another account, then specify the key ARN. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id\">Key ID</a> in the <i>Amazon Web Services KMS Developer Guide</i>.",
    ),
  ),
  Type: type(EncryptionTypeSchema).and(
    type('unknown').describe(
      'The type of Amazon Web Services KMS key to use for encryption of your Network Firewall resources.',
    ),
  ),
}).describe(
  'A complex type that contains optional Amazon Web Services Key Management Service (KMS) encryption settings for your Network Firewall resources. Your data is encrypted by default with an Amazon Web Services owned key that Amazon Web Services owns and manages for you. You can use either the Amazon Web Services owned key, or provide your own customer managed key. To learn more about KMS encryption of your Network Firewall resources, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-encryption-at-rest.html">Encryption at rest with Amazon Web Services Key Managment Service</a> in the <i>Network Firewall Developer Guide</i>.',
)

export type EncryptionConfiguration = typeof EncryptionConfigurationSchema.infer

export const FirewallSchema = type({
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  FirewallPolicyArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>The relationship of firewall to firewall policy is many to one. Each firewall requires one firewall policy association, and you can use the same firewall policy for multiple firewalls. </p>',
    ),
  ),
  VpcId: type(VpcIdSchema).and(
    type('unknown').describe('The unique identifier of the VPC where the firewall is in use. '),
  ),
  SubnetMappings: type(SubnetMappingsSchema).and(
    type('unknown').describe(
      'The public subnets that Network Firewall is using for the firewall. Each subnet must belong to a different Availability Zone. ',
    ),
  ),
  'DeleteProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
    ),
  ),
  'SubnetChangeProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
    ),
  ),
  'FirewallPolicyChangeProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the firewall.'),
  ),
  FirewallId: type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier for the firewall. '),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('<p/>')),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your firewall.',
    ),
  ),
}).describe(
  "<p>The firewall defines the configuration settings for an Network Firewall firewall. These settings include the firewall policy, the subnets in your VPC to use for the firewall endpoints, and any tags that are attached to the firewall Amazon Web Services resource. </p> <p>The status of the firewall, for example whether it's ready to filter network traffic, is provided in the corresponding <a>FirewallStatus</a>. You can retrieve both objects by calling <a>DescribeFirewall</a>.</p>",
)

export type Firewall = typeof FirewallSchema.infer

export const FirewallStatusValueSchema = type("'PROVISIONING' | 'DELETING' | 'READY'")

export type FirewallStatusValue = typeof FirewallStatusValueSchema.infer

export const ConfigurationSyncStateSchema = type("'PENDING' | 'IN_SYNC' | 'CAPACITY_CONSTRAINED'")

export type ConfigurationSyncState = typeof ConfigurationSyncStateSchema.infer

export const AzSubnetSchema = type('string')
  .and(/^subnet-[0-9a-f]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AzSubnet = typeof AzSubnetSchema.infer

export const EndpointIdSchema = type('string')

export type EndpointId = typeof EndpointIdSchema.infer

export const AttachmentStatusSchema = type("'CREATING' | 'DELETING' | 'SCALING' | 'READY'")

export type AttachmentStatus = typeof AttachmentStatusSchema.infer

export const StatusMessageSchema = type('string')

export type StatusMessage = typeof StatusMessageSchema.infer

export const AttachmentSchema = type({
  'SubnetId?': type(AzSubnetSchema).and(
    type('unknown').describe(
      "The unique identifier of the subnet that you've specified to be used for a firewall endpoint. ",
    ),
  ),
  'EndpointId?': type(EndpointIdSchema).and(
    type('unknown').describe(
      'The identifier of the firewall endpoint that Network Firewall has instantiated in the subnet. You use this to identify the firewall endpoint in the VPC route tables, when you redirect the VPC traffic through the endpoint. ',
    ),
  ),
  'Status?': type(AttachmentStatusSchema).and(
    type('unknown').describe(
      "The current status of the firewall endpoint in the subnet. This value reflects both the instantiation of the endpoint in the VPC subnet and the sync states that are reported in the <code>Config</code> settings. When this value is <code>READY</code>, the endpoint is available and configured properly to handle network traffic. When the endpoint isn't available for traffic, this value will reflect its state, for example <code>CREATING</code> or <code>DELETING</code>.",
    ),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'If Network Firewall fails to create or delete the firewall endpoint in the subnet, it populates this with the reason for the failure and how to resolve it. Depending on the error, it can take as many as 15 minutes to populate this field. For more information about the errors and solutions available for this field, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/firewall-troubleshooting-endpoint-failures.html">Troubleshooting firewall endpoint failures</a> in the <i>Network Firewall Developer Guide</i>.',
    ),
  ),
}).describe(
  "The configuration and status for a single subnet that you've specified for use by the Network Firewall firewall. This is part of the <a>FirewallStatus</a>.",
)

export type Attachment = typeof AttachmentSchema.infer

export const PerObjectSyncStatusSchema = type("'PENDING' | 'IN_SYNC' | 'CAPACITY_CONSTRAINED'")

export type PerObjectSyncStatus = typeof PerObjectSyncStatusSchema.infer

export const PerObjectStatusSchema = type({
  'SyncStatus?': type(PerObjectSyncStatusSchema).and(
    type('unknown').describe(
      'Indicates whether this object is in sync with the version indicated in the update token.',
    ),
  ),
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      'The current version of the object that is either in sync or pending synchronization. ',
    ),
  ),
}).describe(
  'Provides configuration status for a single policy or rule group that is used for a firewall endpoint. Network Firewall provides each endpoint with the rules that are configured in the firewall policy. Each time you add a subnet or modify the associated firewall policy, Network Firewall synchronizes the rules in the endpoint, so it can properly filter network traffic. This is part of a <a>SyncState</a> for a firewall.',
)

export type PerObjectStatus = typeof PerObjectStatusSchema.infer

export const SyncStateConfigSchema = type({ '[string]': PerObjectStatusSchema })

export type SyncStateConfig = typeof SyncStateConfigSchema.infer

export const SyncStateSchema = type({
  'Attachment?': type(AttachmentSchema).and(
    type('unknown').describe(
      "The attachment status of the firewall's association with a single VPC subnet. For each configured subnet, Network Firewall creates the attachment by instantiating the firewall endpoint in the subnet so that it's ready to take traffic. This is part of the <a>FirewallStatus</a>.",
    ),
  ),
  'Config?': type(SyncStateConfigSchema).and(
    type('unknown').describe(
      'The configuration status of the firewall endpoint in a single VPC subnet. Network Firewall provides each endpoint with the rules that are configured in the firewall policy. Each time you add a subnet or modify the associated firewall policy, Network Firewall synchronizes the rules in the endpoint, so it can properly filter network traffic. This is part of the <a>FirewallStatus</a>.',
    ),
  ),
}).describe(
  '<p>The status of the firewall endpoint and firewall policy configuration for a single VPC subnet. </p> <p>For each VPC subnet that you associate with a firewall, Network Firewall does the following: </p> <ul> <li> <p>Instantiates a firewall endpoint in the subnet, ready to take traffic.</p> </li> <li> <p>Configures the endpoint with the current firewall policy settings, to provide the filtering behavior for the endpoint.</p> </li> </ul> <p>When you update a firewall, for example to add a subnet association or change a rule group in the firewall policy, the affected sync states reflect out-of-sync or not ready status until the changes are complete. </p>',
)

export type SyncState = typeof SyncStateSchema.infer

export const SyncStatesSchema = type({ '[string]': SyncStateSchema })

export type SyncStates = typeof SyncStatesSchema.infer

export const CIDRCountSchema = type('number.integer >= 0 & number.integer <= 1000000')

export type CIDRCount = typeof CIDRCountSchema.infer

export const IPSetMetadataSchema = type({
  'ResolvedCIDRCount?': type(CIDRCountSchema).and(
    type('unknown').describe(
      'Describes the total number of CIDR blocks currently in use by the IP set references in a firewall. To determine how many CIDR blocks are available for you to use in a firewall, you can call <code>AvailableCIDRCount</code>.',
    ),
  ),
}).describe('General information about the IP set.')

export type IPSetMetadata = typeof IPSetMetadataSchema.infer

export const IPSetMetadataMapSchema = type({ '[string]': IPSetMetadataSchema })

export type IPSetMetadataMap = typeof IPSetMetadataMapSchema.infer

export const CIDRSummarySchema = type({
  'AvailableCIDRCount?': type(CIDRCountSchema).and(
    type('unknown').describe(
      'The number of CIDR blocks available for use by the IP set references in a firewall.',
    ),
  ),
  'UtilizedCIDRCount?': type(CIDRCountSchema).and(
    type('unknown').describe(
      'The number of CIDR blocks used by the IP set references in a firewall.',
    ),
  ),
  'IPSetReferences?': type(IPSetMetadataMapSchema).and(
    type('unknown').describe('The list of the IP set references used by a firewall.'),
  ),
}).describe(
  'Summarizes the CIDR blocks used by the IP set references in a firewall. Network Firewall calculates the number of CIDRs by taking an aggregated count of all CIDRs used by the IP sets you are referencing.',
)

export type CIDRSummary = typeof CIDRSummarySchema.infer

export const CapacityUsageSummarySchema = type({
  'CIDRs?': type(CIDRSummarySchema).and(
    type('unknown').describe(
      'Describes the capacity usage of the CIDR blocks used by the IP set references in a firewall.',
    ),
  ),
}).describe(
  'The capacity usage summary of the resources used by the <a>ReferenceSets</a> in a firewall.',
)

export type CapacityUsageSummary = typeof CapacityUsageSummarySchema.infer

export const FirewallStatusSchema = type({
  Status: type(FirewallStatusValueSchema).and(
    type('unknown').describe(
      "The readiness of the configured firewall to handle network traffic across all of the Availability Zones where you've configured it. This setting is <code>READY</code> only when the <code>ConfigurationSyncStateSummary</code> value is <code>IN_SYNC</code> and the <code>Attachment</code> <code>Status</code> values for all of the configured subnets are <code>READY</code>. ",
    ),
  ),
  ConfigurationSyncStateSummary: type(ConfigurationSyncStateSchema).and(
    type('unknown').describe(
      "<p>The configuration sync state for the firewall. This summarizes the sync states reported in the <code>Config</code> settings for all of the Availability Zones where you have configured the firewall. </p> <p>When you create a firewall or update its configuration, for example by adding a rule group to its firewall policy, Network Firewall distributes the configuration changes to all zones where the firewall is in use. This summary indicates whether the configuration changes have been applied everywhere. </p> <p>This status must be <code>IN_SYNC</code> for the firewall to be ready for use, but it doesn't indicate that the firewall is ready. The <code>Status</code> setting indicates firewall readiness.</p>",
    ),
  ),
  'SyncStates?': type(SyncStatesSchema).and(
    type('unknown').describe(
      "The subnets that you've configured for use by the Network Firewall firewall. This contains one array element per Availability Zone where you've configured a subnet. These objects provide details of the information that is summarized in the <code>ConfigurationSyncStateSummary</code> and <code>Status</code>, broken down by zone and configuration object. ",
    ),
  ),
  'CapacityUsageSummary?': type(CapacityUsageSummarySchema).and(
    type('unknown').describe(
      "Describes the capacity usage of the resources contained in a firewall's reference sets. Network Firewall calclulates the capacity usage by taking an aggregated count of all of the resources used by all of the reference sets in a firewall.",
    ),
  ),
}).describe(
  'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
)

export type FirewallStatus = typeof FirewallStatusSchema.infer

export const CreateFirewallResponseSchema = type({
  'Firewall?': type(FirewallSchema).and(
    type('unknown').describe(
      'The configuration settings for the firewall. These settings include the firewall policy and the subnets in your VPC to use for the firewall endpoints. ',
    ),
  ),
  'FirewallStatus?': type(FirewallStatusSchema).and(
    type('unknown').describe(
      'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
    ),
  ),
})

export type CreateFirewallResponse = typeof CreateFirewallResponseSchema.infer

export const CreateFirewallRequestSchema = type({
  FirewallName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  FirewallPolicyArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the <a>FirewallPolicy</a> that you want to use for the firewall.',
    ),
  ),
  VpcId: type(VpcIdSchema).and(
    type('unknown').describe(
      "<p>The unique identifier of the VPC where Network Firewall should create the firewall. </p> <p>You can't change this setting after you create the firewall. </p>",
    ),
  ),
  SubnetMappings: type(SubnetMappingsSchema).and(
    type('unknown').describe(
      'The public subnets to use for your Network Firewall firewalls. Each subnet must belong to a different Availability Zone in the VPC. Network Firewall creates a firewall endpoint in each subnet. ',
    ),
  ),
  'DeleteProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
    ),
  ),
  'SubnetChangeProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
    ),
  ),
  'FirewallPolicyChangeProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the firewall.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key:value pairs to associate with the resource.'),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for encryption of your firewall resources.',
    ),
  ),
})

export type CreateFirewallRequest = typeof CreateFirewallRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ResourceStatusSchema = type("'ACTIVE' | 'DELETING'")

export type ResourceStatus = typeof ResourceStatusSchema.infer

export const RuleCapacitySchema = type('number.integer')

export type RuleCapacity = typeof RuleCapacitySchema.infer

export const NumberOfAssociationsSchema = type('number.integer')

export type NumberOfAssociations = typeof NumberOfAssociationsSchema.infer

export const LastUpdateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdateTime = typeof LastUpdateTimeSchema.infer

export const FirewallPolicyResponseSchema = type({
  FirewallPolicyName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
    ),
  ),
  FirewallPolicyArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <note> <p>If this response is for a create request that had <code>DryRun</code> set to <code>TRUE</code>, then this ARN is a placeholder that isn't attached to a valid resource.</p> </note>",
    ),
  ),
  FirewallPolicyId: type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier for the firewall policy. '),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the firewall policy.'),
  ),
  'FirewallPolicyStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      "The current status of the firewall policy. You can retrieve this for a firewall policy by calling <a>DescribeFirewallPolicy</a> and providing the firewall policy's name or ARN.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key:value pairs to associate with the resource.'),
  ),
  'ConsumedStatelessRuleCapacity?': type(RuleCapacitySchema).and(
    type('unknown').describe(
      "The number of capacity units currently consumed by the policy's stateless rules.",
    ),
  ),
  'ConsumedStatefulRuleCapacity?': type(RuleCapacitySchema).and(
    type('unknown').describe(
      "The number of capacity units currently consumed by the policy's stateful rules.",
    ),
  ),
  'NumberOfAssociations?': type(NumberOfAssociationsSchema).and(
    type('unknown').describe(
      'The number of firewalls that are associated with this firewall policy.',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your firewall policy.',
    ),
  ),
  'LastModifiedTime?': type(LastUpdateTimeSchema).and(
    type('unknown').describe('The last time that the firewall policy was changed.'),
  ),
}).describe(
  'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
)

export type FirewallPolicyResponse = typeof FirewallPolicyResponseSchema.infer

export const CreateFirewallPolicyResponseSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  FirewallPolicyResponse: type(FirewallPolicyResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
    ),
  ),
})

export type CreateFirewallPolicyResponse = typeof CreateFirewallPolicyResponseSchema.infer

export const PrioritySchema = type('number.integer >= 1 & number.integer <= 65535')

export type Priority = typeof PrioritySchema.infer

export const StatelessRuleGroupReferenceSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the stateless rule group.'),
  ),
  Priority: type(PrioritySchema).and(
    type('unknown').describe(
      'An integer setting that indicates the order in which to run the stateless rule groups in a single <a>FirewallPolicy</a>. Network Firewall applies each stateless rule group to a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy.',
    ),
  ),
}).describe(
  'Identifier for a single stateless rule group, used in a firewall policy to refer to the rule group. ',
)

export type StatelessRuleGroupReference = typeof StatelessRuleGroupReferenceSchema.infer

export const StatelessRuleGroupReferencesSchema = type(StatelessRuleGroupReferenceSchema).array()

export type StatelessRuleGroupReferences = typeof StatelessRuleGroupReferencesSchema.infer

export const StatelessActionsSchema = type(CollectionMemberStringSchema).array()

export type StatelessActions = typeof StatelessActionsSchema.infer

export const ActionNameSchema = type('string')
  .and(/^[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ActionName = typeof ActionNameSchema.infer

export const DimensionValueSchema = type('string')
  .and(/^[a-zA-Z0-9-_ ]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DimensionValue = typeof DimensionValueSchema.infer

export const DimensionSchema = type({
  Value: type(DimensionValueSchema).and(
    type('unknown').describe('The value to use in the custom metric dimension.'),
  ),
}).describe(
  '<p>The value to use in an Amazon CloudWatch custom metric dimension. This is used in the <code>PublishMetrics</code> <a>CustomAction</a>. A CloudWatch custom metric dimension is a name/value pair that\'s part of the identity of a metric. </p> <p>Network Firewall sets the dimension name to <code>CustomAction</code> and you provide the dimension value. </p> <p>For more information about CloudWatch custom metric dimensions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#usingDimensions">Publishing Custom Metrics</a> in the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
)

export type Dimension = typeof DimensionSchema.infer

export const DimensionsSchema = type(type(DimensionSchema).array()).and(type('unknown[] == 1'))

export type Dimensions = typeof DimensionsSchema.infer

export const PublishMetricActionSchema = type({
  Dimensions: type(DimensionsSchema).and(type('unknown').describe('<p/>')),
}).describe(
  'Stateless inspection criteria that publishes the specified metrics to Amazon CloudWatch for the matching packet. This setting defines a CloudWatch dimension value to be published.',
)

export type PublishMetricAction = typeof PublishMetricActionSchema.infer

export const ActionDefinitionSchema = type({
  'PublishMetricAction?': type(PublishMetricActionSchema).and(
    type('unknown').describe(
      '<p>Stateless inspection criteria that publishes the specified metrics to Amazon CloudWatch for the matching packet. This setting defines a CloudWatch dimension value to be published.</p> <p>You can pair this custom action with any of the standard stateless rule actions. For example, you could pair this in a rule action with the standard action that forwards the packet for stateful inspection. Then, when a packet matches the rule, Network Firewall publishes metrics for the packet and forwards it. </p>',
    ),
  ),
}).describe(
  'A custom action to use in stateless rule actions settings. This is used in <a>CustomAction</a>.',
)

export type ActionDefinition = typeof ActionDefinitionSchema.infer

export const CustomActionSchema = type({
  ActionName: type(ActionNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the custom action. You can't change the name of a custom action after you create it.",
    ),
  ),
  ActionDefinition: type(ActionDefinitionSchema).and(
    type('unknown').describe('The custom action associated with the action name.'),
  ),
}).describe(
  "<p>An optional, non-standard action to use for stateless packet handling. You can define this in addition to the standard action that you must specify. </p> <p>You define and name the custom actions that you want to be able to use, and then you reference them by name in your actions settings. </p> <p>You can use custom actions in the following places: </p> <ul> <li> <p>In a rule group's <a>StatelessRulesAndCustomActions</a> specification. The custom actions are available for use by name inside the <code>StatelessRulesAndCustomActions</code> where you define them. You can use them for your stateless rule actions to specify what to do with a packet that matches the rule's match attributes. </p> </li> <li> <p>In a <a>FirewallPolicy</a> specification, in <code>StatelessCustomActions</code>. The custom actions are available for use inside the policy where you define them. You can use them for the policy's default stateless actions settings to specify what to do with packets that don't match any of the policy's stateless rules. </p> </li> </ul>",
)

export type CustomAction = typeof CustomActionSchema.infer

export const CustomActionsSchema = type(CustomActionSchema).array()

export type CustomActions = typeof CustomActionsSchema.infer

export const OverrideActionSchema = type("'DROP_TO_ALERT'")

export type OverrideAction = typeof OverrideActionSchema.infer

export const StatefulRuleGroupOverrideSchema = type({
  'Action?': type(OverrideActionSchema).and(
    type('unknown').describe(
      'The action that changes the rule group from <code>DROP</code> to <code>ALERT</code>. This only applies to managed rule groups.',
    ),
  ),
}).describe(
  'The setting that allows the policy owner to change the behavior of the rule group within a policy. ',
)

export type StatefulRuleGroupOverride = typeof StatefulRuleGroupOverrideSchema.infer

export const StatefulRuleGroupReferenceSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the stateful rule group.'),
  ),
  'Priority?': type(PrioritySchema).and(
    type('unknown').describe(
      "<p>An integer setting that indicates the order in which to run the stateful rule groups in a single <a>FirewallPolicy</a>. This setting only applies to firewall policies that specify the <code>STRICT_ORDER</code> rule order in the stateful engine options settings.</p> <p>Network Firewall evalutes each stateful rule group against a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy.</p> <p>You can change the priority settings of your rule groups at any time. To make it easier to insert rule groups later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
    ),
  ),
  'Override?': type(StatefulRuleGroupOverrideSchema).and(
    type('unknown').describe(
      'The action that allows the policy owner to override the behavior of the rule group within a policy.',
    ),
  ),
}).describe(
  'Identifier for a single stateful rule group, used in a firewall policy to refer to a rule group. ',
)

export type StatefulRuleGroupReference = typeof StatefulRuleGroupReferenceSchema.infer

export const StatefulRuleGroupReferencesSchema = type(StatefulRuleGroupReferenceSchema).array()

export type StatefulRuleGroupReferences = typeof StatefulRuleGroupReferencesSchema.infer

export const StatefulActionsSchema = type(CollectionMemberStringSchema).array()

export type StatefulActions = typeof StatefulActionsSchema.infer

export const RuleOrderSchema = type("'DEFAULT_ACTION_ORDER' | 'STRICT_ORDER'")

export type RuleOrder = typeof RuleOrderSchema.infer

export const StreamExceptionPolicySchema = type("'DROP' | 'CONTINUE'")

export type StreamExceptionPolicy = typeof StreamExceptionPolicySchema.infer

export const StatefulEngineOptionsSchema = type({
  'RuleOrder?': type(RuleOrderSchema).and(
    type('unknown').describe(
      'Indicates how to manage the order of stateful rule evaluation for the policy. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>. ',
    ),
  ),
  'StreamExceptionPolicy?': type(StreamExceptionPolicySchema).and(
    type('unknown').describe(
      "<p>Configures how Network Firewall processes traffic when a network connection breaks midstream. Network connections can break due to disruptions in external networks or within the firewall itself.</p> <ul> <li> <p> <code>DROP</code> - Network Firewall fails closed and drops all subsequent traffic going to the firewall. This is the default behavior.</p> </li> <li> <p> <code>CONTINUE</code> - Network Firewall continues to apply rules to the subsequent traffic without context from traffic before the break. This impacts the behavior of rules that depend on this context. For example, if you have a stateful rule to <code>drop http</code> traffic, Network Firewall won't match the traffic for this rule because the service won't have the context from session initialization defining the application layer protocol as HTTP. However, this behavior is rule dependent—a TCP-layer rule using a <code>flow:stateless</code> rule would still match, as would the <code>aws:drop_strict</code> default action.</p> </li> </ul>",
    ),
  ),
}).describe(
  'Configuration settings for the handling of the stateful rule groups in a firewall policy. ',
)

export type StatefulEngineOptions = typeof StatefulEngineOptionsSchema.infer

export const FirewallPolicySchema = type({
  'StatelessRuleGroupReferences?': type(StatelessRuleGroupReferencesSchema).and(
    type('unknown').describe(
      'References to the stateless rule groups that are used in the policy. These define the matching criteria in stateless rules. ',
    ),
  ),
  StatelessDefaultActions: type(StatelessActionsSchema).and(
    type('unknown').describe(
      '<p>The actions to take on a packet if it doesn\'t match any of the stateless rules in the policy. If you want non-matching packets to be forwarded for stateful inspection, specify <code>aws:forward_to_sfe</code>. </p> <p>You must specify one of the standard actions: <code>aws:pass</code>, <code>aws:drop</code>, or <code>aws:forward_to_sfe</code>. In addition, you can specify custom actions that are compatible with your standard section choice.</p> <p>For example, you could specify <code>["aws:pass"]</code> or you could specify <code>["aws:pass", “customActionName”]</code>. For information about compatibility, see the custom action descriptions under <a>CustomAction</a>.</p>',
    ),
  ),
  StatelessFragmentDefaultActions: type(StatelessActionsSchema).and(
    type('unknown').describe(
      '<p>The actions to take on a fragmented UDP packet if it doesn\'t match any of the stateless rules in the policy. Network Firewall only manages UDP packet fragments and silently drops packet fragments for other protocols. If you want non-matching fragmented UDP packets to be forwarded for stateful inspection, specify <code>aws:forward_to_sfe</code>. </p> <p>You must specify one of the standard actions: <code>aws:pass</code>, <code>aws:drop</code>, or <code>aws:forward_to_sfe</code>. In addition, you can specify custom actions that are compatible with your standard section choice.</p> <p>For example, you could specify <code>["aws:pass"]</code> or you could specify <code>["aws:pass", “customActionName”]</code>. For information about compatibility, see the custom action descriptions under <a>CustomAction</a>.</p>',
    ),
  ),
  'StatelessCustomActions?': type(CustomActionsSchema).and(
    type('unknown').describe(
      "The custom action definitions that are available for use in the firewall policy's <code>StatelessDefaultActions</code> setting. You name each custom action that you define, and then you can use it by name in your default actions specifications.",
    ),
  ),
  'StatefulRuleGroupReferences?': type(StatefulRuleGroupReferencesSchema).and(
    type('unknown').describe(
      'References to the stateful rule groups that are used in the policy. These define the inspection criteria in stateful rules. ',
    ),
  ),
  'StatefulDefaultActions?': type(StatefulActionsSchema).and(
    type('unknown').describe(
      '<p>The default actions to take on a packet that doesn\'t match any stateful rules. The stateful default action is optional, and is only valid when using the strict rule order.</p> <p>Valid values of the stateful default action:</p> <ul> <li> <p>aws:drop_strict</p> </li> <li> <p>aws:drop_established</p> </li> <li> <p>aws:alert_strict</p> </li> <li> <p>aws:alert_established</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html#suricata-strict-rule-evaluation-order.html">Strict evaluation order</a> in the <i>Network Firewall Developer Guide</i>. </p>',
    ),
  ),
  'StatefulEngineOptions?': type(StatefulEngineOptionsSchema).and(
    type('unknown').describe(
      'Additional options governing how Network Firewall handles stateful rules. The stateful rule groups that you use in your policy must have stateful rule options settings that are compatible with these settings.',
    ),
  ),
  'TLSInspectionConfigurationArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the TLS inspection configuration.'),
  ),
}).describe(
  '<p>The firewall policy defines the behavior of a firewall using a collection of stateless and stateful rule groups and other settings. You can use one firewall policy for multiple firewalls. </p> <p>This, along with <a>FirewallPolicyResponse</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>.</p>',
)

export type FirewallPolicy = typeof FirewallPolicySchema.infer

export const CreateFirewallPolicyRequestSchema = type({
  FirewallPolicyName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
    ),
  ),
  FirewallPolicy: type(FirewallPolicySchema).and(
    type('unknown').describe('The rule groups and policy actions to use in the firewall policy.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the firewall policy.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key:value pairs to associate with the resource.'),
  ),
  'DryRun?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for encryption of your firewall policy resources.',
    ),
  ),
})

export type CreateFirewallPolicyRequest = typeof CreateFirewallPolicyRequestSchema.infer

export const RuleGroupTypeSchema = type("'STATELESS' | 'STATEFUL'")

export type RuleGroupType = typeof RuleGroupTypeSchema.infer

export const SourceMetadataSchema = type({
  'SourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the rule group that your own rule group is copied from.',
    ),
  ),
  'SourceUpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      'The update token of the Amazon Web Services managed rule group that your own rule group is copied from. To determine the update token for the managed rule group, call <a href="https://docs.aws.amazon.com/network-firewall/latest/APIReference/API_DescribeRuleGroup.html#networkfirewall-DescribeRuleGroup-response-UpdateToken">DescribeRuleGroup</a>.',
    ),
  ),
}).describe(
  'High-level information about the managed rule group that your own rule group is copied from. You can use the the metadata to track version updates made to the originating rule group. You can retrieve all objects for a rule group by calling <a href="https://docs.aws.amazon.com/network-firewall/latest/APIReference/API_DescribeRuleGroup.html">DescribeRuleGroup</a>.',
)

export type SourceMetadata = typeof SourceMetadataSchema.infer

export const RuleGroupResponseSchema = type({
  RuleGroupArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the rule group.</p> <note> <p>If this response is for a create request that had <code>DryRun</code> set to <code>TRUE</code>, then this ARN is a placeholder that isn't attached to a valid resource.</p> </note>",
    ),
  ),
  RuleGroupName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
    ),
  ),
  RuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier for the rule group. '),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the rule group. '),
  ),
  'Type?': type(RuleGroupTypeSchema).and(
    type('unknown').describe(
      'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. ',
    ),
  ),
  'Capacity?': type(RuleCapacitySchema).and(
    type('unknown').describe(
      '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p>',
    ),
  ),
  'RuleGroupStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('Detailed information about the current status of a rule group. '),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key:value pairs to associate with the resource.'),
  ),
  'ConsumedCapacity?': type(RuleCapacitySchema).and(
    type('unknown').describe(
      'The number of capacity units currently consumed by the rule group rules. ',
    ),
  ),
  'NumberOfAssociations?': type(NumberOfAssociationsSchema).and(
    type('unknown').describe('The number of firewall policies that use this rule group.'),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your rule group.',
    ),
  ),
  'SourceMetadata?': type(SourceMetadataSchema).and(
    type('unknown').describe(
      'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to track the version updates made to the originating rule group.',
    ),
  ),
  'SnsTopic?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) of the Amazon Simple Notification Service SNS topic that\'s used to record changes to the managed rule group. You can subscribe to the SNS topic to receive notifications when the managed rule group is modified, such as for new versions and for version expiration. For more information, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon Simple Notification Service Developer Guide.</a>.',
    ),
  ),
  'LastModifiedTime?': type(LastUpdateTimeSchema).and(
    type('unknown').describe('The last time that the rule group was changed.'),
  ),
}).describe(
  'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
)

export type RuleGroupResponse = typeof RuleGroupResponseSchema.infer

export const CreateRuleGroupResponseSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  RuleGroupResponse: type(RuleGroupResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
    ),
  ),
})

export type CreateRuleGroupResponse = typeof CreateRuleGroupResponseSchema.infer

export const VariableDefinitionSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type VariableDefinition = typeof VariableDefinitionSchema.infer

export const VariableDefinitionListSchema = type(VariableDefinitionSchema).array()

export type VariableDefinitionList = typeof VariableDefinitionListSchema.infer

export const IPSetSchema = type({
  Definition: type(VariableDefinitionListSchema).and(
    type('unknown').describe('The list of IP addresses and address ranges, in CIDR notation. '),
  ),
}).describe(
  'A list of IP addresses and address ranges, in CIDR notation. This is part of a <a>RuleVariables</a>. ',
)

export type IPSet = typeof IPSetSchema.infer

export const IPSetsSchema = type({ '[string]': IPSetSchema })

export type IPSets = typeof IPSetsSchema.infer

export const PortSetSchema = type({
  'Definition?': type(VariableDefinitionListSchema).and(
    type('unknown').describe('The set of port ranges. '),
  ),
}).describe('A set of port ranges for use in the rules in a rule group. ')

export type PortSet = typeof PortSetSchema.infer

export const PortSetsSchema = type({ '[string]': PortSetSchema })

export type PortSets = typeof PortSetsSchema.infer

export const RuleVariablesSchema = type({
  'IPSets?': type(IPSetsSchema).and(
    type('unknown').describe('A list of IP addresses and address ranges, in CIDR notation. '),
  ),
  'PortSets?': type(PortSetsSchema).and(type('unknown').describe('A list of port ranges. ')),
}).describe(
  'Settings that are available for use in the rules in the <a>RuleGroup</a> where this is defined. ',
)

export type RuleVariables = typeof RuleVariablesSchema.infer

export const IPSetReferenceSchema = type({
  'ReferenceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you are referencing in your rule group.',
    ),
  ),
}).describe(
  '<p>Configures one or more IP set references for a Suricata-compatible rule group. This is used in <a>CreateRuleGroup</a> or <a>UpdateRuleGroup</a>. An IP set reference is a rule variable that references resources that you create and manage in another Amazon Web Services service, such as an Amazon VPC prefix list. Network Firewall IP set references enable you to dynamically update the contents of your rules. When you create, update, or delete the resource you are referencing in your rule, Network Firewall automatically updates the rule\'s content with the changes. For more information about IP set references in Network Firewall, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/rule-groups-ip-set-references">Using IP set references</a> in the <i>Network Firewall Developer Guide</i>.</p> <p> Network Firewall currently supports <a href="https://docs.aws.amazon.com/vpc/latest/userguide/managed-prefix-lists.html">Amazon VPC prefix lists</a> and <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/rule-groups-ip-set-references.html#rule-groups-referencing-resource-groups">resource groups</a> in IP set references. </p>',
)

export type IPSetReference = typeof IPSetReferenceSchema.infer

export const IPSetReferenceMapSchema = type({ '[string]': IPSetReferenceSchema })

export type IPSetReferenceMap = typeof IPSetReferenceMapSchema.infer

export const ReferenceSetsSchema = type({
  'IPSetReferences?': type(IPSetReferenceMapSchema).and(
    type('unknown').describe('The list of IP set references.'),
  ),
}).describe('Contains a set of IP set references.')

export type ReferenceSets = typeof ReferenceSetsSchema.infer

export const RulesStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2000000 || ctx.mustBe('at most 2000000 characters'))

export type RulesString = typeof RulesStringSchema.infer

export const RuleTargetsSchema = type(CollectionMemberStringSchema).array()

export type RuleTargets = typeof RuleTargetsSchema.infer

export const TargetTypeSchema = type("'TLS_SNI' | 'HTTP_HOST'")

export type TargetType = typeof TargetTypeSchema.infer

export const TargetTypesSchema = type(TargetTypeSchema).array()

export type TargetTypes = typeof TargetTypesSchema.infer

export const GeneratedRulesTypeSchema = type("'ALLOWLIST' | 'DENYLIST'")

export type GeneratedRulesType = typeof GeneratedRulesTypeSchema.infer

export const RulesSourceListSchema = type({
  Targets: type(RuleTargetsSchema).and(
    type('unknown').describe(
      "<p>The domains that you want to inspect for in your traffic flows. Valid domain specifications are the following:</p> <ul> <li> <p>Explicit names. For example, <code>abc.example.com</code> matches only the domain <code>abc.example.com</code>.</p> </li> <li> <p>Names that use a domain wildcard, which you indicate with an initial '<code>.</code>'. For example,<code>.example.com</code> matches <code>example.com</code> and matches all subdomains of <code>example.com</code>, such as <code>abc.example.com</code> and <code>www.example.com</code>. </p> </li> </ul>",
    ),
  ),
  TargetTypes: type(TargetTypesSchema).and(
    type('unknown').describe(
      'The protocols you want to inspect. Specify <code>TLS_SNI</code> for <code>HTTPS</code>. Specify <code>HTTP_HOST</code> for <code>HTTP</code>. You can specify either or both. ',
    ),
  ),
  GeneratedRulesType: type(GeneratedRulesTypeSchema).and(
    type('unknown').describe(
      'Whether you want to allow or deny access to the domains in your target list.',
    ),
  ),
}).describe(
  '<p>Stateful inspection criteria for a domain list rule group. </p> <p>For HTTPS traffic, domain filtering is SNI-based. It uses the server name indicator extension of the TLS handshake.</p> <p>By default, Network Firewall domain list inspection only includes traffic coming from the VPC where you deploy the firewall. To inspect traffic from IP addresses outside of the deployment VPC, you set the <code>HOME_NET</code> rule variable to include the CIDR range of the deployment VPC plus the other CIDR ranges. For more information, see <a>RuleVariables</a> in this guide and <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html">Stateful domain list rule groups in Network Firewall</a> in the <i>Network Firewall Developer Guide</i>.</p>',
)

export type RulesSourceList = typeof RulesSourceListSchema.infer

export const StatefulActionSchema = type("'PASS' | 'DROP' | 'ALERT' | 'REJECT'")

export type StatefulAction = typeof StatefulActionSchema.infer

export const StatefulRuleProtocolSchema = type.enumerated(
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
)

export type StatefulRuleProtocol = typeof StatefulRuleProtocolSchema.infer

export const SourceSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Source = typeof SourceSchema.infer

export const PortSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Port = typeof PortSchema.infer

export const StatefulRuleDirectionSchema = type("'FORWARD' | 'ANY'")

export type StatefulRuleDirection = typeof StatefulRuleDirectionSchema.infer

export const DestinationSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Destination = typeof DestinationSchema.infer

export const HeaderSchema = type({
  Protocol: type(StatefulRuleProtocolSchema).and(
    type('unknown').describe(
      'The protocol to inspect for. To specify all, you can use <code>IP</code>, because all traffic on Amazon Web Services and on the internet is IP.',
    ),
  ),
  Source: type(SourceSchema).and(
    type('unknown').describe(
      '<p>The source IP address or address range to inspect for, in CIDR notation. To match with any address, specify <code>ANY</code>. </p> <p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
    ),
  ),
  SourcePort: type(PortSchema).and(
    type('unknown').describe(
      'The source port to inspect for. You can specify an individual port, for example <code>1994</code> and you can specify a port range, for example <code>1990:1994</code>. To match with any port, specify <code>ANY</code>. ',
    ),
  ),
  Direction: type(StatefulRuleDirectionSchema).and(
    type('unknown').describe(
      'The direction of traffic flow to inspect. If set to <code>ANY</code>, the inspection matches bidirectional traffic, both from the source to the destination and from the destination to the source. If set to <code>FORWARD</code>, the inspection only matches traffic going from the source to the destination. ',
    ),
  ),
  Destination: type(DestinationSchema).and(
    type('unknown').describe(
      '<p>The destination IP address or address range to inspect for, in CIDR notation. To match with any address, specify <code>ANY</code>. </p> <p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
    ),
  ),
  DestinationPort: type(PortSchema).and(
    type('unknown').describe(
      'The destination port to inspect for. You can specify an individual port, for example <code>1994</code> and you can specify a port range, for example <code>1990:1994</code>. To match with any port, specify <code>ANY</code>. ',
    ),
  ),
}).describe(
  'The basic rule criteria for Network Firewall to use to inspect packet headers in stateful traffic flow inspection. Traffic flows that match the criteria are a match for the corresponding <a>StatefulRule</a>. ',
)

export type Header = typeof HeaderSchema.infer

export const KeywordSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Keyword = typeof KeywordSchema.infer

export const SettingSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type Setting = typeof SettingSchema.infer

export const SettingsSchema = type(SettingSchema).array()

export type Settings = typeof SettingsSchema.infer

export const RuleOptionSchema = type({
  Keyword: type(KeywordSchema).and(type('unknown').describe('<p/>')),
  'Settings?': type(SettingsSchema).and(type('unknown').describe('<p/>')),
}).describe(
  'Additional settings for a stateful rule. This is part of the <a>StatefulRule</a> configuration.',
)

export type RuleOption = typeof RuleOptionSchema.infer

export const RuleOptionsSchema = type(RuleOptionSchema).array()

export type RuleOptions = typeof RuleOptionsSchema.infer

export const StatefulRuleSchema = type({
  Action: type(StatefulActionSchema).and(
    type('unknown').describe(
      "<p>Defines what Network Firewall should do with the packets in a traffic flow when the flow matches the stateful rule criteria. For all actions, Network Firewall performs the specified action and discontinues stateful inspection of the traffic flow. </p> <p>The actions for a stateful rule are defined as follows: </p> <ul> <li> <p> <b>PASS</b> - Permits the packets to go to the intended destination.</p> </li> <li> <p> <b>DROP</b> - Blocks the packets from going to the intended destination and sends an alert log message, if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>. </p> </li> <li> <p> <b>ALERT</b> - Permits the packets to go to the intended destination and sends an alert log message, if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>. </p> <p>You can use this action to test a rule that you intend to use to drop traffic. You can enable the rule with <code>ALERT</code> action, verify in the logs that the rule is filtering as you want, then change the action to <code>DROP</code>.</p> </li> <li> <p> <b>REJECT</b> - Drops TCP traffic that matches the conditions of the stateful rule, and sends a TCP reset packet back to sender of the packet. A TCP reset packet is a packet with no payload and a <code>RST</code> bit contained in the TCP header flags. Also sends an alert log mesage if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>.</p> <p> <code>REJECT</code> isn't currently available for use with IMAP and FTP protocols.</p> </li> </ul>",
    ),
  ),
  Header: type(HeaderSchema).and(
    type('unknown').describe(
      'The stateful inspection criteria for this rule, used to inspect traffic flows. ',
    ),
  ),
  RuleOptions: type(RuleOptionsSchema).and(
    type('unknown').describe(
      'Additional options for the rule. These are the Suricata <code>RuleOptions</code> settings.',
    ),
  ),
}).describe(
  'A single Suricata rules specification, for use in a stateful rule group. Use this option to specify a simple Suricata rule with protocol, source and destination, ports, direction, and rule options. For information about the Suricata <code>Rules</code> format, see <a href="https://suricata.readthedocs.iorules/intro.html#">Rules Format</a>. ',
)

export type StatefulRule = typeof StatefulRuleSchema.infer

export const StatefulRulesSchema = type(StatefulRuleSchema).array()

export type StatefulRules = typeof StatefulRulesSchema.infer

export const AddressDefinitionSchema = type('string')
  .and(/^([a-fA-F\d:\.]+($|\/\d{1,3}))$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AddressDefinition = typeof AddressDefinitionSchema.infer

export const AddressSchema = type({
  AddressDefinition: type(AddressDefinitionSchema).and(
    type('unknown').describe(
      '<p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
    ),
  ),
}).describe(
  'A single IP address specification. This is used in the <a>MatchAttributes</a> source and destination specifications.',
)

export type Address = typeof AddressSchema.infer

export const AddressesSchema = type(AddressSchema).array()

export type Addresses = typeof AddressesSchema.infer

export const PortRangeBoundSchema = type('number.integer >= 0 & number.integer <= 65535')

export type PortRangeBound = typeof PortRangeBoundSchema.infer

export const PortRangeSchema = type({
  FromPort: type(PortRangeBoundSchema).and(
    type('unknown').describe(
      'The lower limit of the port range. This must be less than or equal to the <code>ToPort</code> specification. ',
    ),
  ),
  ToPort: type(PortRangeBoundSchema).and(
    type('unknown').describe(
      'The upper limit of the port range. This must be greater than or equal to the <code>FromPort</code> specification. ',
    ),
  ),
}).describe(
  'A single port range specification. This is used for source and destination port ranges in the stateless rule <a>MatchAttributes</a>, <code>SourcePorts</code>, and <code>DestinationPorts</code> settings. ',
)

export type PortRange = typeof PortRangeSchema.infer

export const PortRangesSchema = type(PortRangeSchema).array()

export type PortRanges = typeof PortRangesSchema.infer

export const ProtocolNumberSchema = type('number.integer >= 0 & number.integer <= 255')

export type ProtocolNumber = typeof ProtocolNumberSchema.infer

export const ProtocolNumbersSchema = type(ProtocolNumberSchema).array()

export type ProtocolNumbers = typeof ProtocolNumbersSchema.infer

export const TCPFlagSchema = type("'FIN' | 'SYN' | 'RST' | 'PSH' | 'ACK' | 'URG' | 'ECE' | 'CWR'")

export type TCPFlag = typeof TCPFlagSchema.infer

export const FlagsSchema = type(TCPFlagSchema).array()

export type Flags = typeof FlagsSchema.infer

export const TCPFlagFieldSchema = type({
  Flags: type(FlagsSchema).and(
    type('unknown').describe(
      '<p>Used in conjunction with the <code>Masks</code> setting to define the flags that must be set and flags that must not be set in order for the packet to match. This setting can only specify values that are also specified in the <code>Masks</code> setting.</p> <p>For the flags that are specified in the masks setting, the following must be true for the packet to match: </p> <ul> <li> <p>The ones that are set in this flags setting must be set in the packet. </p> </li> <li> <p>The ones that are not set in this flags setting must also not be set in the packet. </p> </li> </ul>',
    ),
  ),
  'Masks?': type(FlagsSchema).and(
    type('unknown').describe(
      'The set of flags to consider in the inspection. To inspect all flags in the valid values list, leave this with no setting.',
    ),
  ),
}).describe(
  'TCP flags and masks to inspect packets for, used in stateless rules <a>MatchAttributes</a> settings.',
)

export type TCPFlagField = typeof TCPFlagFieldSchema.infer

export const TCPFlagsSchema = type(TCPFlagFieldSchema).array()

export type TCPFlags = typeof TCPFlagsSchema.infer

export const MatchAttributesSchema = type({
  'Sources?': type(AddressesSchema).and(
    type('unknown').describe(
      'The source IP addresses and address ranges to inspect for, in CIDR notation. If not specified, this matches with any source address. ',
    ),
  ),
  'Destinations?': type(AddressesSchema).and(
    type('unknown').describe(
      'The destination IP addresses and address ranges to inspect for, in CIDR notation. If not specified, this matches with any destination address. ',
    ),
  ),
  'SourcePorts?': type(PortRangesSchema).and(
    type('unknown').describe(
      '<p>The source ports to inspect for. If not specified, this matches with any source port. This setting is only used for protocols 6 (TCP) and 17 (UDP). </p> <p>You can specify individual ports, for example <code>1994</code> and you can specify port ranges, for example <code>1990:1994</code>. </p>',
    ),
  ),
  'DestinationPorts?': type(PortRangesSchema).and(
    type('unknown').describe(
      '<p>The destination ports to inspect for. If not specified, this matches with any destination port. This setting is only used for protocols 6 (TCP) and 17 (UDP). </p> <p>You can specify individual ports, for example <code>1994</code> and you can specify port ranges, for example <code>1990:1994</code>. </p>',
    ),
  ),
  'Protocols?': type(ProtocolNumbersSchema).and(
    type('unknown').describe(
      "The protocols to inspect for, specified using each protocol's assigned internet protocol number (IANA). If not specified, this matches with any protocol. ",
    ),
  ),
  'TCPFlags?': type(TCPFlagsSchema).and(
    type('unknown').describe(
      'The TCP flags and masks to inspect for. If not specified, this matches with any settings. This setting is only used for protocol 6 (TCP).',
    ),
  ),
}).describe(
  'Criteria for Network Firewall to use to inspect an individual packet in stateless rule inspection. Each match attributes set can include one or more items such as IP address, CIDR range, port number, protocol, and TCP flags. ',
)

export type MatchAttributes = typeof MatchAttributesSchema.infer

export const RuleDefinitionSchema = type({
  MatchAttributes: type(MatchAttributesSchema).and(
    type('unknown').describe(
      'Criteria for Network Firewall to use to inspect an individual packet in stateless rule inspection. Each match attributes set can include one or more items such as IP address, CIDR range, port number, protocol, and TCP flags. ',
    ),
  ),
  Actions: type(StatelessActionsSchema).and(
    type('unknown').describe(
      "<p>The actions to take on a packet that matches one of the stateless rule definition's match attributes. You must specify a standard action and you can add custom actions. </p> <note> <p>Network Firewall only forwards a packet for stateful rule inspection if you specify <code>aws:forward_to_sfe</code> for a rule that the packet matches, or if the packet doesn't match any stateless rule and you specify <code>aws:forward_to_sfe</code> for the <code>StatelessDefaultActions</code> setting for the <a>FirewallPolicy</a>.</p> </note> <p>For every rule, you must specify exactly one of the following standard actions. </p> <ul> <li> <p> <b>aws:pass</b> - Discontinues all inspection of the packet and permits it to go to its intended destination.</p> </li> <li> <p> <b>aws:drop</b> - Discontinues all inspection of the packet and blocks it from going to its intended destination.</p> </li> <li> <p> <b>aws:forward_to_sfe</b> - Discontinues stateless inspection of the packet and forwards it to the stateful rule engine for inspection. </p> </li> </ul> <p>Additionally, you can specify a custom action. To do this, you define a custom action by name and type, then provide the name you've assigned to the action in this <code>Actions</code> setting. For information about the options, see <a>CustomAction</a>. </p> <p>To provide more than one action in this setting, separate the settings with a comma. For example, if you have a custom <code>PublishMetrics</code> action that you've named <code>MyMetricsAction</code>, then you could specify the standard action <code>aws:pass</code> and the custom action with <code>[“aws:pass”, “MyMetricsAction”]</code>. </p>",
    ),
  ),
}).describe(
  "The inspection criteria and action for a single stateless rule. Network Firewall inspects each packet for the specified matching criteria. When a packet matches the criteria, Network Firewall performs the rule's actions on the packet.",
)

export type RuleDefinition = typeof RuleDefinitionSchema.infer

export const StatelessRuleSchema = type({
  RuleDefinition: type(RuleDefinitionSchema).and(
    type('unknown').describe(
      'Defines the stateless 5-tuple packet inspection criteria and the action to take on a packet that matches the criteria. ',
    ),
  ),
  Priority: type(PrioritySchema).and(
    type('unknown').describe(
      "<p>Indicates the order in which to run this rule relative to all of the rules that are defined for a stateless rule group. Network Firewall evaluates the rules in a rule group starting with the lowest priority setting. You must ensure that the priority settings are unique for the rule group. </p> <p>Each stateless rule group uses exactly one <code>StatelessRulesAndCustomActions</code> object, and each <code>StatelessRulesAndCustomActions</code> contains exactly one <code>StatelessRules</code> object. To ensure unique priority settings for your rule groups, set unique priorities for the stateless rules that you define inside any single <code>StatelessRules</code> object.</p> <p>You can change the priority settings of your rules at any time. To make it easier to insert rules later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
    ),
  ),
}).describe('A single stateless rule. This is used in <a>StatelessRulesAndCustomActions</a>.')

export type StatelessRule = typeof StatelessRuleSchema.infer

export const StatelessRulesSchema = type(StatelessRuleSchema).array()

export type StatelessRules = typeof StatelessRulesSchema.infer

export const StatelessRulesAndCustomActionsSchema = type({
  StatelessRules: type(StatelessRulesSchema).and(
    type('unknown').describe(
      'Defines the set of stateless rules for use in a stateless rule group. ',
    ),
  ),
  'CustomActions?': type(CustomActionsSchema).and(
    type('unknown').describe(
      'Defines an array of individual custom action definitions that are available for use by the stateless rules in this <code>StatelessRulesAndCustomActions</code> specification. You name each custom action that you define, and then you can use it by name in your <a>StatelessRule</a> <a>RuleDefinition</a> <code>Actions</code> specification.',
    ),
  ),
}).describe(
  'Stateless inspection criteria. Each stateless rule group uses exactly one of these data types to define its stateless rules. ',
)

export type StatelessRulesAndCustomActions = typeof StatelessRulesAndCustomActionsSchema.infer

export const RulesSourceSchema = type({
  'RulesString?': type(RulesStringSchema).and(
    type('unknown').describe(
      "<p>Stateful inspection criteria, provided in Suricata compatible intrusion prevention system (IPS) rules. Suricata is an open-source network IPS that includes a standard rule-based language for network traffic inspection.</p> <p>These rules contain the inspection criteria and the action to take for traffic that matches the criteria, so this type of rule group doesn't have a separate action setting.</p>",
    ),
  ),
  'RulesSourceList?': type(RulesSourceListSchema).and(
    type('unknown').describe('Stateful inspection criteria for a domain list rule group. '),
  ),
  'StatefulRules?': type(StatefulRulesSchema).and(
    type('unknown').describe(
      'An array of individual stateful rules inspection criteria to be used together in a stateful rule group. Use this option to specify simple Suricata rules with protocol, source and destination, ports, direction, and rule options. For information about the Suricata <code>Rules</code> format, see <a href="https://suricata.readthedocs.iorules/intro.html#">Rules Format</a>. ',
    ),
  ),
  'StatelessRulesAndCustomActions?': type(StatelessRulesAndCustomActionsSchema).and(
    type('unknown').describe(
      'Stateless inspection criteria to be used in a stateless rule group. ',
    ),
  ),
}).describe(
  'The stateless or stateful rules definitions for use in a single rule group. Each rule group requires a single <code>RulesSource</code>. You can use an instance of this for either stateless rules or stateful rules. ',
)

export type RulesSource = typeof RulesSourceSchema.infer

export const StatefulRuleOptionsSchema = type({
  'RuleOrder?': type(RuleOrderSchema).and(
    type('unknown').describe(
      'Indicates how to manage the order of the rule evaluation for the rule group. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>. ',
    ),
  ),
}).describe(
  'Additional options governing how Network Firewall handles the rule group. You can only use these for stateful rule groups.',
)

export type StatefulRuleOptions = typeof StatefulRuleOptionsSchema.infer

export const RuleGroupSchema = type({
  'RuleVariables?': type(RuleVariablesSchema).and(
    type('unknown').describe(
      'Settings that are available for use in the rules in the rule group. You can only use these for stateful rule groups. ',
    ),
  ),
  'ReferenceSets?': type(ReferenceSetsSchema).and(
    type('unknown').describe("The list of a rule group's reference sets."),
  ),
  RulesSource: type(RulesSourceSchema).and(
    type('unknown').describe('The stateful rules or stateless rules for the rule group. '),
  ),
  'StatefulRuleOptions?': type(StatefulRuleOptionsSchema).and(
    type('unknown').describe(
      'Additional options governing how Network Firewall handles stateful rules. The policies where you use your stateful rule group must have stateful rule options settings that are compatible with these settings.',
    ),
  ),
}).describe(
  '<p>The object that defines the rules in a rule group. This, along with <a>RuleGroupResponse</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. </p> <p>Network Firewall uses a rule group to inspect and control network traffic. You define stateless rule groups to inspect individual packets and you define stateful rule groups to inspect packets in the context of their traffic flow. </p> <p>To use a rule group, you include it by reference in an Network Firewall firewall policy, then you use the policy in a firewall. You can reference a rule group from more than one firewall policy, and you can use a firewall policy in more than one firewall. </p>',
)

export type RuleGroup = typeof RuleGroupSchema.infer

export const CreateRuleGroupRequestSchema = type({
  RuleGroupName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
    ),
  ),
  'RuleGroup?': type(RuleGroupSchema).and(
    type('unknown').describe(
      '<p>An object that defines the rule group rules. </p> <note> <p>You must provide either this rule group setting or a <code>Rules</code> setting, but not both. </p> </note>',
    ),
  ),
  'Rules?': type(RulesStringSchema).and(
    type('unknown').describe(
      '<p>A string containing stateful rule group rules specifications in Suricata flat format, with one rule per line. Use this to import your existing Suricata compatible rule groups. </p> <note> <p>You must provide either this rules setting or a populated <code>RuleGroup</code> setting, but not both. </p> </note> <p>You can provide your rule group specification in Suricata flat format through this setting when you create or update your rule group. The call response returns a <a>RuleGroup</a> object that Network Firewall has populated from your string. </p>',
    ),
  ),
  Type: type(RuleGroupTypeSchema).and(
    type('unknown').describe(
      'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. ',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the rule group. '),
  ),
  Capacity: type(RuleCapacitySchema).and(
    type('unknown').describe(
      '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p> <note> <p>You can\'t change or exceed this capacity when you update the rule group, so leave room for your rule group to grow. </p> </note> <p> <b>Capacity for a stateless rule group</b> </p> <p>For a stateless rule group, the capacity required is the sum of the capacity requirements of the individual rules that you expect to have in the rule group. </p> <p>To calculate the capacity requirement of a single rule, multiply the capacity requirement values of each of the rule\'s match settings:</p> <ul> <li> <p>A match setting with no criteria specified has a value of 1. </p> </li> <li> <p>A match setting with <code>Any</code> specified has a value of 1. </p> </li> <li> <p>All other match settings have a value equal to the number of elements provided in the setting. For example, a protocol setting ["UDP"] and a source setting ["10.0.0.0/24"] each have a value of 1. A protocol setting ["UDP","TCP"] has a value of 2. A source setting ["10.0.0.0/24","10.0.0.1/24","10.0.0.2/24"] has a value of 3. </p> </li> </ul> <p>A rule with no criteria specified in any of its match settings has a capacity requirement of 1. A rule with protocol setting ["UDP","TCP"], source setting ["10.0.0.0/24","10.0.0.1/24","10.0.0.2/24"], and a single specification or no specification for each of the other match settings has a capacity requirement of 6. </p> <p> <b>Capacity for a stateful rule group</b> </p> <p>For a stateful rule group, the minimum capacity required is the number of individual rules that you expect to have in the rule group. </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key:value pairs to associate with the resource.'),
  ),
  'DryRun?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for encryption of your rule group resources.',
    ),
  ),
  'SourceMetadata?': type(SourceMetadataSchema).and(
    type('unknown').describe(
      'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to keep track of updates made to the originating rule group.',
    ),
  ),
})

export type CreateRuleGroupRequest = typeof CreateRuleGroupRequestSchema.infer

export const StatusReasonSchema = type('string')
  .and(/^[a-zA-Z0-9- ]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StatusReason = typeof StatusReasonSchema.infer

export const TlsCertificateDataSchema = type({
  'CertificateArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the certificate.'),
  ),
  'CertificateSerial?': type(CollectionMemberStringSchema).and(
    type('unknown').describe('The serial number of the certificate.'),
  ),
  'Status?': type(CollectionMemberStringSchema).and(
    type('unknown').describe('The status of the certificate.'),
  ),
  'StatusMessage?': type(StatusReasonSchema).and(
    type('unknown').describe(
      'Contains details about the certificate status, including information about certificate errors.',
    ),
  ),
}).describe('Contains metadata about an Certificate Manager certificate.')

export type TlsCertificateData = typeof TlsCertificateDataSchema.infer

export const CertificatesSchema = type(TlsCertificateDataSchema).array()

export type Certificates = typeof CertificatesSchema.infer

export const TLSInspectionConfigurationResponseSchema = type({
  TLSInspectionConfigurationArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the TLS inspection configuration.'),
  ),
  TLSInspectionConfigurationName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
    ),
  ),
  TLSInspectionConfigurationId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the TLS inspection configuration. This ID is returned in the responses to create and list commands. You provide it to operations such as update and delete.',
    ),
  ),
  'TLSInspectionConfigurationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      'Detailed information about the current status of a <a>TLSInspectionConfiguration</a>. You can retrieve this for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a> and providing the TLS inspection configuration name and ARN.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the TLS inspection configuration. '),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key:value pairs to associate with the resource.'),
  ),
  'LastModifiedTime?': type(LastUpdateTimeSchema).and(
    type('unknown').describe('The last time that the TLS inspection configuration was changed.'),
  ),
  'NumberOfAssociations?': type(NumberOfAssociationsSchema).and(
    type('unknown').describe(
      'The number of firewall policies that use this TLS inspection configuration.',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your TLS inspection configuration.',
    ),
  ),
  'Certificates?': type(CertificatesSchema).and(
    type('unknown').describe(
      'A list of the certificates associated with the TLS inspection configuration.',
    ),
  ),
}).describe(
  'The high-level properties of a TLS inspection configuration. This, along with the <code>TLSInspectionConfiguration</code>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <code>DescribeTLSInspectionConfiguration</code>.',
)

export type TLSInspectionConfigurationResponse =
  typeof TLSInspectionConfigurationResponseSchema.infer

export const CreateTLSInspectionConfigurationResponseSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  TLSInspectionConfigurationResponse: type(TLSInspectionConfigurationResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
    ),
  ),
})

export type CreateTLSInspectionConfigurationResponse =
  typeof CreateTLSInspectionConfigurationResponseSchema.infer

export const ServerCertificateSchema = type({
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Certificate Manager SSL/TLS server certificate.',
    ),
  ),
}).describe(
  'Any Certificate Manager Secure Sockets Layer/Transport Layer Security (SSL/TLS) server certificate that\'s associated with a <a>ServerCertificateConfiguration</a> used in a <a>TLSInspectionConfiguration</a>. You must request or import a SSL/TLS certificate into ACM for each domain Network Firewall needs to decrypt and inspect. Network Firewall uses the SSL/TLS certificates to decrypt specified inbound SSL/TLS traffic going to your firewall. For information about working with certificates in Certificate Manager, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate </a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates</a> in the <i>Certificate Manager User Guide</i>.',
)

export type ServerCertificate = typeof ServerCertificateSchema.infer

export const ServerCertificatesSchema = type(ServerCertificateSchema).array()

export type ServerCertificates = typeof ServerCertificatesSchema.infer

export const ServerCertificateScopeSchema = type({
  'Sources?': type(AddressesSchema).and(
    type('unknown').describe(
      'The source IP addresses and address ranges to decrypt for inspection, in CIDR notation. If not specified, this matches with any source address.',
    ),
  ),
  'Destinations?': type(AddressesSchema).and(
    type('unknown').describe(
      'The destination IP addresses and address ranges to decrypt for inspection, in CIDR notation. If not specified, this matches with any destination address.',
    ),
  ),
  'SourcePorts?': type(PortRangesSchema).and(
    type('unknown').describe(
      '<p>The source ports to decrypt for inspection, in Transmission Control Protocol (TCP) format. If not specified, this matches with any source port.</p> <p>You can specify individual ports, for example <code>1994</code>, and you can specify port ranges, such as <code>1990:1994</code>.</p>',
    ),
  ),
  'DestinationPorts?': type(PortRangesSchema).and(
    type('unknown').describe(
      '<p>The destination ports to decrypt for inspection, in Transmission Control Protocol (TCP) format. If not specified, this matches with any destination port.</p> <p>You can specify individual ports, for example <code>1994</code>, and you can specify port ranges, such as <code>1990:1994</code>.</p>',
    ),
  ),
  'Protocols?': type(ProtocolNumbersSchema).and(
    type('unknown').describe(
      "The protocols to decrypt for inspection, specified using each protocol's assigned internet protocol number (IANA). Network Firewall currently supports only TCP.",
    ),
  ),
}).describe(
  'Settings that define the Secure Sockets Layer/Transport Layer Security (SSL/TLS) traffic that Network Firewall should decrypt for inspection by the stateful rule engine.',
)

export type ServerCertificateScope = typeof ServerCertificateScopeSchema.infer

export const ServerCertificateScopesSchema = type(ServerCertificateScopeSchema).array()

export type ServerCertificateScopes = typeof ServerCertificateScopesSchema.infer

export const ServerCertificateConfigurationSchema = type({
  'ServerCertificates?': type(ServerCertificatesSchema).and(
    type('unknown').describe(
      "The list of a server certificate configuration's Certificate Manager SSL/TLS certificates.",
    ),
  ),
  'Scopes?': type(ServerCertificateScopesSchema).and(
    type('unknown').describe("A list of a server certificate configuration's scopes."),
  ),
}).describe(
  '<p>Configures the associated Certificate Manager Secure Sockets Layer/Transport Layer Security (SSL/TLS) server certificates and scope settings Network Firewall uses to decrypt traffic in a <a>TLSInspectionConfiguration</a>. For information about working with SSL/TLS certificates for TLS inspection, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-certificate-requirements.html"> Requirements for using SSL/TLS server certficiates with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p> <note> <p>If a server certificate that\'s associated with your <a>TLSInspectionConfiguration</a> is revoked, deleted, or expired it can result in client-side TLS errors.</p> </note>',
)

export type ServerCertificateConfiguration = typeof ServerCertificateConfigurationSchema.infer

export const ServerCertificateConfigurationsSchema = type(
  ServerCertificateConfigurationSchema,
).array()

export type ServerCertificateConfigurations = typeof ServerCertificateConfigurationsSchema.infer

export const TLSInspectionConfigurationSchema = type({
  'ServerCertificateConfigurations?': type(ServerCertificateConfigurationsSchema).and(
    type('unknown').describe(
      'Lists the server certificate configurations that are associated with the TLS configuration.',
    ),
  ),
}).describe(
  '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
)

export type TLSInspectionConfiguration = typeof TLSInspectionConfigurationSchema.infer

export const CreateTLSInspectionConfigurationRequestSchema = type({
  TLSInspectionConfigurationName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
    ),
  ),
  TLSInspectionConfiguration: type(TLSInspectionConfigurationSchema).and(
    type('unknown').describe(
      '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the TLS inspection configuration. '),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key:value pairs to associate with the resource.'),
  ),
  'EncryptionConfiguration?': EncryptionConfigurationSchema,
})

export type CreateTLSInspectionConfigurationRequest =
  typeof CreateTLSInspectionConfigurationRequestSchema.infer

export const DeleteFirewallResponseSchema = type({
  'Firewall?': FirewallSchema,
  'FirewallStatus?': FirewallStatusSchema,
})

export type DeleteFirewallResponse = typeof DeleteFirewallResponseSchema.infer

export const DeleteFirewallRequestSchema = type({
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
})

export type DeleteFirewallRequest = typeof DeleteFirewallRequestSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown')

export type UnsupportedOperationException = typeof UnsupportedOperationExceptionSchema.infer

export const DeleteFirewallPolicyResponseSchema = type({
  FirewallPolicyResponse: type(FirewallPolicyResponseSchema).and(
    type('unknown').describe(
      'The object containing the definition of the <a>FirewallPolicyResponse</a> that you asked to delete. ',
    ),
  ),
})

export type DeleteFirewallPolicyResponse = typeof DeleteFirewallPolicyResponseSchema.infer

export const DeleteFirewallPolicyRequestSchema = type({
  'FirewallPolicyName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'FirewallPolicyArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
})

export type DeleteFirewallPolicyRequest = typeof DeleteFirewallPolicyRequestSchema.infer

export const DeleteResourcePolicyResponseSchema = type({})

export type DeleteResourcePolicyResponse = typeof DeleteResourcePolicyResponseSchema.infer

export const DeleteResourcePolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the rule group or firewall policy whose resource policy you want to delete. ',
    ),
  ),
})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const InvalidResourcePolicyExceptionSchema = type('unknown')

export type InvalidResourcePolicyException = typeof InvalidResourcePolicyExceptionSchema.infer

export const DeleteRuleGroupResponseSchema = type({
  RuleGroupResponse: type(RuleGroupResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
    ),
  ),
})

export type DeleteRuleGroupResponse = typeof DeleteRuleGroupResponseSchema.infer

export const DeleteRuleGroupRequestSchema = type({
  'RuleGroupName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'RuleGroupArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'Type?': type(RuleGroupTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
    ),
  ),
})

export type DeleteRuleGroupRequest = typeof DeleteRuleGroupRequestSchema.infer

export const DeleteTLSInspectionConfigurationResponseSchema = type({
  TLSInspectionConfigurationResponse: type(TLSInspectionConfigurationResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
    ),
  ),
})

export type DeleteTLSInspectionConfigurationResponse =
  typeof DeleteTLSInspectionConfigurationResponseSchema.infer

export const DeleteTLSInspectionConfigurationRequestSchema = type({
  'TLSInspectionConfigurationArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the TLS inspection configuration.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'TLSInspectionConfigurationName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
})

export type DeleteTLSInspectionConfigurationRequest =
  typeof DeleteTLSInspectionConfigurationRequestSchema.infer

export const DescribeFirewallResponseSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'Firewall?': type(FirewallSchema).and(
    type('unknown').describe(
      'The configuration settings for the firewall. These settings include the firewall policy and the subnets in your VPC to use for the firewall endpoints. ',
    ),
  ),
  'FirewallStatus?': type(FirewallStatusSchema).and(
    type('unknown').describe(
      'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
    ),
  ),
})

export type DescribeFirewallResponse = typeof DescribeFirewallResponseSchema.infer

export const DescribeFirewallRequestSchema = type({
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
})

export type DescribeFirewallRequest = typeof DescribeFirewallRequestSchema.infer

export const DescribeFirewallPolicyResponseSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  FirewallPolicyResponse: type(FirewallPolicyResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
    ),
  ),
  'FirewallPolicy?': type(FirewallPolicySchema).and(
    type('unknown').describe('The policy for the specified firewall policy. '),
  ),
})

export type DescribeFirewallPolicyResponse = typeof DescribeFirewallPolicyResponseSchema.infer

export const DescribeFirewallPolicyRequestSchema = type({
  'FirewallPolicyName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'FirewallPolicyArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
})

export type DescribeFirewallPolicyRequest = typeof DescribeFirewallPolicyRequestSchema.infer

export const LogTypeSchema = type("'ALERT' | 'FLOW'")

export type LogType = typeof LogTypeSchema.infer

export const LogDestinationTypeSchema = type("'S3' | 'CloudWatchLogs' | 'KinesisDataFirehose'")

export type LogDestinationType = typeof LogDestinationTypeSchema.infer

export const HashMapValueSchema = type('string')
  .and(/[\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HashMapValue = typeof HashMapValueSchema.infer

export const LogDestinationMapSchema = type({ '[string]': HashMapValueSchema })

export type LogDestinationMap = typeof LogDestinationMapSchema.infer

export const LogDestinationConfigSchema = type({
  LogType: type(LogTypeSchema).and(
    type('unknown').describe(
      'The type of log to send. Alert logs report traffic that matches a <a>StatefulRule</a> with an action setting that sends an alert log message. Flow logs are standard network traffic flow logs. ',
    ),
  ),
  LogDestinationType: type(LogDestinationTypeSchema).and(
    type('unknown').describe(
      'The type of storage destination to send these logs to. You can send logs to an Amazon S3 bucket, a CloudWatch log group, or a Kinesis Data Firehose delivery stream.',
    ),
  ),
  LogDestination: type(LogDestinationMapSchema).and(
    type('unknown').describe(
      '<p>The named location for the logs, provided in a key:value mapping that is specific to the chosen destination type. </p> <ul> <li> <p>For an Amazon S3 bucket, provide the name of the bucket, with key <code>bucketName</code>, and optionally provide a prefix, with key <code>prefix</code>. The following example specifies an Amazon S3 bucket named <code>DOC-EXAMPLE-BUCKET</code> and the prefix <code>alerts</code>: </p> <p> <code>"LogDestination": { "bucketName": "DOC-EXAMPLE-BUCKET", "prefix": "alerts" }</code> </p> </li> <li> <p>For a CloudWatch log group, provide the name of the CloudWatch log group, with key <code>logGroup</code>. The following example specifies a log group named <code>alert-log-group</code>: </p> <p> <code>"LogDestination": { "logGroup": "alert-log-group" }</code> </p> </li> <li> <p>For a Kinesis Data Firehose delivery stream, provide the name of the delivery stream, with key <code>deliveryStream</code>. The following example specifies a delivery stream named <code>alert-delivery-stream</code>: </p> <p> <code>"LogDestination": { "deliveryStream": "alert-delivery-stream" }</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Defines where Network Firewall sends logs for the firewall for one log type. This is used in <a>LoggingConfiguration</a>. You can send each type of log to an Amazon S3 bucket, a CloudWatch log group, or a Kinesis Data Firehose delivery stream.</p> <p>Network Firewall generates logs for stateful rule groups. You can save alert and flow log types. The stateful rules engine records flow logs for all network traffic that it receives. It records alert logs for traffic that matches stateful rules that have the rule action set to <code>DROP</code> or <code>ALERT</code>. </p>',
)

export type LogDestinationConfig = typeof LogDestinationConfigSchema.infer

export const LogDestinationConfigsSchema = type(LogDestinationConfigSchema).array()

export type LogDestinationConfigs = typeof LogDestinationConfigsSchema.infer

export const LoggingConfigurationSchema = type({
  LogDestinationConfigs: type(LogDestinationConfigsSchema).and(
    type('unknown').describe(
      'Defines the logging destinations for the logs for a firewall. Network Firewall generates logs for stateful rule groups. ',
    ),
  ),
}).describe('Defines how Network Firewall performs logging for a <a>Firewall</a>. ')

export type LoggingConfiguration = typeof LoggingConfigurationSchema.infer

export const DescribeLoggingConfigurationResponseSchema = type({
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'LoggingConfiguration?': LoggingConfigurationSchema,
})

export type DescribeLoggingConfigurationResponse =
  typeof DescribeLoggingConfigurationResponseSchema.infer

export const DescribeLoggingConfigurationRequestSchema = type({
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
})

export type DescribeLoggingConfigurationRequest =
  typeof DescribeLoggingConfigurationRequestSchema.infer

export const PolicyStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 395000 || ctx.mustBe('at most 395000 characters'))

export type PolicyString = typeof PolicyStringSchema.infer

export const DescribeResourcePolicyResponseSchema = type({
  'Policy?': type(PolicyStringSchema).and(
    type('unknown').describe('The IAM policy for the resource. '),
  ),
})

export type DescribeResourcePolicyResponse = typeof DescribeResourcePolicyResponseSchema.infer

export const DescribeResourcePolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the rule group or firewall policy whose resource policy you want to retrieve. ',
    ),
  ),
})

export type DescribeResourcePolicyRequest = typeof DescribeResourcePolicyRequestSchema.infer

export const DescribeRuleGroupResponseSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'RuleGroup?': type(RuleGroupSchema).and(
    type('unknown').describe(
      '<p>The object that defines the rules in a rule group. This, along with <a>RuleGroupResponse</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. </p> <p>Network Firewall uses a rule group to inspect and control network traffic. You define stateless rule groups to inspect individual packets and you define stateful rule groups to inspect packets in the context of their traffic flow. </p> <p>To use a rule group, you include it by reference in an Network Firewall firewall policy, then you use the policy in a firewall. You can reference a rule group from more than one firewall policy, and you can use a firewall policy in more than one firewall. </p>',
    ),
  ),
  RuleGroupResponse: type(RuleGroupResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
    ),
  ),
})

export type DescribeRuleGroupResponse = typeof DescribeRuleGroupResponseSchema.infer

export const DescribeRuleGroupRequestSchema = type({
  'RuleGroupName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'RuleGroupArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'Type?': type(RuleGroupTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
    ),
  ),
})

export type DescribeRuleGroupRequest = typeof DescribeRuleGroupRequestSchema.infer

export const DescribeRuleGroupMetadataResponseSchema = type({
  RuleGroupArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  RuleGroupName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Returns the metadata objects for the specified rule group. '),
  ),
  'Type?': type(RuleGroupTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
    ),
  ),
  'Capacity?': type(RuleCapacitySchema).and(
    type('unknown').describe(
      '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p>',
    ),
  ),
  'StatefulRuleOptions?': StatefulRuleOptionsSchema,
  'LastModifiedTime?': type(LastUpdateTimeSchema).and(
    type('unknown').describe('The last time that the rule group was changed.'),
  ),
})

export type DescribeRuleGroupMetadataResponse = typeof DescribeRuleGroupMetadataResponseSchema.infer

export const DescribeRuleGroupMetadataRequestSchema = type({
  'RuleGroupName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'RuleGroupArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'Type?': type(RuleGroupTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
    ),
  ),
})

export type DescribeRuleGroupMetadataRequest = typeof DescribeRuleGroupMetadataRequestSchema.infer

export const DescribeTLSInspectionConfigurationResponseSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'TLSInspectionConfiguration?': type(TLSInspectionConfigurationSchema).and(
    type('unknown').describe(
      '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
    ),
  ),
  TLSInspectionConfigurationResponse: type(TLSInspectionConfigurationResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
    ),
  ),
})

export type DescribeTLSInspectionConfigurationResponse =
  typeof DescribeTLSInspectionConfigurationResponseSchema.infer

export const DescribeTLSInspectionConfigurationRequestSchema = type({
  'TLSInspectionConfigurationArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the TLS inspection configuration.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'TLSInspectionConfigurationName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
})

export type DescribeTLSInspectionConfigurationRequest =
  typeof DescribeTLSInspectionConfigurationRequestSchema.infer

export const DisassociateSubnetsResponseSchema = type({
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'SubnetMappings?': type(SubnetMappingsSchema).and(
    type('unknown').describe('The IDs of the subnets that are associated with the firewall. '),
  ),
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
})

export type DisassociateSubnetsResponse = typeof DisassociateSubnetsResponseSchema.infer

export const AzSubnetsSchema = type(AzSubnetSchema).array()

export type AzSubnets = typeof AzSubnetsSchema.infer

export const DisassociateSubnetsRequestSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  SubnetIds: type(AzSubnetsSchema).and(
    type('unknown').describe(
      'The unique identifiers for the subnets that you want to disassociate. ',
    ),
  ),
})

export type DisassociateSubnetsRequest = typeof DisassociateSubnetsRequestSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/[0-9A-Za-z:\/+=]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const FirewallPolicyMetadataSchema = type({
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
    ),
  ),
  'Arn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall policy.'),
  ),
}).describe(
  'High-level information about a firewall policy, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a firewall policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
)

export type FirewallPolicyMetadata = typeof FirewallPolicyMetadataSchema.infer

export const FirewallPoliciesSchema = type(FirewallPolicyMetadataSchema).array()

export type FirewallPolicies = typeof FirewallPoliciesSchema.infer

export const ListFirewallPoliciesResponseSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'FirewallPolicies?': type(FirewallPoliciesSchema).and(
    type('unknown').describe(
      'The metadata for the firewall policies. Depending on your setting for max results and the number of firewall policies that you have, this might not be the full list. ',
    ),
  ),
})

export type ListFirewallPoliciesResponse = typeof ListFirewallPoliciesResponseSchema.infer

export const PaginationMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type PaginationMaxResults = typeof PaginationMaxResultsSchema.infer

export const ListFirewallPoliciesRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListFirewallPoliciesRequest = typeof ListFirewallPoliciesRequestSchema.infer

export const FirewallMetadataSchema = type({
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
}).describe(
  'High-level information about a firewall, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a firewall.',
)

export type FirewallMetadata = typeof FirewallMetadataSchema.infer

export const FirewallsSchema = type(FirewallMetadataSchema).array()

export type Firewalls = typeof FirewallsSchema.infer

export const ListFirewallsResponseSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'Firewalls?': type(FirewallsSchema).and(
    type('unknown').describe(
      'The firewall metadata objects for the VPCs that you specified. Depending on your setting for max results and the number of firewalls you have, a single call might not be the full list. ',
    ),
  ),
})

export type ListFirewallsResponse = typeof ListFirewallsResponseSchema.infer

export const VpcIdsSchema = type(VpcIdSchema).array()

export type VpcIds = typeof VpcIdsSchema.infer

export const ListFirewallsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'VpcIds?': type(VpcIdsSchema).and(
    type('unknown').describe(
      'The unique identifiers of the VPCs that you want Network Firewall to retrieve the firewalls for. Leave this blank to retrieve all firewalls that you have defined.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListFirewallsRequest = typeof ListFirewallsRequestSchema.infer

export const RuleGroupMetadataSchema = type({
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
    ),
  ),
  'Arn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule group.'),
  ),
}).describe(
  'High-level information about a rule group, returned by <a>ListRuleGroups</a>. You can use the information provided in the metadata to retrieve and manage a rule group.',
)

export type RuleGroupMetadata = typeof RuleGroupMetadataSchema.infer

export const RuleGroupsSchema = type(RuleGroupMetadataSchema).array()

export type RuleGroups = typeof RuleGroupsSchema.infer

export const ListRuleGroupsResponseSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'RuleGroups?': type(RuleGroupsSchema).and(
    type('unknown').describe(
      "The rule group metadata objects that you've defined. Depending on your setting for max results and the number of rule groups, this might not be the full list. ",
    ),
  ),
})

export type ListRuleGroupsResponse = typeof ListRuleGroupsResponseSchema.infer

export const ResourceManagedStatusSchema = type("'MANAGED' | 'ACCOUNT'")

export type ResourceManagedStatus = typeof ResourceManagedStatusSchema.infer

export const ResourceManagedTypeSchema = type(
  "'AWS_MANAGED_THREAT_SIGNATURES' | 'AWS_MANAGED_DOMAIN_LISTS'",
)

export type ResourceManagedType = typeof ResourceManagedTypeSchema.infer

export const ListRuleGroupsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
  'Scope?': type(ResourceManagedStatusSchema).and(
    type('unknown').describe(
      'The scope of the request. The default setting of <code>ACCOUNT</code> or a setting of <code>NULL</code> returns all of the rule groups in your account. A setting of <code>MANAGED</code> returns all available managed rule groups.',
    ),
  ),
  'ManagedType?': type(ResourceManagedTypeSchema).and(
    type('unknown').describe(
      'Indicates the general category of the Amazon Web Services managed rule group.',
    ),
  ),
  'Type?': type(RuleGroupTypeSchema).and(
    type('unknown').describe(
      'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules.',
    ),
  ),
})

export type ListRuleGroupsRequest = typeof ListRuleGroupsRequestSchema.infer

export const TLSInspectionConfigurationMetadataSchema = type({
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
    ),
  ),
  'Arn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the TLS inspection configuration.'),
  ),
}).describe(
  'High-level information about a TLS inspection configuration, returned by <code>ListTLSInspectionConfigurations</code>. You can use the information provided in the metadata to retrieve and manage a TLS configuration.',
)

export type TLSInspectionConfigurationMetadata =
  typeof TLSInspectionConfigurationMetadataSchema.infer

export const TLSInspectionConfigurationsSchema = type(
  TLSInspectionConfigurationMetadataSchema,
).array()

export type TLSInspectionConfigurations = typeof TLSInspectionConfigurationsSchema.infer

export const ListTLSInspectionConfigurationsResponseSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'TLSInspectionConfigurations?': type(TLSInspectionConfigurationsSchema).and(
    type('unknown').describe(
      "The TLS inspection configuration metadata objects that you've defined. Depending on your setting for max results and the number of TLS inspection configurations, this might not be the full list.",
    ),
  ),
})

export type ListTLSInspectionConfigurationsResponse =
  typeof ListTLSInspectionConfigurationsResponseSchema.infer

export const ListTLSInspectionConfigurationsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListTLSInspectionConfigurationsRequest =
  typeof ListTLSInspectionConfigurationsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags that are associated with the resource. '),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagsPaginationMaxResultsSchema = type('number.integer >= 0 & number.integer <= 100')

export type TagsPaginationMaxResults = typeof TagsPaginationMaxResultsSchema.infer

export const ListTagsForResourceRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'MaxResults?': type(TagsPaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutResourcePolicyResponseSchema = type({})

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const PutResourcePolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the account that you want to share rule groups and firewall policies with.',
    ),
  ),
  Policy: type(PolicyStringSchema).and(
    type('unknown').describe(
      '<p>The IAM policy statement that lists the accounts that you want to share your rule group or firewall policy with and the operations that you want the accounts to be able to perform. </p> <p>For a rule group resource, you can specify the following operations in the Actions section of the statement:</p> <ul> <li> <p>network-firewall:CreateFirewallPolicy</p> </li> <li> <p>network-firewall:UpdateFirewallPolicy</p> </li> <li> <p>network-firewall:ListRuleGroups</p> </li> </ul> <p>For a firewall policy resource, you can specify the following operations in the Actions section of the statement:</p> <ul> <li> <p>network-firewall:CreateFirewall</p> </li> <li> <p>network-firewall:UpdateFirewall</p> </li> <li> <p>network-firewall:AssociateFirewallPolicy</p> </li> <li> <p>network-firewall:ListFirewallPolicies</p> </li> </ul> <p>In the Resource section of the statement, you specify the ARNs for the rule groups and firewall policies that you want to share with the account that you specified in <code>Arn</code>.</p>',
    ),
  ),
})

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  Tags: type(TagListSchema).and(type('unknown').describe('<p/>')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  TagKeys: type(TagKeyListSchema).and(type('unknown').describe('<p/>')),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateFirewallDeleteProtectionResponseSchema = type({
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'DeleteProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
    ),
  ),
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
})

export type UpdateFirewallDeleteProtectionResponse =
  typeof UpdateFirewallDeleteProtectionResponseSchema.infer

export const UpdateFirewallDeleteProtectionRequestSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  DeleteProtection: type(BooleanSchema).and(
    type('unknown').describe(
      'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
    ),
  ),
})

export type UpdateFirewallDeleteProtectionRequest =
  typeof UpdateFirewallDeleteProtectionRequestSchema.infer

export const ResourceOwnerCheckExceptionSchema = type('unknown')

export type ResourceOwnerCheckException = typeof ResourceOwnerCheckExceptionSchema.infer

export const UpdateFirewallDescriptionResponseSchema = type({
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the firewall.'),
  ),
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
})

export type UpdateFirewallDescriptionResponse = typeof UpdateFirewallDescriptionResponseSchema.infer

export const UpdateFirewallDescriptionRequestSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The new description for the firewall. If you omit this setting, Network Firewall removes the description for the firewall.',
    ),
  ),
})

export type UpdateFirewallDescriptionRequest = typeof UpdateFirewallDescriptionRequestSchema.infer

export const UpdateFirewallEncryptionConfigurationResponseSchema = type({
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'EncryptionConfiguration?': EncryptionConfigurationSchema,
})

export type UpdateFirewallEncryptionConfigurationResponse =
  typeof UpdateFirewallEncryptionConfigurationResponseSchema.infer

export const UpdateFirewallEncryptionConfigurationRequestSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'EncryptionConfiguration?': EncryptionConfigurationSchema,
})

export type UpdateFirewallEncryptionConfigurationRequest =
  typeof UpdateFirewallEncryptionConfigurationRequestSchema.infer

export const UpdateFirewallPolicyResponseSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  FirewallPolicyResponse: type(FirewallPolicyResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
    ),
  ),
})

export type UpdateFirewallPolicyResponse = typeof UpdateFirewallPolicyResponseSchema.infer

export const UpdateFirewallPolicyRequestSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallPolicyArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'FirewallPolicyName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  FirewallPolicy: type(FirewallPolicySchema).and(
    type('unknown').describe('The updated firewall policy to use for the firewall. '),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the firewall policy.'),
  ),
  'DryRun?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for encryption of your firewall policy resources.',
    ),
  ),
})

export type UpdateFirewallPolicyRequest = typeof UpdateFirewallPolicyRequestSchema.infer

export const UpdateFirewallPolicyChangeProtectionResponseSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'FirewallPolicyChangeProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
    ),
  ),
})

export type UpdateFirewallPolicyChangeProtectionResponse =
  typeof UpdateFirewallPolicyChangeProtectionResponseSchema.infer

export const UpdateFirewallPolicyChangeProtectionRequestSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  FirewallPolicyChangeProtection: type(BooleanSchema).and(
    type('unknown').describe(
      'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
    ),
  ),
})

export type UpdateFirewallPolicyChangeProtectionRequest =
  typeof UpdateFirewallPolicyChangeProtectionRequestSchema.infer

export const UpdateLoggingConfigurationResponseSchema = type({
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'LoggingConfiguration?': LoggingConfigurationSchema,
})

export type UpdateLoggingConfigurationResponse =
  typeof UpdateLoggingConfigurationResponseSchema.infer

export const UpdateLoggingConfigurationRequestSchema = type({
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'LoggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe(
      'Defines how Network Firewall performs logging for a firewall. If you omit this setting, Network Firewall disables logging for the firewall.',
    ),
  ),
})

export type UpdateLoggingConfigurationRequest = typeof UpdateLoggingConfigurationRequestSchema.infer

export const LogDestinationPermissionExceptionSchema = type('unknown')

export type LogDestinationPermissionException = typeof LogDestinationPermissionExceptionSchema.infer

export const UpdateRuleGroupResponseSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  RuleGroupResponse: type(RuleGroupResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
    ),
  ),
})

export type UpdateRuleGroupResponse = typeof UpdateRuleGroupResponseSchema.infer

export const UpdateRuleGroupRequestSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'RuleGroupArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'RuleGroupName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  'RuleGroup?': type(RuleGroupSchema).and(
    type('unknown').describe(
      '<p>An object that defines the rule group rules. </p> <note> <p>You must provide either this rule group setting or a <code>Rules</code> setting, but not both. </p> </note>',
    ),
  ),
  'Rules?': type(RulesStringSchema).and(
    type('unknown').describe(
      '<p>A string containing stateful rule group rules specifications in Suricata flat format, with one rule per line. Use this to import your existing Suricata compatible rule groups. </p> <note> <p>You must provide either this rules setting or a populated <code>RuleGroup</code> setting, but not both. </p> </note> <p>You can provide your rule group specification in Suricata flat format through this setting when you create or update your rule group. The call response returns a <a>RuleGroup</a> object that Network Firewall has populated from your string. </p>',
    ),
  ),
  'Type?': type(RuleGroupTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the rule group. '),
  ),
  'DryRun?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for encryption of your rule group resources.',
    ),
  ),
  'SourceMetadata?': type(SourceMetadataSchema).and(
    type('unknown').describe(
      'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to keep track of updates made to the originating rule group.',
    ),
  ),
})

export type UpdateRuleGroupRequest = typeof UpdateRuleGroupRequestSchema.infer

export const UpdateSubnetChangeProtectionResponseSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the firewall.'),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
    ),
  ),
  'SubnetChangeProtection?': type(BooleanSchema).and(
    type('unknown').describe(
      'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
    ),
  ),
})

export type UpdateSubnetChangeProtectionResponse =
  typeof UpdateSubnetChangeProtectionResponseSchema.infer

export const UpdateSubnetChangeProtectionRequestSchema = type({
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  'FirewallArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
    ),
  ),
  'FirewallName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
    ),
  ),
  SubnetChangeProtection: type(BooleanSchema).and(
    type('unknown').describe(
      'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
    ),
  ),
})

export type UpdateSubnetChangeProtectionRequest =
  typeof UpdateSubnetChangeProtectionRequestSchema.infer

export const UpdateTLSInspectionConfigurationResponseSchema = type({
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  TLSInspectionConfigurationResponse: type(TLSInspectionConfigurationResponseSchema).and(
    type('unknown').describe(
      'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
    ),
  ),
})

export type UpdateTLSInspectionConfigurationResponse =
  typeof UpdateTLSInspectionConfigurationResponseSchema.infer

export const UpdateTLSInspectionConfigurationRequestSchema = type({
  'TLSInspectionConfigurationArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the TLS inspection configuration.'),
  ),
  'TLSInspectionConfigurationName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
    ),
  ),
  TLSInspectionConfiguration: type(TLSInspectionConfigurationSchema).and(
    type('unknown').describe(
      '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the TLS inspection configuration. '),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your TLS inspection configuration.',
    ),
  ),
  UpdateToken: type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
})

export type UpdateTLSInspectionConfigurationRequest =
  typeof UpdateTLSInspectionConfigurationRequestSchema.infer

export const AvailabilityZoneSchema = type('string')

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const HashMapKeySchema = type('string')
  .and(/^[0-9A-Za-z.\-_@\/]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type HashMapKey = typeof HashMapKeySchema.infer

export const IPSetArnSchema = type('string')

export type IPSetArn = typeof IPSetArnSchema.infer

export const IPSetReferenceNameSchema = type('string')
  .and(/^[A-Za-z][A-Za-z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type IPSetReferenceName = typeof IPSetReferenceNameSchema.infer

export const RuleVariableNameSchema = type('string')
  .and(/^[A-Za-z][A-Za-z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type RuleVariableName = typeof RuleVariableNameSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.AssociateFirewallPolicy'",
    })['~standard'],
  },
  json: { '~standard': AssociateFirewallPolicyRequestSchema['~standard'] },
  response: { '~standard': AssociateFirewallPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112AssociateSubnetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.AssociateSubnets'",
    })['~standard'],
  },
  json: { '~standard': AssociateSubnetsRequestSchema['~standard'] },
  response: { '~standard': AssociateSubnetsResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112CreateFirewallHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.CreateFirewall'",
    })['~standard'],
  },
  json: { '~standard': CreateFirewallRequestSchema['~standard'] },
  response: { '~standard': CreateFirewallResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112CreateFirewallPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.CreateFirewallPolicy'",
    })['~standard'],
  },
  json: { '~standard': CreateFirewallPolicyRequestSchema['~standard'] },
  response: { '~standard': CreateFirewallPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112CreateRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.CreateRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateRuleGroupRequestSchema['~standard'] },
  response: { '~standard': CreateRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.CreateTLSInspectionConfiguration'",
      })['~standard'],
    },
    json: { '~standard': CreateTLSInspectionConfigurationRequestSchema['~standard'] },
    response: { '~standard': CreateTLSInspectionConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetNetworkFirewall20201112DeleteFirewallHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.DeleteFirewall'",
    })['~standard'],
  },
  json: { '~standard': DeleteFirewallRequestSchema['~standard'] },
  response: { '~standard': DeleteFirewallResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.DeleteFirewallPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteFirewallPolicyRequestSchema['~standard'] },
  response: { '~standard': DeleteFirewallPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112DeleteResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.DeleteResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': DeleteResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112DeleteRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.DeleteRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteRuleGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.DeleteTLSInspectionConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DeleteTLSInspectionConfigurationRequestSchema['~standard'] },
    response: { '~standard': DeleteTLSInspectionConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetNetworkFirewall20201112DescribeFirewallHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.DescribeFirewall'",
    })['~standard'],
  },
  json: { '~standard': DescribeFirewallRequestSchema['~standard'] },
  response: { '~standard': DescribeFirewallResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.DescribeFirewallPolicy'",
    })['~standard'],
  },
  json: { '~standard': DescribeFirewallPolicyRequestSchema['~standard'] },
  response: { '~standard': DescribeFirewallPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.DescribeLoggingConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DescribeLoggingConfigurationRequestSchema['~standard'] },
    response: { '~standard': DescribeLoggingConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetNetworkFirewall20201112DescribeResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.DescribeResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': DescribeResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': DescribeResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112DescribeRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.DescribeRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': DescribeRuleGroupRequestSchema['~standard'] },
  response: { '~standard': DescribeRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.DescribeRuleGroupMetadata'",
    })['~standard'],
  },
  json: { '~standard': DescribeRuleGroupMetadataRequestSchema['~standard'] },
  response: { '~standard': DescribeRuleGroupMetadataResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.DescribeTLSInspectionConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DescribeTLSInspectionConfigurationRequestSchema['~standard'] },
    response: { '~standard': DescribeTLSInspectionConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetNetworkFirewall20201112DisassociateSubnetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.DisassociateSubnets'",
    })['~standard'],
  },
  json: { '~standard': DisassociateSubnetsRequestSchema['~standard'] },
  response: { '~standard': DisassociateSubnetsResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112ListFirewallPoliciesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.ListFirewallPolicies'",
    })['~standard'],
  },
  json: { '~standard': ListFirewallPoliciesRequestSchema['~standard'] },
  response: { '~standard': ListFirewallPoliciesResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112ListFirewallsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.ListFirewalls'",
    })['~standard'],
  },
  json: { '~standard': ListFirewallsRequestSchema['~standard'] },
  response: { '~standard': ListFirewallsResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112ListRuleGroupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.ListRuleGroups'",
    })['~standard'],
  },
  json: { '~standard': ListRuleGroupsRequestSchema['~standard'] },
  response: { '~standard': ListRuleGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.ListTLSInspectionConfigurations'",
      })['~standard'],
    },
    json: { '~standard': ListTLSInspectionConfigurationsRequestSchema['~standard'] },
    response: { '~standard': ListTLSInspectionConfigurationsResponseSchema['~standard'] },
  })

export const postXAmzTargetNetworkFirewall20201112ListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112PutResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.PutResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': PutResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': PutResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.UpdateFirewallDeleteProtection'",
      })['~standard'],
    },
    json: { '~standard': UpdateFirewallDeleteProtectionRequestSchema['~standard'] },
    response: { '~standard': UpdateFirewallDeleteProtectionResponseSchema['~standard'] },
  })

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.UpdateFirewallDescription'",
    })['~standard'],
  },
  json: { '~standard': UpdateFirewallDescriptionRequestSchema['~standard'] },
  response: { '~standard': UpdateFirewallDescriptionResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration'",
      })['~standard'],
    },
    json: { '~standard': UpdateFirewallEncryptionConfigurationRequestSchema['~standard'] },
    response: { '~standard': UpdateFirewallEncryptionConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.UpdateFirewallPolicy'",
    })['~standard'],
  },
  json: { '~standard': UpdateFirewallPolicyRequestSchema['~standard'] },
  response: { '~standard': UpdateFirewallPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection'",
      })['~standard'],
    },
    json: { '~standard': UpdateFirewallPolicyChangeProtectionRequestSchema['~standard'] },
    response: { '~standard': UpdateFirewallPolicyChangeProtectionResponseSchema['~standard'] },
  })

export const postXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.UpdateLoggingConfiguration'",
      })['~standard'],
    },
    json: { '~standard': UpdateLoggingConfigurationRequestSchema['~standard'] },
    response: { '~standard': UpdateLoggingConfigurationResponseSchema['~standard'] },
  },
)

export const postXAmzTargetNetworkFirewall20201112UpdateRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'NetworkFirewall_20201112.UpdateRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateRuleGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.UpdateSubnetChangeProtection'",
      })['~standard'],
    },
    json: { '~standard': UpdateSubnetChangeProtectionRequestSchema['~standard'] },
    response: { '~standard': UpdateSubnetChangeProtectionResponseSchema['~standard'] },
  })

export const postXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.UpdateTLSInspectionConfiguration'",
      })['~standard'],
    },
    json: { '~standard': UpdateTLSInspectionConfigurationRequestSchema['~standard'] },
    response: { '~standard': UpdateTLSInspectionConfigurationResponseSchema['~standard'] },
  })
