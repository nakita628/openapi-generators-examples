import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const UpdateTokenSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type UpdateToken = v.InferOutput<typeof UpdateTokenSchema>

export const AssociateFirewallPolicyResponseSchema = v.partial(
  v.object({
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        ),
      ),
    ]),
    FirewallPolicyArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall policy.')),
    ]),
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  }),
)

export type AssociateFirewallPolicyResponse = v.InferOutput<
  typeof AssociateFirewallPolicyResponseSchema
>

export const AssociateFirewallPolicyRequestSchema = v.object({
  UpdateToken: v.optional(
    v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  ),
  FirewallArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  ),
  FirewallName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  ),
  FirewallPolicyArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall policy.')),
  ]),
})

export type AssociateFirewallPolicyRequest = v.InferOutput<
  typeof AssociateFirewallPolicyRequestSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InternalServerErrorSchema = v.any()

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InvalidTokenExceptionSchema = v.any()

export type InvalidTokenException = v.InferOutput<typeof InvalidTokenExceptionSchema>

export const InvalidOperationExceptionSchema = v.any()

export type InvalidOperationException = v.InferOutput<typeof InvalidOperationExceptionSchema>

export const CollectionMemberStringSchema = v.string()

export type CollectionMemberString = v.InferOutput<typeof CollectionMemberStringSchema>

export const IPAddressTypeSchema = v.picklist(['DUALSTACK', 'IPV4', 'IPV6'])

export type IPAddressType = v.InferOutput<typeof IPAddressTypeSchema>

export const SubnetMappingSchema = v.pipe(
  v.object({
    SubnetId: v.intersect([
      CollectionMemberStringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the subnet. ')),
    ]),
    IPAddressType: v.optional(
      v.intersect([
        IPAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The subnet's IP address type. You can't change the IP address type after you create the subnet.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "The ID for a subnet that you want to associate with the firewall. This is used with <a>CreateFirewall</a> and <a>AssociateSubnets</a>. Network Firewall creates an instance of the associated firewall in each subnet that you specify, to filter traffic in the subnet's Availability Zone.",
  ),
)

export type SubnetMapping = v.InferOutput<typeof SubnetMappingSchema>

export const SubnetMappingsSchema = v.array(SubnetMappingSchema)

export type SubnetMappings = v.InferOutput<typeof SubnetMappingsSchema>

export const AssociateSubnetsResponseSchema = v.partial(
  v.object({
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        ),
      ),
    ]),
    SubnetMappings: v.intersect([
      SubnetMappingsSchema,
      v.pipe(
        v.any(),
        v.description('The IDs of the subnets that are associated with the firewall. '),
      ),
    ]),
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  }),
)

export type AssociateSubnetsResponse = v.InferOutput<typeof AssociateSubnetsResponseSchema>

export const AssociateSubnetsRequestSchema = v.object({
  UpdateToken: v.optional(
    v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  ),
  FirewallArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  ),
  FirewallName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  ),
  SubnetMappings: v.intersect([
    SubnetMappingsSchema,
    v.pipe(
      v.any(),
      v.description('The IDs of the subnets that you want to associate with the firewall. '),
    ),
  ]),
})

export type AssociateSubnetsRequest = v.InferOutput<typeof AssociateSubnetsRequestSchema>

export const InsufficientCapacityExceptionSchema = v.any()

export type InsufficientCapacityException = v.InferOutput<
  typeof InsufficientCapacityExceptionSchema
>

export const VpcIdSchema = v.pipe(
  v.string(),
  v.regex(/^vpc-[0-9a-f]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DescriptionSchema = v.pipe(v.string(), v.regex(/^.*$/), v.maxCodePoints(512))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ResourceIdSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$/),
  v.codePoints(36),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^.*$/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
        ),
      ),
    ]),
  }),
  v.description(
    'A key:value pair associated with an Amazon Web Services resource. The key:value pair can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each Amazon Web Services resource. ',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const KeyIdSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type KeyId = v.InferOutput<typeof KeyIdSchema>

export const EncryptionTypeSchema = v.picklist(['CUSTOMER_KMS', 'AWS_OWNED_KMS_KEY'])

export type EncryptionType = v.InferOutput<typeof EncryptionTypeSchema>

export const EncryptionConfigurationSchema = v.pipe(
  v.object({
    KeyId: v.optional(
      v.intersect([
        KeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the Amazon Web Services Key Management Service (KMS) customer managed key. You can use any of the key identifiers that KMS supports, unless you're using a key that's managed by another account. If you're using a key managed by another account, then specify the key ARN. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id\">Key ID</a> in the <i>Amazon Web Services KMS Developer Guide</i>.",
          ),
        ),
      ]),
    ),
    Type: v.intersect([
      EncryptionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of Amazon Web Services KMS key to use for encryption of your Network Firewall resources.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains optional Amazon Web Services Key Management Service (KMS) encryption settings for your Network Firewall resources. Your data is encrypted by default with an Amazon Web Services owned key that Amazon Web Services owns and manages for you. You can use either the Amazon Web Services owned key, or provide your own customer managed key. To learn more about KMS encryption of your Network Firewall resources, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-encryption-at-rest.html">Encryption at rest with Amazon Web Services Key Managment Service</a> in the <i>Network Firewall Developer Guide</i>.',
  ),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

export const FirewallSchema = v.pipe(
  v.object({
    FirewallName: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
          ),
        ),
      ]),
    ),
    FirewallArn: v.optional(
      v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
      ]),
    ),
    FirewallPolicyArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>The relationship of firewall to firewall policy is many to one. Each firewall requires one firewall policy association, and you can use the same firewall policy for multiple firewalls. </p>',
        ),
      ),
    ]),
    VpcId: v.intersect([
      VpcIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier of the VPC where the firewall is in use. '),
      ),
    ]),
    SubnetMappings: v.intersect([
      SubnetMappingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The public subnets that Network Firewall is using for the firewall. Each subnet must belong to a different Availability Zone. ',
        ),
      ),
    ]),
    DeleteProtection: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
          ),
        ),
      ]),
    ),
    SubnetChangeProtection: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
          ),
        ),
      ]),
    ),
    FirewallPolicyChangeProtection: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the firewall.')),
      ]),
    ),
    FirewallId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the firewall. ')),
    ]),
    Tags: v.optional(v.intersect([TagListSchema, v.pipe(v.any(), v.description('<p/>'))])),
    EncryptionConfiguration: v.optional(
      v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your firewall.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "<p>The firewall defines the configuration settings for an Network Firewall firewall. These settings include the firewall policy, the subnets in your VPC to use for the firewall endpoints, and any tags that are attached to the firewall Amazon Web Services resource. </p> <p>The status of the firewall, for example whether it's ready to filter network traffic, is provided in the corresponding <a>FirewallStatus</a>. You can retrieve both objects by calling <a>DescribeFirewall</a>.</p>",
  ),
)

export type Firewall = v.InferOutput<typeof FirewallSchema>

export const FirewallStatusValueSchema = v.picklist(['PROVISIONING', 'DELETING', 'READY'])

export type FirewallStatusValue = v.InferOutput<typeof FirewallStatusValueSchema>

export const ConfigurationSyncStateSchema = v.picklist([
  'PENDING',
  'IN_SYNC',
  'CAPACITY_CONSTRAINED',
])

export type ConfigurationSyncState = v.InferOutput<typeof ConfigurationSyncStateSchema>

export const AzSubnetSchema = v.pipe(
  v.string(),
  v.regex(/^subnet-[0-9a-f]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type AzSubnet = v.InferOutput<typeof AzSubnetSchema>

export const EndpointIdSchema = v.string()

export type EndpointId = v.InferOutput<typeof EndpointIdSchema>

export const AttachmentStatusSchema = v.picklist(['CREATING', 'DELETING', 'SCALING', 'READY'])

export type AttachmentStatus = v.InferOutput<typeof AttachmentStatusSchema>

export const StatusMessageSchema = v.string()

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      SubnetId: v.intersect([
        AzSubnetSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier of the subnet that you've specified to be used for a firewall endpoint. ",
          ),
        ),
      ]),
      EndpointId: v.intersect([
        EndpointIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the firewall endpoint that Network Firewall has instantiated in the subnet. You use this to identify the firewall endpoint in the VPC route tables, when you redirect the VPC traffic through the endpoint. ',
          ),
        ),
      ]),
      Status: v.intersect([
        AttachmentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current status of the firewall endpoint in the subnet. This value reflects both the instantiation of the endpoint in the VPC subnet and the sync states that are reported in the <code>Config</code> settings. When this value is <code>READY</code>, the endpoint is available and configured properly to handle network traffic. When the endpoint isn't available for traffic, this value will reflect its state, for example <code>CREATING</code> or <code>DELETING</code>.",
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If Network Firewall fails to create or delete the firewall endpoint in the subnet, it populates this with the reason for the failure and how to resolve it. Depending on the error, it can take as many as 15 minutes to populate this field. For more information about the errors and solutions available for this field, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/firewall-troubleshooting-endpoint-failures.html">Troubleshooting firewall endpoint failures</a> in the <i>Network Firewall Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The configuration and status for a single subnet that you've specified for use by the Network Firewall firewall. This is part of the <a>FirewallStatus</a>.",
  ),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const PerObjectSyncStatusSchema = v.picklist(['PENDING', 'IN_SYNC', 'CAPACITY_CONSTRAINED'])

export type PerObjectSyncStatus = v.InferOutput<typeof PerObjectSyncStatusSchema>

export const PerObjectStatusSchema = v.pipe(
  v.partial(
    v.object({
      SyncStatus: v.intersect([
        PerObjectSyncStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether this object is in sync with the version indicated in the update token.',
          ),
        ),
      ]),
      UpdateToken: v.intersect([
        UpdateTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current version of the object that is either in sync or pending synchronization. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides configuration status for a single policy or rule group that is used for a firewall endpoint. Network Firewall provides each endpoint with the rules that are configured in the firewall policy. Each time you add a subnet or modify the associated firewall policy, Network Firewall synchronizes the rules in the endpoint, so it can properly filter network traffic. This is part of a <a>SyncState</a> for a firewall.',
  ),
)

export type PerObjectStatus = v.InferOutput<typeof PerObjectStatusSchema>

export const SyncStateConfigSchema = v.record(v.string(), PerObjectStatusSchema)

export type SyncStateConfig = v.InferOutput<typeof SyncStateConfigSchema>

export const SyncStateSchema = v.pipe(
  v.partial(
    v.object({
      Attachment: v.intersect([
        AttachmentSchema,
        v.pipe(
          v.any(),
          v.description(
            "The attachment status of the firewall's association with a single VPC subnet. For each configured subnet, Network Firewall creates the attachment by instantiating the firewall endpoint in the subnet so that it's ready to take traffic. This is part of the <a>FirewallStatus</a>.",
          ),
        ),
      ]),
      Config: v.intersect([
        SyncStateConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration status of the firewall endpoint in a single VPC subnet. Network Firewall provides each endpoint with the rules that are configured in the firewall policy. Each time you add a subnet or modify the associated firewall policy, Network Firewall synchronizes the rules in the endpoint, so it can properly filter network traffic. This is part of the <a>FirewallStatus</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The status of the firewall endpoint and firewall policy configuration for a single VPC subnet. </p> <p>For each VPC subnet that you associate with a firewall, Network Firewall does the following: </p> <ul> <li> <p>Instantiates a firewall endpoint in the subnet, ready to take traffic.</p> </li> <li> <p>Configures the endpoint with the current firewall policy settings, to provide the filtering behavior for the endpoint.</p> </li> </ul> <p>When you update a firewall, for example to add a subnet association or change a rule group in the firewall policy, the affected sync states reflect out-of-sync or not ready status until the changes are complete. </p>',
  ),
)

export type SyncState = v.InferOutput<typeof SyncStateSchema>

export const SyncStatesSchema = v.record(v.string(), SyncStateSchema)

export type SyncStates = v.InferOutput<typeof SyncStatesSchema>

export const CIDRCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000000))

export type CIDRCount = v.InferOutput<typeof CIDRCountSchema>

export const IPSetMetadataSchema = v.pipe(
  v.partial(
    v.object({
      ResolvedCIDRCount: v.intersect([
        CIDRCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the total number of CIDR blocks currently in use by the IP set references in a firewall. To determine how many CIDR blocks are available for you to use in a firewall, you can call <code>AvailableCIDRCount</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('General information about the IP set.'),
)

export type IPSetMetadata = v.InferOutput<typeof IPSetMetadataSchema>

export const IPSetMetadataMapSchema = v.record(v.string(), IPSetMetadataSchema)

export type IPSetMetadataMap = v.InferOutput<typeof IPSetMetadataMapSchema>

export const CIDRSummarySchema = v.pipe(
  v.partial(
    v.object({
      AvailableCIDRCount: v.intersect([
        CIDRCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of CIDR blocks available for use by the IP set references in a firewall.',
          ),
        ),
      ]),
      UtilizedCIDRCount: v.intersect([
        CIDRCountSchema,
        v.pipe(
          v.any(),
          v.description('The number of CIDR blocks used by the IP set references in a firewall.'),
        ),
      ]),
      IPSetReferences: v.intersect([
        IPSetMetadataMapSchema,
        v.pipe(v.any(), v.description('The list of the IP set references used by a firewall.')),
      ]),
    }),
  ),
  v.description(
    'Summarizes the CIDR blocks used by the IP set references in a firewall. Network Firewall calculates the number of CIDRs by taking an aggregated count of all CIDRs used by the IP sets you are referencing.',
  ),
)

export type CIDRSummary = v.InferOutput<typeof CIDRSummarySchema>

export const CapacityUsageSummarySchema = v.pipe(
  v.partial(
    v.object({
      CIDRs: v.intersect([
        CIDRSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the capacity usage of the CIDR blocks used by the IP set references in a firewall.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The capacity usage summary of the resources used by the <a>ReferenceSets</a> in a firewall.',
  ),
)

export type CapacityUsageSummary = v.InferOutput<typeof CapacityUsageSummarySchema>

export const FirewallStatusSchema = v.pipe(
  v.object({
    Status: v.intersect([
      FirewallStatusValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "The readiness of the configured firewall to handle network traffic across all of the Availability Zones where you've configured it. This setting is <code>READY</code> only when the <code>ConfigurationSyncStateSummary</code> value is <code>IN_SYNC</code> and the <code>Attachment</code> <code>Status</code> values for all of the configured subnets are <code>READY</code>. ",
        ),
      ),
    ]),
    ConfigurationSyncStateSummary: v.intersect([
      ConfigurationSyncStateSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The configuration sync state for the firewall. This summarizes the sync states reported in the <code>Config</code> settings for all of the Availability Zones where you have configured the firewall. </p> <p>When you create a firewall or update its configuration, for example by adding a rule group to its firewall policy, Network Firewall distributes the configuration changes to all zones where the firewall is in use. This summary indicates whether the configuration changes have been applied everywhere. </p> <p>This status must be <code>IN_SYNC</code> for the firewall to be ready for use, but it doesn't indicate that the firewall is ready. The <code>Status</code> setting indicates firewall readiness.</p>",
        ),
      ),
    ]),
    SyncStates: v.optional(
      v.intersect([
        SyncStatesSchema,
        v.pipe(
          v.any(),
          v.description(
            "The subnets that you've configured for use by the Network Firewall firewall. This contains one array element per Availability Zone where you've configured a subnet. These objects provide details of the information that is summarized in the <code>ConfigurationSyncStateSummary</code> and <code>Status</code>, broken down by zone and configuration object. ",
          ),
        ),
      ]),
    ),
    CapacityUsageSummary: v.optional(
      v.intersect([
        CapacityUsageSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            "Describes the capacity usage of the resources contained in a firewall's reference sets. Network Firewall calclulates the capacity usage by taking an aggregated count of all of the resources used by all of the reference sets in a firewall.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
  ),
)

export type FirewallStatus = v.InferOutput<typeof FirewallStatusSchema>

export const CreateFirewallResponseSchema = v.partial(
  v.object({
    Firewall: v.intersect([
      FirewallSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings for the firewall. These settings include the firewall policy and the subnets in your VPC to use for the firewall endpoints. ',
        ),
      ),
    ]),
    FirewallStatus: v.intersect([
      FirewallStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
        ),
      ),
    ]),
  }),
)

export type CreateFirewallResponse = v.InferOutput<typeof CreateFirewallResponseSchema>

export const CreateFirewallRequestSchema = v.object({
  FirewallName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
      ),
    ),
  ]),
  FirewallPolicyArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the <a>FirewallPolicy</a> that you want to use for the firewall.',
      ),
    ),
  ]),
  VpcId: v.intersect([
    VpcIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The unique identifier of the VPC where Network Firewall should create the firewall. </p> <p>You can't change this setting after you create the firewall. </p>",
      ),
    ),
  ]),
  SubnetMappings: v.intersect([
    SubnetMappingsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The public subnets to use for your Network Firewall firewalls. Each subnet must belong to a different Availability Zone in the VPC. Network Firewall creates a firewall endpoint in each subnet. ',
      ),
    ),
  ]),
  DeleteProtection: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
        ),
      ),
    ]),
  ),
  SubnetChangeProtection: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        ),
      ),
    ]),
  ),
  FirewallPolicyChangeProtection: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the firewall.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The key:value pairs to associate with the resource.')),
    ]),
  ),
  EncryptionConfiguration: v.optional(
    v.intersect([
      EncryptionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for encryption of your firewall resources.',
        ),
      ),
    ]),
  ),
})

export type CreateFirewallRequest = v.InferOutput<typeof CreateFirewallRequestSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ResourceStatusSchema = v.picklist(['ACTIVE', 'DELETING'])

export type ResourceStatus = v.InferOutput<typeof ResourceStatusSchema>

export const RuleCapacitySchema = v.pipe(v.number(), v.integer())

export type RuleCapacity = v.InferOutput<typeof RuleCapacitySchema>

export const NumberOfAssociationsSchema = v.pipe(v.number(), v.integer())

export type NumberOfAssociations = v.InferOutput<typeof NumberOfAssociationsSchema>

export const LastUpdateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastUpdateTime = v.InferOutput<typeof LastUpdateTimeSchema>

export const FirewallPolicyResponseSchema = v.pipe(
  v.object({
    FirewallPolicyName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
        ),
      ),
    ]),
    FirewallPolicyArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <note> <p>If this response is for a create request that had <code>DryRun</code> set to <code>TRUE</code>, then this ARN is a placeholder that isn't attached to a valid resource.</p> </note>",
        ),
      ),
    ]),
    FirewallPolicyId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the firewall policy. ')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the firewall policy.')),
      ]),
    ),
    FirewallPolicyStatus: v.optional(
      v.intersect([
        ResourceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current status of the firewall policy. You can retrieve this for a firewall policy by calling <a>DescribeFirewallPolicy</a> and providing the firewall policy's name or ARN.",
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The key:value pairs to associate with the resource.')),
      ]),
    ),
    ConsumedStatelessRuleCapacity: v.optional(
      v.intersect([
        RuleCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of capacity units currently consumed by the policy's stateless rules.",
          ),
        ),
      ]),
    ),
    ConsumedStatefulRuleCapacity: v.optional(
      v.intersect([
        RuleCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of capacity units currently consumed by the policy's stateful rules.",
          ),
        ),
      ]),
    ),
    NumberOfAssociations: v.optional(
      v.intersect([
        NumberOfAssociationsSchema,
        v.pipe(
          v.any(),
          v.description('The number of firewalls that are associated with this firewall policy.'),
        ),
      ]),
    ),
    EncryptionConfiguration: v.optional(
      v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your firewall policy.',
          ),
        ),
      ]),
    ),
    LastModifiedTime: v.optional(
      v.intersect([
        LastUpdateTimeSchema,
        v.pipe(v.any(), v.description('The last time that the firewall policy was changed.')),
      ]),
    ),
  }),
  v.description(
    'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
  ),
)

export type FirewallPolicyResponse = v.InferOutput<typeof FirewallPolicyResponseSchema>

export const CreateFirewallPolicyResponseSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  FirewallPolicyResponse: v.intersect([
    FirewallPolicyResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
      ),
    ),
  ]),
})

export type CreateFirewallPolicyResponse = v.InferOutput<typeof CreateFirewallPolicyResponseSchema>

export const PrioritySchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type Priority = v.InferOutput<typeof PrioritySchema>

export const StatelessRuleGroupReferenceSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stateless rule group.')),
    ]),
    Priority: v.intersect([
      PrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          'An integer setting that indicates the order in which to run the stateless rule groups in a single <a>FirewallPolicy</a>. Network Firewall applies each stateless rule group to a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy.',
        ),
      ),
    ]),
  }),
  v.description(
    'Identifier for a single stateless rule group, used in a firewall policy to refer to the rule group. ',
  ),
)

export type StatelessRuleGroupReference = v.InferOutput<typeof StatelessRuleGroupReferenceSchema>

export const StatelessRuleGroupReferencesSchema = v.array(StatelessRuleGroupReferenceSchema)

export type StatelessRuleGroupReferences = v.InferOutput<typeof StatelessRuleGroupReferencesSchema>

export const StatelessActionsSchema = v.array(CollectionMemberStringSchema)

export type StatelessActions = v.InferOutput<typeof StatelessActionsSchema>

export const ActionNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ActionName = v.InferOutput<typeof ActionNameSchema>

export const DimensionValueSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-_ ]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DimensionValue = v.InferOutput<typeof DimensionValueSchema>

export const DimensionSchema = v.pipe(
  v.object({
    Value: v.intersect([
      DimensionValueSchema,
      v.pipe(v.any(), v.description('The value to use in the custom metric dimension.')),
    ]),
  }),
  v.description(
    '<p>The value to use in an Amazon CloudWatch custom metric dimension. This is used in the <code>PublishMetrics</code> <a>CustomAction</a>. A CloudWatch custom metric dimension is a name/value pair that\'s part of the identity of a metric. </p> <p>Network Firewall sets the dimension name to <code>CustomAction</code> and you provide the dimension value. </p> <p>For more information about CloudWatch custom metric dimensions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#usingDimensions">Publishing Custom Metrics</a> in the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
  ),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const DimensionsSchema = v.pipe(v.array(DimensionSchema), v.length(1))

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const PublishMetricActionSchema = v.pipe(
  v.object({ Dimensions: v.intersect([DimensionsSchema, v.pipe(v.any(), v.description('<p/>'))]) }),
  v.description(
    'Stateless inspection criteria that publishes the specified metrics to Amazon CloudWatch for the matching packet. This setting defines a CloudWatch dimension value to be published.',
  ),
)

export type PublishMetricAction = v.InferOutput<typeof PublishMetricActionSchema>

export const ActionDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      PublishMetricAction: v.intersect([
        PublishMetricActionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Stateless inspection criteria that publishes the specified metrics to Amazon CloudWatch for the matching packet. This setting defines a CloudWatch dimension value to be published.</p> <p>You can pair this custom action with any of the standard stateless rule actions. For example, you could pair this in a rule action with the standard action that forwards the packet for stateful inspection. Then, when a packet matches the rule, Network Firewall publishes metrics for the packet and forwards it. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A custom action to use in stateless rule actions settings. This is used in <a>CustomAction</a>.',
  ),
)

export type ActionDefinition = v.InferOutput<typeof ActionDefinitionSchema>

export const CustomActionSchema = v.pipe(
  v.object({
    ActionName: v.intersect([
      ActionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the custom action. You can't change the name of a custom action after you create it.",
        ),
      ),
    ]),
    ActionDefinition: v.intersect([
      ActionDefinitionSchema,
      v.pipe(v.any(), v.description('The custom action associated with the action name.')),
    ]),
  }),
  v.description(
    "<p>An optional, non-standard action to use for stateless packet handling. You can define this in addition to the standard action that you must specify. </p> <p>You define and name the custom actions that you want to be able to use, and then you reference them by name in your actions settings. </p> <p>You can use custom actions in the following places: </p> <ul> <li> <p>In a rule group's <a>StatelessRulesAndCustomActions</a> specification. The custom actions are available for use by name inside the <code>StatelessRulesAndCustomActions</code> where you define them. You can use them for your stateless rule actions to specify what to do with a packet that matches the rule's match attributes. </p> </li> <li> <p>In a <a>FirewallPolicy</a> specification, in <code>StatelessCustomActions</code>. The custom actions are available for use inside the policy where you define them. You can use them for the policy's default stateless actions settings to specify what to do with packets that don't match any of the policy's stateless rules. </p> </li> </ul>",
  ),
)

export type CustomAction = v.InferOutput<typeof CustomActionSchema>

export const CustomActionsSchema = v.array(CustomActionSchema)

export type CustomActions = v.InferOutput<typeof CustomActionsSchema>

export const OverrideActionSchema = v.literal('DROP_TO_ALERT')

export type OverrideAction = v.InferOutput<typeof OverrideActionSchema>

export const StatefulRuleGroupOverrideSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        OverrideActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action that changes the rule group from <code>DROP</code> to <code>ALERT</code>. This only applies to managed rule groups.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The setting that allows the policy owner to change the behavior of the rule group within a policy. ',
  ),
)

export type StatefulRuleGroupOverride = v.InferOutput<typeof StatefulRuleGroupOverrideSchema>

export const StatefulRuleGroupReferenceSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stateful rule group.')),
    ]),
    Priority: v.optional(
      v.intersect([
        PrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An integer setting that indicates the order in which to run the stateful rule groups in a single <a>FirewallPolicy</a>. This setting only applies to firewall policies that specify the <code>STRICT_ORDER</code> rule order in the stateful engine options settings.</p> <p>Network Firewall evalutes each stateful rule group against a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy.</p> <p>You can change the priority settings of your rule groups at any time. To make it easier to insert rule groups later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
          ),
        ),
      ]),
    ),
    Override: v.optional(
      v.intersect([
        StatefulRuleGroupOverrideSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action that allows the policy owner to override the behavior of the rule group within a policy.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Identifier for a single stateful rule group, used in a firewall policy to refer to a rule group. ',
  ),
)

export type StatefulRuleGroupReference = v.InferOutput<typeof StatefulRuleGroupReferenceSchema>

export const StatefulRuleGroupReferencesSchema = v.array(StatefulRuleGroupReferenceSchema)

export type StatefulRuleGroupReferences = v.InferOutput<typeof StatefulRuleGroupReferencesSchema>

export const StatefulActionsSchema = v.array(CollectionMemberStringSchema)

export type StatefulActions = v.InferOutput<typeof StatefulActionsSchema>

export const RuleOrderSchema = v.picklist(['DEFAULT_ACTION_ORDER', 'STRICT_ORDER'])

export type RuleOrder = v.InferOutput<typeof RuleOrderSchema>

export const StreamExceptionPolicySchema = v.picklist(['DROP', 'CONTINUE'])

export type StreamExceptionPolicy = v.InferOutput<typeof StreamExceptionPolicySchema>

export const StatefulEngineOptionsSchema = v.pipe(
  v.partial(
    v.object({
      RuleOrder: v.intersect([
        RuleOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates how to manage the order of stateful rule evaluation for the policy. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>. ',
          ),
        ),
      ]),
      StreamExceptionPolicy: v.intersect([
        StreamExceptionPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Configures how Network Firewall processes traffic when a network connection breaks midstream. Network connections can break due to disruptions in external networks or within the firewall itself.</p> <ul> <li> <p> <code>DROP</code> - Network Firewall fails closed and drops all subsequent traffic going to the firewall. This is the default behavior.</p> </li> <li> <p> <code>CONTINUE</code> - Network Firewall continues to apply rules to the subsequent traffic without context from traffic before the break. This impacts the behavior of rules that depend on this context. For example, if you have a stateful rule to <code>drop http</code> traffic, Network Firewall won't match the traffic for this rule because the service won't have the context from session initialization defining the application layer protocol as HTTP. However, this behavior is rule dependent—a TCP-layer rule using a <code>flow:stateless</code> rule would still match, as would the <code>aws:drop_strict</code> default action.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Configuration settings for the handling of the stateful rule groups in a firewall policy. ',
  ),
)

export type StatefulEngineOptions = v.InferOutput<typeof StatefulEngineOptionsSchema>

export const FirewallPolicySchema = v.pipe(
  v.object({
    StatelessRuleGroupReferences: v.optional(
      v.intersect([
        StatelessRuleGroupReferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'References to the stateless rule groups that are used in the policy. These define the matching criteria in stateless rules. ',
          ),
        ),
      ]),
    ),
    StatelessDefaultActions: v.intersect([
      StatelessActionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The actions to take on a packet if it doesn\'t match any of the stateless rules in the policy. If you want non-matching packets to be forwarded for stateful inspection, specify <code>aws:forward_to_sfe</code>. </p> <p>You must specify one of the standard actions: <code>aws:pass</code>, <code>aws:drop</code>, or <code>aws:forward_to_sfe</code>. In addition, you can specify custom actions that are compatible with your standard section choice.</p> <p>For example, you could specify <code>["aws:pass"]</code> or you could specify <code>["aws:pass", “customActionName”]</code>. For information about compatibility, see the custom action descriptions under <a>CustomAction</a>.</p>',
        ),
      ),
    ]),
    StatelessFragmentDefaultActions: v.intersect([
      StatelessActionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The actions to take on a fragmented UDP packet if it doesn\'t match any of the stateless rules in the policy. Network Firewall only manages UDP packet fragments and silently drops packet fragments for other protocols. If you want non-matching fragmented UDP packets to be forwarded for stateful inspection, specify <code>aws:forward_to_sfe</code>. </p> <p>You must specify one of the standard actions: <code>aws:pass</code>, <code>aws:drop</code>, or <code>aws:forward_to_sfe</code>. In addition, you can specify custom actions that are compatible with your standard section choice.</p> <p>For example, you could specify <code>["aws:pass"]</code> or you could specify <code>["aws:pass", “customActionName”]</code>. For information about compatibility, see the custom action descriptions under <a>CustomAction</a>.</p>',
        ),
      ),
    ]),
    StatelessCustomActions: v.optional(
      v.intersect([
        CustomActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The custom action definitions that are available for use in the firewall policy's <code>StatelessDefaultActions</code> setting. You name each custom action that you define, and then you can use it by name in your default actions specifications.",
          ),
        ),
      ]),
    ),
    StatefulRuleGroupReferences: v.optional(
      v.intersect([
        StatefulRuleGroupReferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'References to the stateful rule groups that are used in the policy. These define the inspection criteria in stateful rules. ',
          ),
        ),
      ]),
    ),
    StatefulDefaultActions: v.optional(
      v.intersect([
        StatefulActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default actions to take on a packet that doesn\'t match any stateful rules. The stateful default action is optional, and is only valid when using the strict rule order.</p> <p>Valid values of the stateful default action:</p> <ul> <li> <p>aws:drop_strict</p> </li> <li> <p>aws:drop_established</p> </li> <li> <p>aws:alert_strict</p> </li> <li> <p>aws:alert_established</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html#suricata-strict-rule-evaluation-order.html">Strict evaluation order</a> in the <i>Network Firewall Developer Guide</i>. </p>',
          ),
        ),
      ]),
    ),
    StatefulEngineOptions: v.optional(
      v.intersect([
        StatefulEngineOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional options governing how Network Firewall handles stateful rules. The stateful rule groups that you use in your policy must have stateful rule options settings that are compatible with these settings.',
          ),
        ),
      ]),
    ),
    TLSInspectionConfigurationArn: v.optional(
      v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the TLS inspection configuration.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>The firewall policy defines the behavior of a firewall using a collection of stateless and stateful rule groups and other settings. You can use one firewall policy for multiple firewalls. </p> <p>This, along with <a>FirewallPolicyResponse</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>.</p>',
  ),
)

export type FirewallPolicy = v.InferOutput<typeof FirewallPolicySchema>

export const CreateFirewallPolicyRequestSchema = v.object({
  FirewallPolicyName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
      ),
    ),
  ]),
  FirewallPolicy: v.intersect([
    FirewallPolicySchema,
    v.pipe(
      v.any(),
      v.description('The rule groups and policy actions to use in the firewall policy.'),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the firewall policy.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The key:value pairs to associate with the resource.')),
    ]),
  ),
  DryRun: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        ),
      ),
    ]),
  ),
  EncryptionConfiguration: v.optional(
    v.intersect([
      EncryptionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for encryption of your firewall policy resources.',
        ),
      ),
    ]),
  ),
})

export type CreateFirewallPolicyRequest = v.InferOutput<typeof CreateFirewallPolicyRequestSchema>

export const RuleGroupTypeSchema = v.picklist(['STATELESS', 'STATEFUL'])

export type RuleGroupType = v.InferOutput<typeof RuleGroupTypeSchema>

export const SourceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      SourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the rule group that your own rule group is copied from.',
          ),
        ),
      ]),
      SourceUpdateToken: v.intersect([
        UpdateTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The update token of the Amazon Web Services managed rule group that your own rule group is copied from. To determine the update token for the managed rule group, call <a href="https://docs.aws.amazon.com/network-firewall/latest/APIReference/API_DescribeRuleGroup.html#networkfirewall-DescribeRuleGroup-response-UpdateToken">DescribeRuleGroup</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'High-level information about the managed rule group that your own rule group is copied from. You can use the the metadata to track version updates made to the originating rule group. You can retrieve all objects for a rule group by calling <a href="https://docs.aws.amazon.com/network-firewall/latest/APIReference/API_DescribeRuleGroup.html">DescribeRuleGroup</a>.',
  ),
)

export type SourceMetadata = v.InferOutput<typeof SourceMetadataSchema>

export const RuleGroupResponseSchema = v.pipe(
  v.object({
    RuleGroupArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon Resource Name (ARN) of the rule group.</p> <note> <p>If this response is for a create request that had <code>DryRun</code> set to <code>TRUE</code>, then this ARN is a placeholder that isn't attached to a valid resource.</p> </note>",
        ),
      ),
    ]),
    RuleGroupName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
        ),
      ),
    ]),
    RuleGroupId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the rule group. ')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the rule group. ')),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        RuleGroupTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. ',
          ),
        ),
      ]),
    ),
    Capacity: v.optional(
      v.intersect([
        RuleCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p>',
          ),
        ),
      ]),
    ),
    RuleGroupStatus: v.optional(
      v.intersect([
        ResourceStatusSchema,
        v.pipe(
          v.any(),
          v.description('Detailed information about the current status of a rule group. '),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The key:value pairs to associate with the resource.')),
      ]),
    ),
    ConsumedCapacity: v.optional(
      v.intersect([
        RuleCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of capacity units currently consumed by the rule group rules. ',
          ),
        ),
      ]),
    ),
    NumberOfAssociations: v.optional(
      v.intersect([
        NumberOfAssociationsSchema,
        v.pipe(v.any(), v.description('The number of firewall policies that use this rule group.')),
      ]),
    ),
    EncryptionConfiguration: v.optional(
      v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your rule group.',
          ),
        ),
      ]),
    ),
    SourceMetadata: v.optional(
      v.intersect([
        SourceMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to track the version updates made to the originating rule group.',
          ),
        ),
      ]),
    ),
    SnsTopic: v.optional(
      v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) of the Amazon Simple Notification Service SNS topic that\'s used to record changes to the managed rule group. You can subscribe to the SNS topic to receive notifications when the managed rule group is modified, such as for new versions and for version expiration. For more information, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon Simple Notification Service Developer Guide.</a>.',
          ),
        ),
      ]),
    ),
    LastModifiedTime: v.optional(
      v.intersect([
        LastUpdateTimeSchema,
        v.pipe(v.any(), v.description('The last time that the rule group was changed.')),
      ]),
    ),
  }),
  v.description(
    'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
  ),
)

export type RuleGroupResponse = v.InferOutput<typeof RuleGroupResponseSchema>

export const CreateRuleGroupResponseSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  RuleGroupResponse: v.intersect([
    RuleGroupResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      ),
    ),
  ]),
})

export type CreateRuleGroupResponse = v.InferOutput<typeof CreateRuleGroupResponseSchema>

export const VariableDefinitionSchema = v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1))

export type VariableDefinition = v.InferOutput<typeof VariableDefinitionSchema>

export const VariableDefinitionListSchema = v.array(VariableDefinitionSchema)

export type VariableDefinitionList = v.InferOutput<typeof VariableDefinitionListSchema>

export const IPSetSchema = v.pipe(
  v.object({
    Definition: v.intersect([
      VariableDefinitionListSchema,
      v.pipe(
        v.any(),
        v.description('The list of IP addresses and address ranges, in CIDR notation. '),
      ),
    ]),
  }),
  v.description(
    'A list of IP addresses and address ranges, in CIDR notation. This is part of a <a>RuleVariables</a>. ',
  ),
)

export type IPSet = v.InferOutput<typeof IPSetSchema>

export const IPSetsSchema = v.record(v.string(), IPSetSchema)

export type IPSets = v.InferOutput<typeof IPSetsSchema>

export const PortSetSchema = v.pipe(
  v.partial(
    v.object({
      Definition: v.intersect([
        VariableDefinitionListSchema,
        v.pipe(v.any(), v.description('The set of port ranges. ')),
      ]),
    }),
  ),
  v.description('A set of port ranges for use in the rules in a rule group. '),
)

export type PortSet = v.InferOutput<typeof PortSetSchema>

export const PortSetsSchema = v.record(v.string(), PortSetSchema)

export type PortSets = v.InferOutput<typeof PortSetsSchema>

export const RuleVariablesSchema = v.pipe(
  v.partial(
    v.object({
      IPSets: v.intersect([
        IPSetsSchema,
        v.pipe(
          v.any(),
          v.description('A list of IP addresses and address ranges, in CIDR notation. '),
        ),
      ]),
      PortSets: v.intersect([
        PortSetsSchema,
        v.pipe(v.any(), v.description('A list of port ranges. ')),
      ]),
    }),
  ),
  v.description(
    'Settings that are available for use in the rules in the <a>RuleGroup</a> where this is defined. ',
  ),
)

export type RuleVariables = v.InferOutput<typeof RuleVariablesSchema>

export const IPSetReferenceSchema = v.pipe(
  v.partial(
    v.object({
      ReferenceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource that you are referencing in your rule group.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Configures one or more IP set references for a Suricata-compatible rule group. This is used in <a>CreateRuleGroup</a> or <a>UpdateRuleGroup</a>. An IP set reference is a rule variable that references resources that you create and manage in another Amazon Web Services service, such as an Amazon VPC prefix list. Network Firewall IP set references enable you to dynamically update the contents of your rules. When you create, update, or delete the resource you are referencing in your rule, Network Firewall automatically updates the rule\'s content with the changes. For more information about IP set references in Network Firewall, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/rule-groups-ip-set-references">Using IP set references</a> in the <i>Network Firewall Developer Guide</i>.</p> <p> Network Firewall currently supports <a href="https://docs.aws.amazon.com/vpc/latest/userguide/managed-prefix-lists.html">Amazon VPC prefix lists</a> and <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/rule-groups-ip-set-references.html#rule-groups-referencing-resource-groups">resource groups</a> in IP set references. </p>',
  ),
)

export type IPSetReference = v.InferOutput<typeof IPSetReferenceSchema>

export const IPSetReferenceMapSchema = v.record(v.string(), IPSetReferenceSchema)

export type IPSetReferenceMap = v.InferOutput<typeof IPSetReferenceMapSchema>

export const ReferenceSetsSchema = v.pipe(
  v.partial(
    v.object({
      IPSetReferences: v.intersect([
        IPSetReferenceMapSchema,
        v.pipe(v.any(), v.description('The list of IP set references.')),
      ]),
    }),
  ),
  v.description('Contains a set of IP set references.'),
)

export type ReferenceSets = v.InferOutput<typeof ReferenceSetsSchema>

export const RulesStringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000000))

export type RulesString = v.InferOutput<typeof RulesStringSchema>

export const RuleTargetsSchema = v.array(CollectionMemberStringSchema)

export type RuleTargets = v.InferOutput<typeof RuleTargetsSchema>

export const TargetTypeSchema = v.picklist(['TLS_SNI', 'HTTP_HOST'])

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const TargetTypesSchema = v.array(TargetTypeSchema)

export type TargetTypes = v.InferOutput<typeof TargetTypesSchema>

export const GeneratedRulesTypeSchema = v.picklist(['ALLOWLIST', 'DENYLIST'])

export type GeneratedRulesType = v.InferOutput<typeof GeneratedRulesTypeSchema>

export const RulesSourceListSchema = v.pipe(
  v.object({
    Targets: v.intersect([
      RuleTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The domains that you want to inspect for in your traffic flows. Valid domain specifications are the following:</p> <ul> <li> <p>Explicit names. For example, <code>abc.example.com</code> matches only the domain <code>abc.example.com</code>.</p> </li> <li> <p>Names that use a domain wildcard, which you indicate with an initial '<code>.</code>'. For example,<code>.example.com</code> matches <code>example.com</code> and matches all subdomains of <code>example.com</code>, such as <code>abc.example.com</code> and <code>www.example.com</code>. </p> </li> </ul>",
        ),
      ),
    ]),
    TargetTypes: v.intersect([
      TargetTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocols you want to inspect. Specify <code>TLS_SNI</code> for <code>HTTPS</code>. Specify <code>HTTP_HOST</code> for <code>HTTP</code>. You can specify either or both. ',
        ),
      ),
    ]),
    GeneratedRulesType: v.intersect([
      GeneratedRulesTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether you want to allow or deny access to the domains in your target list.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Stateful inspection criteria for a domain list rule group. </p> <p>For HTTPS traffic, domain filtering is SNI-based. It uses the server name indicator extension of the TLS handshake.</p> <p>By default, Network Firewall domain list inspection only includes traffic coming from the VPC where you deploy the firewall. To inspect traffic from IP addresses outside of the deployment VPC, you set the <code>HOME_NET</code> rule variable to include the CIDR range of the deployment VPC plus the other CIDR ranges. For more information, see <a>RuleVariables</a> in this guide and <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html">Stateful domain list rule groups in Network Firewall</a> in the <i>Network Firewall Developer Guide</i>.</p>',
  ),
)

export type RulesSourceList = v.InferOutput<typeof RulesSourceListSchema>

export const StatefulActionSchema = v.picklist(['PASS', 'DROP', 'ALERT', 'REJECT'])

export type StatefulAction = v.InferOutput<typeof StatefulActionSchema>

export const StatefulRuleProtocolSchema = v.picklist([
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
])

export type StatefulRuleProtocol = v.InferOutput<typeof StatefulRuleProtocolSchema>

export const SourceSchema = v.pipe(
  v.string(),
  v.regex(/^.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const PortSchema = v.pipe(
  v.string(),
  v.regex(/^.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type Port = v.InferOutput<typeof PortSchema>

export const StatefulRuleDirectionSchema = v.picklist(['FORWARD', 'ANY'])

export type StatefulRuleDirection = v.InferOutput<typeof StatefulRuleDirectionSchema>

export const DestinationSchema = v.pipe(
  v.string(),
  v.regex(/^.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const HeaderSchema = v.pipe(
  v.object({
    Protocol: v.intersect([
      StatefulRuleProtocolSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol to inspect for. To specify all, you can use <code>IP</code>, because all traffic on Amazon Web Services and on the internet is IP.',
        ),
      ),
    ]),
    Source: v.intersect([
      SourceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The source IP address or address range to inspect for, in CIDR notation. To match with any address, specify <code>ANY</code>. </p> <p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
        ),
      ),
    ]),
    SourcePort: v.intersect([
      PortSchema,
      v.pipe(
        v.any(),
        v.description(
          'The source port to inspect for. You can specify an individual port, for example <code>1994</code> and you can specify a port range, for example <code>1990:1994</code>. To match with any port, specify <code>ANY</code>. ',
        ),
      ),
    ]),
    Direction: v.intersect([
      StatefulRuleDirectionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The direction of traffic flow to inspect. If set to <code>ANY</code>, the inspection matches bidirectional traffic, both from the source to the destination and from the destination to the source. If set to <code>FORWARD</code>, the inspection only matches traffic going from the source to the destination. ',
        ),
      ),
    ]),
    Destination: v.intersect([
      DestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The destination IP address or address range to inspect for, in CIDR notation. To match with any address, specify <code>ANY</code>. </p> <p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
        ),
      ),
    ]),
    DestinationPort: v.intersect([
      PortSchema,
      v.pipe(
        v.any(),
        v.description(
          'The destination port to inspect for. You can specify an individual port, for example <code>1994</code> and you can specify a port range, for example <code>1990:1994</code>. To match with any port, specify <code>ANY</code>. ',
        ),
      ),
    ]),
  }),
  v.description(
    'The basic rule criteria for Network Firewall to use to inspect packet headers in stateful traffic flow inspection. Traffic flows that match the criteria are a match for the corresponding <a>StatefulRule</a>. ',
  ),
)

export type Header = v.InferOutput<typeof HeaderSchema>

export const KeywordSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type Keyword = v.InferOutput<typeof KeywordSchema>

export const SettingSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type Setting = v.InferOutput<typeof SettingSchema>

export const SettingsSchema = v.array(SettingSchema)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const RuleOptionSchema = v.pipe(
  v.object({
    Keyword: v.intersect([KeywordSchema, v.pipe(v.any(), v.description('<p/>'))]),
    Settings: v.optional(v.intersect([SettingsSchema, v.pipe(v.any(), v.description('<p/>'))])),
  }),
  v.description(
    'Additional settings for a stateful rule. This is part of the <a>StatefulRule</a> configuration.',
  ),
)

export type RuleOption = v.InferOutput<typeof RuleOptionSchema>

export const RuleOptionsSchema = v.array(RuleOptionSchema)

export type RuleOptions = v.InferOutput<typeof RuleOptionsSchema>

export const StatefulRuleSchema = v.pipe(
  v.object({
    Action: v.intersect([
      StatefulActionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Defines what Network Firewall should do with the packets in a traffic flow when the flow matches the stateful rule criteria. For all actions, Network Firewall performs the specified action and discontinues stateful inspection of the traffic flow. </p> <p>The actions for a stateful rule are defined as follows: </p> <ul> <li> <p> <b>PASS</b> - Permits the packets to go to the intended destination.</p> </li> <li> <p> <b>DROP</b> - Blocks the packets from going to the intended destination and sends an alert log message, if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>. </p> </li> <li> <p> <b>ALERT</b> - Permits the packets to go to the intended destination and sends an alert log message, if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>. </p> <p>You can use this action to test a rule that you intend to use to drop traffic. You can enable the rule with <code>ALERT</code> action, verify in the logs that the rule is filtering as you want, then change the action to <code>DROP</code>.</p> </li> <li> <p> <b>REJECT</b> - Drops TCP traffic that matches the conditions of the stateful rule, and sends a TCP reset packet back to sender of the packet. A TCP reset packet is a packet with no payload and a <code>RST</code> bit contained in the TCP header flags. Also sends an alert log mesage if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>.</p> <p> <code>REJECT</code> isn't currently available for use with IMAP and FTP protocols.</p> </li> </ul>",
        ),
      ),
    ]),
    Header: v.intersect([
      HeaderSchema,
      v.pipe(
        v.any(),
        v.description(
          'The stateful inspection criteria for this rule, used to inspect traffic flows. ',
        ),
      ),
    ]),
    RuleOptions: v.intersect([
      RuleOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Additional options for the rule. These are the Suricata <code>RuleOptions</code> settings.',
        ),
      ),
    ]),
  }),
  v.description(
    'A single Suricata rules specification, for use in a stateful rule group. Use this option to specify a simple Suricata rule with protocol, source and destination, ports, direction, and rule options. For information about the Suricata <code>Rules</code> format, see <a href="https://suricata.readthedocs.iorules/intro.html#">Rules Format</a>. ',
  ),
)

export type StatefulRule = v.InferOutput<typeof StatefulRuleSchema>

export const StatefulRulesSchema = v.array(StatefulRuleSchema)

export type StatefulRules = v.InferOutput<typeof StatefulRulesSchema>

export const AddressDefinitionSchema = v.pipe(
  v.string(),
  v.regex(/^([a-fA-F\d:\.]+($|\/\d{1,3}))$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type AddressDefinition = v.InferOutput<typeof AddressDefinitionSchema>

export const AddressSchema = v.pipe(
  v.object({
    AddressDefinition: v.intersect([
      AddressDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'A single IP address specification. This is used in the <a>MatchAttributes</a> source and destination specifications.',
  ),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AddressesSchema = v.array(AddressSchema)

export type Addresses = v.InferOutput<typeof AddressesSchema>

export const PortRangeBoundSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(65535),
)

export type PortRangeBound = v.InferOutput<typeof PortRangeBoundSchema>

export const PortRangeSchema = v.pipe(
  v.object({
    FromPort: v.intersect([
      PortRangeBoundSchema,
      v.pipe(
        v.any(),
        v.description(
          'The lower limit of the port range. This must be less than or equal to the <code>ToPort</code> specification. ',
        ),
      ),
    ]),
    ToPort: v.intersect([
      PortRangeBoundSchema,
      v.pipe(
        v.any(),
        v.description(
          'The upper limit of the port range. This must be greater than or equal to the <code>FromPort</code> specification. ',
        ),
      ),
    ]),
  }),
  v.description(
    'A single port range specification. This is used for source and destination port ranges in the stateless rule <a>MatchAttributes</a>, <code>SourcePorts</code>, and <code>DestinationPorts</code> settings. ',
  ),
)

export type PortRange = v.InferOutput<typeof PortRangeSchema>

export const PortRangesSchema = v.array(PortRangeSchema)

export type PortRanges = v.InferOutput<typeof PortRangesSchema>

export const ProtocolNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))

export type ProtocolNumber = v.InferOutput<typeof ProtocolNumberSchema>

export const ProtocolNumbersSchema = v.array(ProtocolNumberSchema)

export type ProtocolNumbers = v.InferOutput<typeof ProtocolNumbersSchema>

export const TCPFlagSchema = v.picklist(['FIN', 'SYN', 'RST', 'PSH', 'ACK', 'URG', 'ECE', 'CWR'])

export type TCPFlag = v.InferOutput<typeof TCPFlagSchema>

export const FlagsSchema = v.array(TCPFlagSchema)

export type Flags = v.InferOutput<typeof FlagsSchema>

export const TCPFlagFieldSchema = v.pipe(
  v.object({
    Flags: v.intersect([
      FlagsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Used in conjunction with the <code>Masks</code> setting to define the flags that must be set and flags that must not be set in order for the packet to match. This setting can only specify values that are also specified in the <code>Masks</code> setting.</p> <p>For the flags that are specified in the masks setting, the following must be true for the packet to match: </p> <ul> <li> <p>The ones that are set in this flags setting must be set in the packet. </p> </li> <li> <p>The ones that are not set in this flags setting must also not be set in the packet. </p> </li> </ul>',
        ),
      ),
    ]),
    Masks: v.optional(
      v.intersect([
        FlagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The set of flags to consider in the inspection. To inspect all flags in the valid values list, leave this with no setting.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'TCP flags and masks to inspect packets for, used in stateless rules <a>MatchAttributes</a> settings.',
  ),
)

export type TCPFlagField = v.InferOutput<typeof TCPFlagFieldSchema>

export const TCPFlagsSchema = v.array(TCPFlagFieldSchema)

export type TCPFlags = v.InferOutput<typeof TCPFlagsSchema>

export const MatchAttributesSchema = v.pipe(
  v.partial(
    v.object({
      Sources: v.intersect([
        AddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source IP addresses and address ranges to inspect for, in CIDR notation. If not specified, this matches with any source address. ',
          ),
        ),
      ]),
      Destinations: v.intersect([
        AddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination IP addresses and address ranges to inspect for, in CIDR notation. If not specified, this matches with any destination address. ',
          ),
        ),
      ]),
      SourcePorts: v.intersect([
        PortRangesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The source ports to inspect for. If not specified, this matches with any source port. This setting is only used for protocols 6 (TCP) and 17 (UDP). </p> <p>You can specify individual ports, for example <code>1994</code> and you can specify port ranges, for example <code>1990:1994</code>. </p>',
          ),
        ),
      ]),
      DestinationPorts: v.intersect([
        PortRangesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The destination ports to inspect for. If not specified, this matches with any destination port. This setting is only used for protocols 6 (TCP) and 17 (UDP). </p> <p>You can specify individual ports, for example <code>1994</code> and you can specify port ranges, for example <code>1990:1994</code>. </p>',
          ),
        ),
      ]),
      Protocols: v.intersect([
        ProtocolNumbersSchema,
        v.pipe(
          v.any(),
          v.description(
            "The protocols to inspect for, specified using each protocol's assigned internet protocol number (IANA). If not specified, this matches with any protocol. ",
          ),
        ),
      ]),
      TCPFlags: v.intersect([
        TCPFlagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The TCP flags and masks to inspect for. If not specified, this matches with any settings. This setting is only used for protocol 6 (TCP).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Criteria for Network Firewall to use to inspect an individual packet in stateless rule inspection. Each match attributes set can include one or more items such as IP address, CIDR range, port number, protocol, and TCP flags. ',
  ),
)

export type MatchAttributes = v.InferOutput<typeof MatchAttributesSchema>

export const RuleDefinitionSchema = v.pipe(
  v.object({
    MatchAttributes: v.intersect([
      MatchAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Criteria for Network Firewall to use to inspect an individual packet in stateless rule inspection. Each match attributes set can include one or more items such as IP address, CIDR range, port number, protocol, and TCP flags. ',
        ),
      ),
    ]),
    Actions: v.intersect([
      StatelessActionsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The actions to take on a packet that matches one of the stateless rule definition's match attributes. You must specify a standard action and you can add custom actions. </p> <note> <p>Network Firewall only forwards a packet for stateful rule inspection if you specify <code>aws:forward_to_sfe</code> for a rule that the packet matches, or if the packet doesn't match any stateless rule and you specify <code>aws:forward_to_sfe</code> for the <code>StatelessDefaultActions</code> setting for the <a>FirewallPolicy</a>.</p> </note> <p>For every rule, you must specify exactly one of the following standard actions. </p> <ul> <li> <p> <b>aws:pass</b> - Discontinues all inspection of the packet and permits it to go to its intended destination.</p> </li> <li> <p> <b>aws:drop</b> - Discontinues all inspection of the packet and blocks it from going to its intended destination.</p> </li> <li> <p> <b>aws:forward_to_sfe</b> - Discontinues stateless inspection of the packet and forwards it to the stateful rule engine for inspection. </p> </li> </ul> <p>Additionally, you can specify a custom action. To do this, you define a custom action by name and type, then provide the name you've assigned to the action in this <code>Actions</code> setting. For information about the options, see <a>CustomAction</a>. </p> <p>To provide more than one action in this setting, separate the settings with a comma. For example, if you have a custom <code>PublishMetrics</code> action that you've named <code>MyMetricsAction</code>, then you could specify the standard action <code>aws:pass</code> and the custom action with <code>[“aws:pass”, “MyMetricsAction”]</code>. </p>",
        ),
      ),
    ]),
  }),
  v.description(
    "The inspection criteria and action for a single stateless rule. Network Firewall inspects each packet for the specified matching criteria. When a packet matches the criteria, Network Firewall performs the rule's actions on the packet.",
  ),
)

export type RuleDefinition = v.InferOutput<typeof RuleDefinitionSchema>

export const StatelessRuleSchema = v.pipe(
  v.object({
    RuleDefinition: v.intersect([
      RuleDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the stateless 5-tuple packet inspection criteria and the action to take on a packet that matches the criteria. ',
        ),
      ),
    ]),
    Priority: v.intersect([
      PrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Indicates the order in which to run this rule relative to all of the rules that are defined for a stateless rule group. Network Firewall evaluates the rules in a rule group starting with the lowest priority setting. You must ensure that the priority settings are unique for the rule group. </p> <p>Each stateless rule group uses exactly one <code>StatelessRulesAndCustomActions</code> object, and each <code>StatelessRulesAndCustomActions</code> contains exactly one <code>StatelessRules</code> object. To ensure unique priority settings for your rule groups, set unique priorities for the stateless rules that you define inside any single <code>StatelessRules</code> object.</p> <p>You can change the priority settings of your rules at any time. To make it easier to insert rules later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
        ),
      ),
    ]),
  }),
  v.description('A single stateless rule. This is used in <a>StatelessRulesAndCustomActions</a>.'),
)

export type StatelessRule = v.InferOutput<typeof StatelessRuleSchema>

export const StatelessRulesSchema = v.array(StatelessRuleSchema)

export type StatelessRules = v.InferOutput<typeof StatelessRulesSchema>

export const StatelessRulesAndCustomActionsSchema = v.pipe(
  v.object({
    StatelessRules: v.intersect([
      StatelessRulesSchema,
      v.pipe(
        v.any(),
        v.description('Defines the set of stateless rules for use in a stateless rule group. '),
      ),
    ]),
    CustomActions: v.optional(
      v.intersect([
        CustomActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines an array of individual custom action definitions that are available for use by the stateless rules in this <code>StatelessRulesAndCustomActions</code> specification. You name each custom action that you define, and then you can use it by name in your <a>StatelessRule</a> <a>RuleDefinition</a> <code>Actions</code> specification.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Stateless inspection criteria. Each stateless rule group uses exactly one of these data types to define its stateless rules. ',
  ),
)

export type StatelessRulesAndCustomActions = v.InferOutput<
  typeof StatelessRulesAndCustomActionsSchema
>

export const RulesSourceSchema = v.pipe(
  v.partial(
    v.object({
      RulesString: v.intersect([
        RulesStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Stateful inspection criteria, provided in Suricata compatible intrusion prevention system (IPS) rules. Suricata is an open-source network IPS that includes a standard rule-based language for network traffic inspection.</p> <p>These rules contain the inspection criteria and the action to take for traffic that matches the criteria, so this type of rule group doesn't have a separate action setting.</p>",
          ),
        ),
      ]),
      RulesSourceList: v.intersect([
        RulesSourceListSchema,
        v.pipe(
          v.any(),
          v.description('Stateful inspection criteria for a domain list rule group. '),
        ),
      ]),
      StatefulRules: v.intersect([
        StatefulRulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of individual stateful rules inspection criteria to be used together in a stateful rule group. Use this option to specify simple Suricata rules with protocol, source and destination, ports, direction, and rule options. For information about the Suricata <code>Rules</code> format, see <a href="https://suricata.readthedocs.iorules/intro.html#">Rules Format</a>. ',
          ),
        ),
      ]),
      StatelessRulesAndCustomActions: v.intersect([
        StatelessRulesAndCustomActionsSchema,
        v.pipe(
          v.any(),
          v.description('Stateless inspection criteria to be used in a stateless rule group. '),
        ),
      ]),
    }),
  ),
  v.description(
    'The stateless or stateful rules definitions for use in a single rule group. Each rule group requires a single <code>RulesSource</code>. You can use an instance of this for either stateless rules or stateful rules. ',
  ),
)

export type RulesSource = v.InferOutput<typeof RulesSourceSchema>

export const StatefulRuleOptionsSchema = v.pipe(
  v.partial(
    v.object({
      RuleOrder: v.intersect([
        RuleOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates how to manage the order of the rule evaluation for the rule group. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Additional options governing how Network Firewall handles the rule group. You can only use these for stateful rule groups.',
  ),
)

export type StatefulRuleOptions = v.InferOutput<typeof StatefulRuleOptionsSchema>

export const RuleGroupSchema = v.pipe(
  v.object({
    RuleVariables: v.optional(
      v.intersect([
        RuleVariablesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings that are available for use in the rules in the rule group. You can only use these for stateful rule groups. ',
          ),
        ),
      ]),
    ),
    ReferenceSets: v.optional(
      v.intersect([
        ReferenceSetsSchema,
        v.pipe(v.any(), v.description("The list of a rule group's reference sets.")),
      ]),
    ),
    RulesSource: v.intersect([
      RulesSourceSchema,
      v.pipe(v.any(), v.description('The stateful rules or stateless rules for the rule group. ')),
    ]),
    StatefulRuleOptions: v.optional(
      v.intersect([
        StatefulRuleOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional options governing how Network Firewall handles stateful rules. The policies where you use your stateful rule group must have stateful rule options settings that are compatible with these settings.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>The object that defines the rules in a rule group. This, along with <a>RuleGroupResponse</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. </p> <p>Network Firewall uses a rule group to inspect and control network traffic. You define stateless rule groups to inspect individual packets and you define stateful rule groups to inspect packets in the context of their traffic flow. </p> <p>To use a rule group, you include it by reference in an Network Firewall firewall policy, then you use the policy in a firewall. You can reference a rule group from more than one firewall policy, and you can use a firewall policy in more than one firewall. </p>',
  ),
)

export type RuleGroup = v.InferOutput<typeof RuleGroupSchema>

export const CreateRuleGroupRequestSchema = v.object({
  RuleGroupName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
      ),
    ),
  ]),
  RuleGroup: v.optional(
    v.intersect([
      RuleGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An object that defines the rule group rules. </p> <note> <p>You must provide either this rule group setting or a <code>Rules</code> setting, but not both. </p> </note>',
        ),
      ),
    ]),
  ),
  Rules: v.optional(
    v.intersect([
      RulesStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string containing stateful rule group rules specifications in Suricata flat format, with one rule per line. Use this to import your existing Suricata compatible rule groups. </p> <note> <p>You must provide either this rules setting or a populated <code>RuleGroup</code> setting, but not both. </p> </note> <p>You can provide your rule group specification in Suricata flat format through this setting when you create or update your rule group. The call response returns a <a>RuleGroup</a> object that Network Firewall has populated from your string. </p>',
        ),
      ),
    ]),
  ),
  Type: v.intersect([
    RuleGroupTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. ',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the rule group. ')),
    ]),
  ),
  Capacity: v.intersect([
    RuleCapacitySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p> <note> <p>You can\'t change or exceed this capacity when you update the rule group, so leave room for your rule group to grow. </p> </note> <p> <b>Capacity for a stateless rule group</b> </p> <p>For a stateless rule group, the capacity required is the sum of the capacity requirements of the individual rules that you expect to have in the rule group. </p> <p>To calculate the capacity requirement of a single rule, multiply the capacity requirement values of each of the rule\'s match settings:</p> <ul> <li> <p>A match setting with no criteria specified has a value of 1. </p> </li> <li> <p>A match setting with <code>Any</code> specified has a value of 1. </p> </li> <li> <p>All other match settings have a value equal to the number of elements provided in the setting. For example, a protocol setting ["UDP"] and a source setting ["10.0.0.0/24"] each have a value of 1. A protocol setting ["UDP","TCP"] has a value of 2. A source setting ["10.0.0.0/24","10.0.0.1/24","10.0.0.2/24"] has a value of 3. </p> </li> </ul> <p>A rule with no criteria specified in any of its match settings has a capacity requirement of 1. A rule with protocol setting ["UDP","TCP"], source setting ["10.0.0.0/24","10.0.0.1/24","10.0.0.2/24"], and a single specification or no specification for each of the other match settings has a capacity requirement of 6. </p> <p> <b>Capacity for a stateful rule group</b> </p> <p>For a stateful rule group, the minimum capacity required is the number of individual rules that you expect to have in the rule group. </p>',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The key:value pairs to associate with the resource.')),
    ]),
  ),
  DryRun: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        ),
      ),
    ]),
  ),
  EncryptionConfiguration: v.optional(
    v.intersect([
      EncryptionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for encryption of your rule group resources.',
        ),
      ),
    ]),
  ),
  SourceMetadata: v.optional(
    v.intersect([
      SourceMetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to keep track of updates made to the originating rule group.',
        ),
      ),
    ]),
  ),
})

export type CreateRuleGroupRequest = v.InferOutput<typeof CreateRuleGroupRequestSchema>

export const StatusReasonSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9- ]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type StatusReason = v.InferOutput<typeof StatusReasonSchema>

export const TlsCertificateDataSchema = v.pipe(
  v.partial(
    v.object({
      CertificateArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the certificate.')),
      ]),
      CertificateSerial: v.intersect([
        CollectionMemberStringSchema,
        v.pipe(v.any(), v.description('The serial number of the certificate.')),
      ]),
      Status: v.intersect([
        CollectionMemberStringSchema,
        v.pipe(v.any(), v.description('The status of the certificate.')),
      ]),
      StatusMessage: v.intersect([
        StatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains details about the certificate status, including information about certificate errors.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains metadata about an Certificate Manager certificate.'),
)

export type TlsCertificateData = v.InferOutput<typeof TlsCertificateDataSchema>

export const CertificatesSchema = v.array(TlsCertificateDataSchema)

export type Certificates = v.InferOutput<typeof CertificatesSchema>

export const TLSInspectionConfigurationResponseSchema = v.pipe(
  v.object({
    TLSInspectionConfigurationArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the TLS inspection configuration.'),
      ),
    ]),
    TLSInspectionConfigurationName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
        ),
      ),
    ]),
    TLSInspectionConfigurationId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the TLS inspection configuration. This ID is returned in the responses to create and list commands. You provide it to operations such as update and delete.',
        ),
      ),
    ]),
    TLSInspectionConfigurationStatus: v.optional(
      v.intersect([
        ResourceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Detailed information about the current status of a <a>TLSInspectionConfiguration</a>. You can retrieve this for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a> and providing the TLS inspection configuration name and ARN.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the TLS inspection configuration. ')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The key:value pairs to associate with the resource.')),
      ]),
    ),
    LastModifiedTime: v.optional(
      v.intersect([
        LastUpdateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The last time that the TLS inspection configuration was changed.'),
        ),
      ]),
    ),
    NumberOfAssociations: v.optional(
      v.intersect([
        NumberOfAssociationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of firewall policies that use this TLS inspection configuration.',
          ),
        ),
      ]),
    ),
    EncryptionConfiguration: v.optional(
      v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your TLS inspection configuration.',
          ),
        ),
      ]),
    ),
    Certificates: v.optional(
      v.intersect([
        CertificatesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the certificates associated with the TLS inspection configuration.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The high-level properties of a TLS inspection configuration. This, along with the <code>TLSInspectionConfiguration</code>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <code>DescribeTLSInspectionConfiguration</code>.',
  ),
)

export type TLSInspectionConfigurationResponse = v.InferOutput<
  typeof TLSInspectionConfigurationResponseSchema
>

export const CreateTLSInspectionConfigurationResponseSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  TLSInspectionConfigurationResponse: v.intersect([
    TLSInspectionConfigurationResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      ),
    ),
  ]),
})

export type CreateTLSInspectionConfigurationResponse = v.InferOutput<
  typeof CreateTLSInspectionConfigurationResponseSchema
>

export const ServerCertificateSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Certificate Manager SSL/TLS server certificate.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Any Certificate Manager Secure Sockets Layer/Transport Layer Security (SSL/TLS) server certificate that\'s associated with a <a>ServerCertificateConfiguration</a> used in a <a>TLSInspectionConfiguration</a>. You must request or import a SSL/TLS certificate into ACM for each domain Network Firewall needs to decrypt and inspect. Network Firewall uses the SSL/TLS certificates to decrypt specified inbound SSL/TLS traffic going to your firewall. For information about working with certificates in Certificate Manager, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate </a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates</a> in the <i>Certificate Manager User Guide</i>.',
  ),
)

export type ServerCertificate = v.InferOutput<typeof ServerCertificateSchema>

export const ServerCertificatesSchema = v.array(ServerCertificateSchema)

export type ServerCertificates = v.InferOutput<typeof ServerCertificatesSchema>

export const ServerCertificateScopeSchema = v.pipe(
  v.partial(
    v.object({
      Sources: v.intersect([
        AddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source IP addresses and address ranges to decrypt for inspection, in CIDR notation. If not specified, this matches with any source address.',
          ),
        ),
      ]),
      Destinations: v.intersect([
        AddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination IP addresses and address ranges to decrypt for inspection, in CIDR notation. If not specified, this matches with any destination address.',
          ),
        ),
      ]),
      SourcePorts: v.intersect([
        PortRangesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The source ports to decrypt for inspection, in Transmission Control Protocol (TCP) format. If not specified, this matches with any source port.</p> <p>You can specify individual ports, for example <code>1994</code>, and you can specify port ranges, such as <code>1990:1994</code>.</p>',
          ),
        ),
      ]),
      DestinationPorts: v.intersect([
        PortRangesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The destination ports to decrypt for inspection, in Transmission Control Protocol (TCP) format. If not specified, this matches with any destination port.</p> <p>You can specify individual ports, for example <code>1994</code>, and you can specify port ranges, such as <code>1990:1994</code>.</p>',
          ),
        ),
      ]),
      Protocols: v.intersect([
        ProtocolNumbersSchema,
        v.pipe(
          v.any(),
          v.description(
            "The protocols to decrypt for inspection, specified using each protocol's assigned internet protocol number (IANA). Network Firewall currently supports only TCP.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Settings that define the Secure Sockets Layer/Transport Layer Security (SSL/TLS) traffic that Network Firewall should decrypt for inspection by the stateful rule engine.',
  ),
)

export type ServerCertificateScope = v.InferOutput<typeof ServerCertificateScopeSchema>

export const ServerCertificateScopesSchema = v.array(ServerCertificateScopeSchema)

export type ServerCertificateScopes = v.InferOutput<typeof ServerCertificateScopesSchema>

export const ServerCertificateConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ServerCertificates: v.intersect([
        ServerCertificatesSchema,
        v.pipe(
          v.any(),
          v.description(
            "The list of a server certificate configuration's Certificate Manager SSL/TLS certificates.",
          ),
        ),
      ]),
      Scopes: v.intersect([
        ServerCertificateScopesSchema,
        v.pipe(v.any(), v.description("A list of a server certificate configuration's scopes.")),
      ]),
    }),
  ),
  v.description(
    '<p>Configures the associated Certificate Manager Secure Sockets Layer/Transport Layer Security (SSL/TLS) server certificates and scope settings Network Firewall uses to decrypt traffic in a <a>TLSInspectionConfiguration</a>. For information about working with SSL/TLS certificates for TLS inspection, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-certificate-requirements.html"> Requirements for using SSL/TLS server certficiates with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p> <note> <p>If a server certificate that\'s associated with your <a>TLSInspectionConfiguration</a> is revoked, deleted, or expired it can result in client-side TLS errors.</p> </note>',
  ),
)

export type ServerCertificateConfiguration = v.InferOutput<
  typeof ServerCertificateConfigurationSchema
>

export const ServerCertificateConfigurationsSchema = v.array(ServerCertificateConfigurationSchema)

export type ServerCertificateConfigurations = v.InferOutput<
  typeof ServerCertificateConfigurationsSchema
>

export const TLSInspectionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ServerCertificateConfigurations: v.intersect([
        ServerCertificateConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists the server certificate configurations that are associated with the TLS configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
  ),
)

export type TLSInspectionConfiguration = v.InferOutput<typeof TLSInspectionConfigurationSchema>

export const CreateTLSInspectionConfigurationRequestSchema = v.object({
  TLSInspectionConfigurationName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
      ),
    ),
  ]),
  TLSInspectionConfiguration: v.intersect([
    TLSInspectionConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the TLS inspection configuration. ')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The key:value pairs to associate with the resource.')),
    ]),
  ),
  EncryptionConfiguration: v.optional(EncryptionConfigurationSchema),
})

export type CreateTLSInspectionConfigurationRequest = v.InferOutput<
  typeof CreateTLSInspectionConfigurationRequestSchema
>

export const DeleteFirewallResponseSchema = v.partial(
  v.object({ Firewall: FirewallSchema, FirewallStatus: FirewallStatusSchema }),
)

export type DeleteFirewallResponse = v.InferOutput<typeof DeleteFirewallResponseSchema>

export const DeleteFirewallRequestSchema = v.partial(
  v.object({
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  }),
)

export type DeleteFirewallRequest = v.InferOutput<typeof DeleteFirewallRequestSchema>

export const UnsupportedOperationExceptionSchema = v.any()

export type UnsupportedOperationException = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const DeleteFirewallPolicyResponseSchema = v.object({
  FirewallPolicyResponse: v.intersect([
    FirewallPolicyResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The object containing the definition of the <a>FirewallPolicyResponse</a> that you asked to delete. ',
      ),
    ),
  ]),
})

export type DeleteFirewallPolicyResponse = v.InferOutput<typeof DeleteFirewallPolicyResponseSchema>

export const DeleteFirewallPolicyRequestSchema = v.partial(
  v.object({
    FirewallPolicyName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
    FirewallPolicyArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  }),
)

export type DeleteFirewallPolicyRequest = v.InferOutput<typeof DeleteFirewallPolicyRequestSchema>

export const DeleteResourcePolicyResponseSchema = v.partial(v.object({}))

export type DeleteResourcePolicyResponse = v.InferOutput<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the rule group or firewall policy whose resource policy you want to delete. ',
      ),
    ),
  ]),
})

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const InvalidResourcePolicyExceptionSchema = v.any()

export type InvalidResourcePolicyException = v.InferOutput<
  typeof InvalidResourcePolicyExceptionSchema
>

export const DeleteRuleGroupResponseSchema = v.object({
  RuleGroupResponse: v.intersect([
    RuleGroupResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      ),
    ),
  ]),
})

export type DeleteRuleGroupResponse = v.InferOutput<typeof DeleteRuleGroupResponseSchema>

export const DeleteRuleGroupRequestSchema = v.partial(
  v.object({
    RuleGroupName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
    RuleGroupArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
    Type: v.intersect([
      RuleGroupTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type DeleteRuleGroupRequest = v.InferOutput<typeof DeleteRuleGroupRequestSchema>

export const DeleteTLSInspectionConfigurationResponseSchema = v.object({
  TLSInspectionConfigurationResponse: v.intersect([
    TLSInspectionConfigurationResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      ),
    ),
  ]),
})

export type DeleteTLSInspectionConfigurationResponse = v.InferOutput<
  typeof DeleteTLSInspectionConfigurationResponseSchema
>

export const DeleteTLSInspectionConfigurationRequestSchema = v.partial(
  v.object({
    TLSInspectionConfigurationArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the TLS inspection configuration.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
    TLSInspectionConfigurationName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  }),
)

export type DeleteTLSInspectionConfigurationRequest = v.InferOutput<
  typeof DeleteTLSInspectionConfigurationRequestSchema
>

export const DescribeFirewallResponseSchema = v.partial(
  v.object({
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
    Firewall: v.intersect([
      FirewallSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings for the firewall. These settings include the firewall policy and the subnets in your VPC to use for the firewall endpoints. ',
        ),
      ),
    ]),
    FirewallStatus: v.intersect([
      FirewallStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
        ),
      ),
    ]),
  }),
)

export type DescribeFirewallResponse = v.InferOutput<typeof DescribeFirewallResponseSchema>

export const DescribeFirewallRequestSchema = v.partial(
  v.object({
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  }),
)

export type DescribeFirewallRequest = v.InferOutput<typeof DescribeFirewallRequestSchema>

export const DescribeFirewallPolicyResponseSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  FirewallPolicyResponse: v.intersect([
    FirewallPolicyResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
      ),
    ),
  ]),
  FirewallPolicy: v.optional(
    v.intersect([
      FirewallPolicySchema,
      v.pipe(v.any(), v.description('The policy for the specified firewall policy. ')),
    ]),
  ),
})

export type DescribeFirewallPolicyResponse = v.InferOutput<
  typeof DescribeFirewallPolicyResponseSchema
>

export const DescribeFirewallPolicyRequestSchema = v.partial(
  v.object({
    FirewallPolicyName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
    FirewallPolicyArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  }),
)

export type DescribeFirewallPolicyRequest = v.InferOutput<
  typeof DescribeFirewallPolicyRequestSchema
>

export const LogTypeSchema = v.picklist(['ALERT', 'FLOW'])

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const LogDestinationTypeSchema = v.picklist(['S3', 'CloudWatchLogs', 'KinesisDataFirehose'])

export type LogDestinationType = v.InferOutput<typeof LogDestinationTypeSchema>

export const HashMapValueSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type HashMapValue = v.InferOutput<typeof HashMapValueSchema>

export const LogDestinationMapSchema = v.record(v.string(), HashMapValueSchema)

export type LogDestinationMap = v.InferOutput<typeof LogDestinationMapSchema>

export const LogDestinationConfigSchema = v.pipe(
  v.object({
    LogType: v.intersect([
      LogTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of log to send. Alert logs report traffic that matches a <a>StatefulRule</a> with an action setting that sends an alert log message. Flow logs are standard network traffic flow logs. ',
        ),
      ),
    ]),
    LogDestinationType: v.intersect([
      LogDestinationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of storage destination to send these logs to. You can send logs to an Amazon S3 bucket, a CloudWatch log group, or a Kinesis Data Firehose delivery stream.',
        ),
      ),
    ]),
    LogDestination: v.intersect([
      LogDestinationMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The named location for the logs, provided in a key:value mapping that is specific to the chosen destination type. </p> <ul> <li> <p>For an Amazon S3 bucket, provide the name of the bucket, with key <code>bucketName</code>, and optionally provide a prefix, with key <code>prefix</code>. The following example specifies an Amazon S3 bucket named <code>DOC-EXAMPLE-BUCKET</code> and the prefix <code>alerts</code>: </p> <p> <code>"LogDestination": { "bucketName": "DOC-EXAMPLE-BUCKET", "prefix": "alerts" }</code> </p> </li> <li> <p>For a CloudWatch log group, provide the name of the CloudWatch log group, with key <code>logGroup</code>. The following example specifies a log group named <code>alert-log-group</code>: </p> <p> <code>"LogDestination": { "logGroup": "alert-log-group" }</code> </p> </li> <li> <p>For a Kinesis Data Firehose delivery stream, provide the name of the delivery stream, with key <code>deliveryStream</code>. The following example specifies a delivery stream named <code>alert-delivery-stream</code>: </p> <p> <code>"LogDestination": { "deliveryStream": "alert-delivery-stream" }</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Defines where Network Firewall sends logs for the firewall for one log type. This is used in <a>LoggingConfiguration</a>. You can send each type of log to an Amazon S3 bucket, a CloudWatch log group, or a Kinesis Data Firehose delivery stream.</p> <p>Network Firewall generates logs for stateful rule groups. You can save alert and flow log types. The stateful rules engine records flow logs for all network traffic that it receives. It records alert logs for traffic that matches stateful rules that have the rule action set to <code>DROP</code> or <code>ALERT</code>. </p>',
  ),
)

export type LogDestinationConfig = v.InferOutput<typeof LogDestinationConfigSchema>

export const LogDestinationConfigsSchema = v.array(LogDestinationConfigSchema)

export type LogDestinationConfigs = v.InferOutput<typeof LogDestinationConfigsSchema>

export const LoggingConfigurationSchema = v.pipe(
  v.object({
    LogDestinationConfigs: v.intersect([
      LogDestinationConfigsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the logging destinations for the logs for a firewall. Network Firewall generates logs for stateful rule groups. ',
        ),
      ),
    ]),
  }),
  v.description('Defines how Network Firewall performs logging for a <a>Firewall</a>. '),
)

export type LoggingConfiguration = v.InferOutput<typeof LoggingConfigurationSchema>

export const DescribeLoggingConfigurationResponseSchema = v.partial(
  v.object({
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    LoggingConfiguration: LoggingConfigurationSchema,
  }),
)

export type DescribeLoggingConfigurationResponse = v.InferOutput<
  typeof DescribeLoggingConfigurationResponseSchema
>

export const DescribeLoggingConfigurationRequestSchema = v.partial(
  v.object({
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  }),
)

export type DescribeLoggingConfigurationRequest = v.InferOutput<
  typeof DescribeLoggingConfigurationRequestSchema
>

export const PolicyStringSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(395000),
)

export type PolicyString = v.InferOutput<typeof PolicyStringSchema>

export const DescribeResourcePolicyResponseSchema = v.partial(
  v.object({
    Policy: v.intersect([
      PolicyStringSchema,
      v.pipe(v.any(), v.description('The IAM policy for the resource. ')),
    ]),
  }),
)

export type DescribeResourcePolicyResponse = v.InferOutput<
  typeof DescribeResourcePolicyResponseSchema
>

export const DescribeResourcePolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the rule group or firewall policy whose resource policy you want to retrieve. ',
      ),
    ),
  ]),
})

export type DescribeResourcePolicyRequest = v.InferOutput<
  typeof DescribeResourcePolicyRequestSchema
>

export const DescribeRuleGroupResponseSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  RuleGroup: v.optional(
    v.intersect([
      RuleGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The object that defines the rules in a rule group. This, along with <a>RuleGroupResponse</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. </p> <p>Network Firewall uses a rule group to inspect and control network traffic. You define stateless rule groups to inspect individual packets and you define stateful rule groups to inspect packets in the context of their traffic flow. </p> <p>To use a rule group, you include it by reference in an Network Firewall firewall policy, then you use the policy in a firewall. You can reference a rule group from more than one firewall policy, and you can use a firewall policy in more than one firewall. </p>',
        ),
      ),
    ]),
  ),
  RuleGroupResponse: v.intersect([
    RuleGroupResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      ),
    ),
  ]),
})

export type DescribeRuleGroupResponse = v.InferOutput<typeof DescribeRuleGroupResponseSchema>

export const DescribeRuleGroupRequestSchema = v.partial(
  v.object({
    RuleGroupName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
    RuleGroupArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
    Type: v.intersect([
      RuleGroupTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type DescribeRuleGroupRequest = v.InferOutput<typeof DescribeRuleGroupRequestSchema>

export const DescribeRuleGroupMetadataResponseSchema = v.object({
  RuleGroupArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
      ),
    ),
  ]),
  RuleGroupName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('Returns the metadata objects for the specified rule group. ')),
    ]),
  ),
  Type: v.optional(
    v.intersect([
      RuleGroupTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        ),
      ),
    ]),
  ),
  Capacity: v.optional(
    v.intersect([
      RuleCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p>',
        ),
      ),
    ]),
  ),
  StatefulRuleOptions: v.optional(StatefulRuleOptionsSchema),
  LastModifiedTime: v.optional(
    v.intersect([
      LastUpdateTimeSchema,
      v.pipe(v.any(), v.description('The last time that the rule group was changed.')),
    ]),
  ),
})

export type DescribeRuleGroupMetadataResponse = v.InferOutput<
  typeof DescribeRuleGroupMetadataResponseSchema
>

export const DescribeRuleGroupMetadataRequestSchema = v.partial(
  v.object({
    RuleGroupName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
    RuleGroupArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
    Type: v.intersect([
      RuleGroupTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type DescribeRuleGroupMetadataRequest = v.InferOutput<
  typeof DescribeRuleGroupMetadataRequestSchema
>

export const DescribeTLSInspectionConfigurationResponseSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  TLSInspectionConfiguration: v.optional(
    v.intersect([
      TLSInspectionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  TLSInspectionConfigurationResponse: v.intersect([
    TLSInspectionConfigurationResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      ),
    ),
  ]),
})

export type DescribeTLSInspectionConfigurationResponse = v.InferOutput<
  typeof DescribeTLSInspectionConfigurationResponseSchema
>

export const DescribeTLSInspectionConfigurationRequestSchema = v.partial(
  v.object({
    TLSInspectionConfigurationArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the TLS inspection configuration.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
    TLSInspectionConfigurationName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  }),
)

export type DescribeTLSInspectionConfigurationRequest = v.InferOutput<
  typeof DescribeTLSInspectionConfigurationRequestSchema
>

export const DisassociateSubnetsResponseSchema = v.partial(
  v.object({
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        ),
      ),
    ]),
    SubnetMappings: v.intersect([
      SubnetMappingsSchema,
      v.pipe(
        v.any(),
        v.description('The IDs of the subnets that are associated with the firewall. '),
      ),
    ]),
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  }),
)

export type DisassociateSubnetsResponse = v.InferOutput<typeof DisassociateSubnetsResponseSchema>

export const AzSubnetsSchema = v.array(AzSubnetSchema)

export type AzSubnets = v.InferOutput<typeof AzSubnetsSchema>

export const DisassociateSubnetsRequestSchema = v.object({
  UpdateToken: v.optional(
    v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  ),
  FirewallArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  ),
  FirewallName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  ),
  SubnetIds: v.intersect([
    AzSubnetsSchema,
    v.pipe(
      v.any(),
      v.description('The unique identifiers for the subnets that you want to disassociate. '),
    ),
  ]),
})

export type DisassociateSubnetsRequest = v.InferOutput<typeof DisassociateSubnetsRequestSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z:\/+=]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const FirewallPolicyMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
          ),
        ),
      ]),
      Arn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall policy.')),
      ]),
    }),
  ),
  v.description(
    'High-level information about a firewall policy, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a firewall policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
  ),
)

export type FirewallPolicyMetadata = v.InferOutput<typeof FirewallPolicyMetadataSchema>

export const FirewallPoliciesSchema = v.array(FirewallPolicyMetadataSchema)

export type FirewallPolicies = v.InferOutput<typeof FirewallPoliciesSchema>

export const ListFirewallPoliciesResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    FirewallPolicies: v.intersect([
      FirewallPoliciesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata for the firewall policies. Depending on your setting for max results and the number of firewall policies that you have, this might not be the full list. ',
        ),
      ),
    ]),
  }),
)

export type ListFirewallPoliciesResponse = v.InferOutput<typeof ListFirewallPoliciesResponseSchema>

export const PaginationMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type PaginationMaxResults = v.InferOutput<typeof PaginationMaxResultsSchema>

export const ListFirewallPoliciesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        ),
      ),
    ]),
  }),
)

export type ListFirewallPoliciesRequest = v.InferOutput<typeof ListFirewallPoliciesRequestSchema>

export const FirewallMetadataSchema = v.pipe(
  v.partial(
    v.object({
      FirewallName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
          ),
        ),
      ]),
      FirewallArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
      ]),
    }),
  ),
  v.description(
    'High-level information about a firewall, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a firewall.',
  ),
)

export type FirewallMetadata = v.InferOutput<typeof FirewallMetadataSchema>

export const FirewallsSchema = v.array(FirewallMetadataSchema)

export type Firewalls = v.InferOutput<typeof FirewallsSchema>

export const ListFirewallsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    Firewalls: v.intersect([
      FirewallsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The firewall metadata objects for the VPCs that you specified. Depending on your setting for max results and the number of firewalls you have, a single call might not be the full list. ',
        ),
      ),
    ]),
  }),
)

export type ListFirewallsResponse = v.InferOutput<typeof ListFirewallsResponseSchema>

export const VpcIdsSchema = v.array(VpcIdSchema)

export type VpcIds = v.InferOutput<typeof VpcIdsSchema>

export const ListFirewallsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    VpcIds: v.intersect([
      VpcIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifiers of the VPCs that you want Network Firewall to retrieve the firewalls for. Leave this blank to retrieve all firewalls that you have defined.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        ),
      ),
    ]),
  }),
)

export type ListFirewallsRequest = v.InferOutput<typeof ListFirewallsRequestSchema>

export const RuleGroupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
          ),
        ),
      ]),
      Arn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule group.')),
      ]),
    }),
  ),
  v.description(
    'High-level information about a rule group, returned by <a>ListRuleGroups</a>. You can use the information provided in the metadata to retrieve and manage a rule group.',
  ),
)

export type RuleGroupMetadata = v.InferOutput<typeof RuleGroupMetadataSchema>

export const RuleGroupsSchema = v.array(RuleGroupMetadataSchema)

export type RuleGroups = v.InferOutput<typeof RuleGroupsSchema>

export const ListRuleGroupsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    RuleGroups: v.intersect([
      RuleGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The rule group metadata objects that you've defined. Depending on your setting for max results and the number of rule groups, this might not be the full list. ",
        ),
      ),
    ]),
  }),
)

export type ListRuleGroupsResponse = v.InferOutput<typeof ListRuleGroupsResponseSchema>

export const ResourceManagedStatusSchema = v.picklist(['MANAGED', 'ACCOUNT'])

export type ResourceManagedStatus = v.InferOutput<typeof ResourceManagedStatusSchema>

export const ResourceManagedTypeSchema = v.picklist([
  'AWS_MANAGED_THREAT_SIGNATURES',
  'AWS_MANAGED_DOMAIN_LISTS',
])

export type ResourceManagedType = v.InferOutput<typeof ResourceManagedTypeSchema>

export const ListRuleGroupsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ResourceManagedStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scope of the request. The default setting of <code>ACCOUNT</code> or a setting of <code>NULL</code> returns all of the rule groups in your account. A setting of <code>MANAGED</code> returns all available managed rule groups.',
        ),
      ),
    ]),
    ManagedType: v.intersect([
      ResourceManagedTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates the general category of the Amazon Web Services managed rule group.',
        ),
      ),
    ]),
    Type: v.intersect([
      RuleGroupTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules.',
        ),
      ),
    ]),
  }),
)

export type ListRuleGroupsRequest = v.InferOutput<typeof ListRuleGroupsRequestSchema>

export const TLSInspectionConfigurationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
          ),
        ),
      ]),
      Arn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the TLS inspection configuration.'),
        ),
      ]),
    }),
  ),
  v.description(
    'High-level information about a TLS inspection configuration, returned by <code>ListTLSInspectionConfigurations</code>. You can use the information provided in the metadata to retrieve and manage a TLS configuration.',
  ),
)

export type TLSInspectionConfigurationMetadata = v.InferOutput<
  typeof TLSInspectionConfigurationMetadataSchema
>

export const TLSInspectionConfigurationsSchema = v.array(TLSInspectionConfigurationMetadataSchema)

export type TLSInspectionConfigurations = v.InferOutput<typeof TLSInspectionConfigurationsSchema>

export const ListTLSInspectionConfigurationsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    TLSInspectionConfigurations: v.intersect([
      TLSInspectionConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The TLS inspection configuration metadata objects that you've defined. Depending on your setting for max results and the number of TLS inspection configurations, this might not be the full list.",
        ),
      ),
    ]),
  }),
)

export type ListTLSInspectionConfigurationsResponse = v.InferOutput<
  typeof ListTLSInspectionConfigurationsResponseSchema
>

export const ListTLSInspectionConfigurationsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        ),
      ),
    ]),
  }),
)

export type ListTLSInspectionConfigurationsRequest = v.InferOutput<
  typeof ListTLSInspectionConfigurationsRequestSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags that are associated with the resource. ')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TagsPaginationMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(100),
)

export type TagsPaginationMaxResults = v.InferOutput<typeof TagsPaginationMaxResultsSchema>

export const ListTagsForResourceRequestSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      TagsPaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        ),
      ),
    ]),
  ),
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutResourcePolicyResponseSchema = v.partial(v.object({}))

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the account that you want to share rule groups and firewall policies with.',
      ),
    ),
  ]),
  Policy: v.intersect([
    PolicyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The IAM policy statement that lists the accounts that you want to share your rule group or firewall policy with and the operations that you want the accounts to be able to perform. </p> <p>For a rule group resource, you can specify the following operations in the Actions section of the statement:</p> <ul> <li> <p>network-firewall:CreateFirewallPolicy</p> </li> <li> <p>network-firewall:UpdateFirewallPolicy</p> </li> <li> <p>network-firewall:ListRuleGroups</p> </li> </ul> <p>For a firewall policy resource, you can specify the following operations in the Actions section of the statement:</p> <ul> <li> <p>network-firewall:CreateFirewall</p> </li> <li> <p>network-firewall:UpdateFirewall</p> </li> <li> <p>network-firewall:AssociateFirewallPolicy</p> </li> <li> <p>network-firewall:ListFirewallPolicies</p> </li> </ul> <p>In the Resource section of the statement, you specify the ARNs for the rule groups and firewall policies that you want to share with the account that you specified in <code>Arn</code>.</p>',
      ),
    ),
  ]),
})

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
  Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('<p/>'))]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
  TagKeys: v.intersect([TagKeyListSchema, v.pipe(v.any(), v.description('<p/>'))]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateFirewallDeleteProtectionResponseSchema = v.partial(
  v.object({
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        ),
      ),
    ]),
    DeleteProtection: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
        ),
      ),
    ]),
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  }),
)

export type UpdateFirewallDeleteProtectionResponse = v.InferOutput<
  typeof UpdateFirewallDeleteProtectionResponseSchema
>

export const UpdateFirewallDeleteProtectionRequestSchema = v.object({
  UpdateToken: v.optional(
    v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  ),
  FirewallArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  ),
  FirewallName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  ),
  DeleteProtection: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
      ),
    ),
  ]),
})

export type UpdateFirewallDeleteProtectionRequest = v.InferOutput<
  typeof UpdateFirewallDeleteProtectionRequestSchema
>

export const ResourceOwnerCheckExceptionSchema = v.any()

export type ResourceOwnerCheckException = v.InferOutput<typeof ResourceOwnerCheckExceptionSchema>

export const UpdateFirewallDescriptionResponseSchema = v.partial(
  v.object({
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        ),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the firewall.')),
    ]),
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  }),
)

export type UpdateFirewallDescriptionResponse = v.InferOutput<
  typeof UpdateFirewallDescriptionResponseSchema
>

export const UpdateFirewallDescriptionRequestSchema = v.partial(
  v.object({
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new description for the firewall. If you omit this setting, Network Firewall removes the description for the firewall.',
        ),
      ),
    ]),
  }),
)

export type UpdateFirewallDescriptionRequest = v.InferOutput<
  typeof UpdateFirewallDescriptionRequestSchema
>

export const UpdateFirewallEncryptionConfigurationResponseSchema = v.partial(
  v.object({
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        ),
      ),
    ]),
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
    EncryptionConfiguration: EncryptionConfigurationSchema,
  }),
)

export type UpdateFirewallEncryptionConfigurationResponse = v.InferOutput<
  typeof UpdateFirewallEncryptionConfigurationResponseSchema
>

export const UpdateFirewallEncryptionConfigurationRequestSchema = v.partial(
  v.object({
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        ),
      ),
    ]),
    EncryptionConfiguration: EncryptionConfigurationSchema,
  }),
)

export type UpdateFirewallEncryptionConfigurationRequest = v.InferOutput<
  typeof UpdateFirewallEncryptionConfigurationRequestSchema
>

export const UpdateFirewallPolicyResponseSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  FirewallPolicyResponse: v.intersect([
    FirewallPolicyResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
      ),
    ),
  ]),
})

export type UpdateFirewallPolicyResponse = v.InferOutput<typeof UpdateFirewallPolicyResponseSchema>

export const UpdateFirewallPolicyRequestSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  FirewallPolicyArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  ),
  FirewallPolicyName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  ),
  FirewallPolicy: v.intersect([
    FirewallPolicySchema,
    v.pipe(v.any(), v.description('The updated firewall policy to use for the firewall. ')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the firewall policy.')),
    ]),
  ),
  DryRun: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        ),
      ),
    ]),
  ),
  EncryptionConfiguration: v.optional(
    v.intersect([
      EncryptionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for encryption of your firewall policy resources.',
        ),
      ),
    ]),
  ),
})

export type UpdateFirewallPolicyRequest = v.InferOutput<typeof UpdateFirewallPolicyRequestSchema>

export const UpdateFirewallPolicyChangeProtectionResponseSchema = v.partial(
  v.object({
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        ),
      ),
    ]),
    FirewallPolicyChangeProtection: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        ),
      ),
    ]),
  }),
)

export type UpdateFirewallPolicyChangeProtectionResponse = v.InferOutput<
  typeof UpdateFirewallPolicyChangeProtectionResponseSchema
>

export const UpdateFirewallPolicyChangeProtectionRequestSchema = v.object({
  UpdateToken: v.optional(
    v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  ),
  FirewallArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  ),
  FirewallName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  ),
  FirewallPolicyChangeProtection: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
      ),
    ),
  ]),
})

export type UpdateFirewallPolicyChangeProtectionRequest = v.InferOutput<
  typeof UpdateFirewallPolicyChangeProtectionRequestSchema
>

export const UpdateLoggingConfigurationResponseSchema = v.partial(
  v.object({
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        ),
      ),
    ]),
    LoggingConfiguration: LoggingConfigurationSchema,
  }),
)

export type UpdateLoggingConfigurationResponse = v.InferOutput<
  typeof UpdateLoggingConfigurationResponseSchema
>

export const UpdateLoggingConfigurationRequestSchema = v.partial(
  v.object({
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
    LoggingConfiguration: v.intersect([
      LoggingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines how Network Firewall performs logging for a firewall. If you omit this setting, Network Firewall disables logging for the firewall.',
        ),
      ),
    ]),
  }),
)

export type UpdateLoggingConfigurationRequest = v.InferOutput<
  typeof UpdateLoggingConfigurationRequestSchema
>

export const LogDestinationPermissionExceptionSchema = v.any()

export type LogDestinationPermissionException = v.InferOutput<
  typeof LogDestinationPermissionExceptionSchema
>

export const UpdateRuleGroupResponseSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  RuleGroupResponse: v.intersect([
    RuleGroupResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      ),
    ),
  ]),
})

export type UpdateRuleGroupResponse = v.InferOutput<typeof UpdateRuleGroupResponseSchema>

export const UpdateRuleGroupRequestSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  RuleGroupArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  ),
  RuleGroupName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  ),
  RuleGroup: v.optional(
    v.intersect([
      RuleGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An object that defines the rule group rules. </p> <note> <p>You must provide either this rule group setting or a <code>Rules</code> setting, but not both. </p> </note>',
        ),
      ),
    ]),
  ),
  Rules: v.optional(
    v.intersect([
      RulesStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string containing stateful rule group rules specifications in Suricata flat format, with one rule per line. Use this to import your existing Suricata compatible rule groups. </p> <note> <p>You must provide either this rules setting or a populated <code>RuleGroup</code> setting, but not both. </p> </note> <p>You can provide your rule group specification in Suricata flat format through this setting when you create or update your rule group. The call response returns a <a>RuleGroup</a> object that Network Firewall has populated from your string. </p>',
        ),
      ),
    ]),
  ),
  Type: v.optional(
    v.intersect([
      RuleGroupTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the rule group. ')),
    ]),
  ),
  DryRun: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        ),
      ),
    ]),
  ),
  EncryptionConfiguration: v.optional(
    v.intersect([
      EncryptionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for encryption of your rule group resources.',
        ),
      ),
    ]),
  ),
  SourceMetadata: v.optional(
    v.intersect([
      SourceMetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to keep track of updates made to the originating rule group.',
        ),
      ),
    ]),
  ),
})

export type UpdateRuleGroupRequest = v.InferOutput<typeof UpdateRuleGroupRequestSchema>

export const UpdateSubnetChangeProtectionResponseSchema = v.partial(
  v.object({
    UpdateToken: v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
    FirewallArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the firewall.')),
    ]),
    FirewallName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        ),
      ),
    ]),
    SubnetChangeProtection: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        ),
      ),
    ]),
  }),
)

export type UpdateSubnetChangeProtectionResponse = v.InferOutput<
  typeof UpdateSubnetChangeProtectionResponseSchema
>

export const UpdateSubnetChangeProtectionRequestSchema = v.object({
  UpdateToken: v.optional(
    v.intersect([
      UpdateTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        ),
      ),
    ]),
  ),
  FirewallArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        ),
      ),
    ]),
  ),
  FirewallName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        ),
      ),
    ]),
  ),
  SubnetChangeProtection: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
      ),
    ),
  ]),
})

export type UpdateSubnetChangeProtectionRequest = v.InferOutput<
  typeof UpdateSubnetChangeProtectionRequestSchema
>

export const UpdateTLSInspectionConfigurationResponseSchema = v.object({
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
  TLSInspectionConfigurationResponse: v.intersect([
    TLSInspectionConfigurationResponseSchema,
    v.pipe(
      v.any(),
      v.description(
        'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      ),
    ),
  ]),
})

export type UpdateTLSInspectionConfigurationResponse = v.InferOutput<
  typeof UpdateTLSInspectionConfigurationResponseSchema
>

export const UpdateTLSInspectionConfigurationRequestSchema = v.object({
  TLSInspectionConfigurationArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the TLS inspection configuration.'),
      ),
    ]),
  ),
  TLSInspectionConfigurationName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
        ),
      ),
    ]),
  ),
  TLSInspectionConfiguration: v.intersect([
    TLSInspectionConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the TLS inspection configuration. ')),
    ]),
  ),
  EncryptionConfiguration: v.optional(
    v.intersect([
      EncryptionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your TLS inspection configuration.',
        ),
      ),
    ]),
  ),
  UpdateToken: v.intersect([
    UpdateTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      ),
    ),
  ]),
})

export type UpdateTLSInspectionConfigurationRequest = v.InferOutput<
  typeof UpdateTLSInspectionConfigurationRequestSchema
>

export const AvailabilityZoneSchema = v.string()

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const HashMapKeySchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z.\-_@\/]+$/),
  v.minCodePoints(3),
  v.maxCodePoints(50),
)

export type HashMapKey = v.InferOutput<typeof HashMapKeySchema>

export const IPSetArnSchema = v.string()

export type IPSetArn = v.InferOutput<typeof IPSetArnSchema>

export const IPSetReferenceNameSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z][A-Za-z0-9_]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type IPSetReferenceName = v.InferOutput<typeof IPSetReferenceNameSchema>

export const RuleVariableNameSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z][A-Za-z0-9_]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type RuleVariableName = v.InferOutput<typeof RuleVariableNameSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.AssociateFirewallPolicy'),
  }),
  json: AssociateFirewallPolicyRequestSchema,
  response: AssociateFirewallPolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112AssociateSubnetsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.AssociateSubnets'),
  }),
  json: AssociateSubnetsRequestSchema,
  response: AssociateSubnetsResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112CreateFirewallHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.CreateFirewall'),
  }),
  json: CreateFirewallRequestSchema,
  response: CreateFirewallResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112CreateFirewallPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.CreateFirewallPolicy'),
  }),
  json: CreateFirewallPolicyRequestSchema,
  response: CreateFirewallPolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112CreateRuleGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.CreateRuleGroup'),
  }),
  json: CreateRuleGroupRequestSchema,
  response: CreateRuleGroupResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.CreateTLSInspectionConfiguration'),
    }),
    json: CreateTLSInspectionConfigurationRequestSchema,
    response: CreateTLSInspectionConfigurationResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112DeleteFirewallHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.DeleteFirewall'),
  }),
  json: DeleteFirewallRequestSchema,
  response: DeleteFirewallResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.DeleteFirewallPolicy'),
  }),
  json: DeleteFirewallPolicyRequestSchema,
  response: DeleteFirewallPolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DeleteResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.DeleteResourcePolicy'),
  }),
  json: DeleteResourcePolicyRequestSchema,
  response: DeleteResourcePolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DeleteRuleGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.DeleteRuleGroup'),
  }),
  json: DeleteRuleGroupRequestSchema,
  response: DeleteRuleGroupResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.DeleteTLSInspectionConfiguration'),
    }),
    json: DeleteTLSInspectionConfigurationRequestSchema,
    response: DeleteTLSInspectionConfigurationResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112DescribeFirewallHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.DescribeFirewall'),
  }),
  json: DescribeFirewallRequestSchema,
  response: DescribeFirewallResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.DescribeFirewallPolicy'),
  }),
  json: DescribeFirewallPolicyRequestSchema,
  response: DescribeFirewallPolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.DescribeLoggingConfiguration'),
    }),
    json: DescribeLoggingConfigurationRequestSchema,
    response: DescribeLoggingConfigurationResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112DescribeResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.DescribeResourcePolicy'),
  }),
  json: DescribeResourcePolicyRequestSchema,
  response: DescribeResourcePolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DescribeRuleGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.DescribeRuleGroup'),
  }),
  json: DescribeRuleGroupRequestSchema,
  response: DescribeRuleGroupResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.DescribeRuleGroupMetadata'),
  }),
  json: DescribeRuleGroupMetadataRequestSchema,
  response: DescribeRuleGroupMetadataResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.DescribeTLSInspectionConfiguration'),
    }),
    json: DescribeTLSInspectionConfigurationRequestSchema,
    response: DescribeTLSInspectionConfigurationResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112DisassociateSubnetsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.DisassociateSubnets'),
  }),
  json: DisassociateSubnetsRequestSchema,
  response: DisassociateSubnetsResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112ListFirewallPoliciesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.ListFirewallPolicies'),
  }),
  json: ListFirewallPoliciesRequestSchema,
  response: ListFirewallPoliciesResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112ListFirewallsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.ListFirewalls'),
  }),
  json: ListFirewallsRequestSchema,
  response: ListFirewallsResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112ListRuleGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.ListRuleGroups'),
  }),
  json: ListRuleGroupsRequestSchema,
  response: ListRuleGroupsResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.ListTLSInspectionConfigurations'),
    }),
    json: ListTLSInspectionConfigurationsRequestSchema,
    response: ListTLSInspectionConfigurationsResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112ListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112PutResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.PutResourcePolicy'),
  }),
  json: PutResourcePolicyRequestSchema,
  response: PutResourcePolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.UpdateFirewallDeleteProtection'),
    }),
    json: UpdateFirewallDeleteProtectionRequestSchema,
    response: UpdateFirewallDeleteProtectionResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.UpdateFirewallDescription'),
  }),
  json: UpdateFirewallDescriptionRequestSchema,
  response: UpdateFirewallDescriptionResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration'),
    }),
    json: UpdateFirewallEncryptionConfigurationRequestSchema,
    response: UpdateFirewallEncryptionConfigurationResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.UpdateFirewallPolicy'),
  }),
  json: UpdateFirewallPolicyRequestSchema,
  response: UpdateFirewallPolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection'),
    }),
    json: UpdateFirewallPolicyChangeProtectionRequestSchema,
    response: UpdateFirewallPolicyChangeProtectionResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.UpdateLoggingConfiguration'),
    }),
    json: UpdateLoggingConfigurationRequestSchema,
    response: UpdateLoggingConfigurationResponseSchema,
  },
)

export const postXAmzTargetNetworkFirewall20201112UpdateRuleGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('NetworkFirewall_20201112.UpdateRuleGroup'),
  }),
  json: UpdateRuleGroupRequestSchema,
  response: UpdateRuleGroupResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.UpdateSubnetChangeProtection'),
    }),
    json: UpdateSubnetChangeProtectionRequestSchema,
    response: UpdateSubnetChangeProtectionResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('NetworkFirewall_20201112.UpdateTLSInspectionConfiguration'),
    }),
    json: UpdateTLSInspectionConfigurationRequestSchema,
    response: UpdateTLSInspectionConfigurationResponseSchema,
  })
